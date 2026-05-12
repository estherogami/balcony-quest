import { render, screen } from "@testing-library/react";
import { BalconyScene } from "@/components/balcony/BalconyScene";
import { useGardenStore } from "@/lib/store/gardenStore";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
}));

beforeEach(() => {
  useGardenStore.setState({ pots: [] });
  localStorage.clear();
});

describe("BalconyScene", () => {
  it("renderiza N macetas según numMacetas", () => {
    render(
      <BalconyScene
        numMacetas={4}
        tipoBalcon="sol-pleno"
        hora="dia"
      />
    );
    const buttons = screen.getAllByRole("button", { name: /plantar/i });
    expect(buttons).toHaveLength(4);
  });

  it("respeta el límite de 1 maceta", () => {
    render(
      <BalconyScene
        numMacetas={1}
        tipoBalcon="semisombra"
        hora="dia"
      />
    );
    expect(screen.getAllByRole("button", { name: /plantar/i })).toHaveLength(1);
  });

  it("muestra cielo con la hora indicada", () => {
    const { container } = render(
      <BalconyScene numMacetas={2} tipoBalcon="sol-pleno" hora="noche" />
    );
    expect(container.querySelector("[data-hora='noche']")).toBeInTheDocument();
  });
});
