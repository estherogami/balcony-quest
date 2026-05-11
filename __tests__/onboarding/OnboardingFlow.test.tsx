import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";

const mockReplace = vi.fn();
const mockSetProfile = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mockReplace }),
}));

vi.mock("@/lib/store/profileStore", () => ({
  useProfileStore: vi.fn((selector: (s: { setProfile: typeof mockSetProfile }) => unknown) =>
    selector({ setProfile: mockSetProfile })
  ),
}));

beforeEach(() => {
  mockReplace.mockClear();
  mockSetProfile.mockClear();
});

describe("OnboardingFlow", () => {
  it("comienza en el paso 1 (nombre)", () => {
    render(<OnboardingFlow />);
    expect(screen.getByRole("heading", { name: /cómo te llamas/i })).toBeInTheDocument();
  });

  it("avanza al paso 2 tras completar el paso 1", async () => {
    const user = userEvent.setup();
    render(<OnboardingFlow />);
    await user.type(screen.getByRole("textbox"), "Esther");
    await user.click(screen.getByRole("button", { name: /continuar/i }));
    expect(screen.getByRole("heading", { name: /dónde cultivas/i })).toBeInTheDocument();
  });

  it("muestra el indicador de progreso", () => {
    render(<OnboardingFlow />);
    expect(screen.getByText(/paso 1/i)).toBeInTheDocument();
  });

  it("al completar todos los pasos guarda el perfil y redirige a /garden", async () => {
    const user = userEvent.setup();
    render(<OnboardingFlow />);

    // Paso 1
    await user.type(screen.getByRole("textbox"), "Esther");
    await user.click(screen.getByRole("button", { name: /continuar/i }));

    // Paso 2
    await user.click(screen.getByRole("radio", { name: /norte/i }));
    await user.type(screen.getByRole("textbox"), "España");
    await user.click(screen.getByRole("button", { name: /continuar/i }));

    // Paso 3
    await user.click(screen.getByRole("radio", { name: /sol pleno/i }));
    await user.click(screen.getByRole("button", { name: /continuar/i }));

    // Paso 4
    await user.click(screen.getByRole("radio", { name: "3" }));
    await user.click(screen.getByRole("button", { name: /continuar/i }));

    // Paso 5
    await user.click(screen.getByRole("radio", { name: /algo de experiencia/i }));
    await user.click(screen.getByRole("button", { name: /empezar/i }));

    expect(mockSetProfile).toHaveBeenCalledWith({
      nombre: "Esther",
      hemisferio: "norte",
      zona: "España",
      tipoBalcon: "sol-pleno",
      numMacetas: 3,
      experiencia: "algo-experiencia",
    });
    expect(mockReplace).toHaveBeenCalledWith("/garden");
  });
});
