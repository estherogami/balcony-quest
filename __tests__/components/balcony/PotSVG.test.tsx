import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PotSVG } from "@/components/balcony/PotSVG";

const mockPush = vi.fn();
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mockPush, replace: vi.fn() }),
}));

describe("PotSVG", () => {
  it("renderiza maceta vacía con botón aria-label 'Plantar'", () => {
    render(<PotSVG pot={{ id: 0 }} onClick={() => {}} />);
    expect(screen.getByRole("button", { name: /plantar/i })).toBeInTheDocument();
  });

  it("renderiza con planta si tiene plantId", () => {
    render(
      <PotSVG
        pot={{ id: 0, plantId: "tomate-cherry", fechaSiembra: new Date().toISOString() }}
        onClick={() => {}}
      />
    );
    expect(screen.getByRole("button", { name: /tomate cherry/i })).toBeInTheDocument();
  });

  it("invoca onClick con potId al click", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<PotSVG pot={{ id: 2 }} onClick={onClick} />);
    await user.click(screen.getByRole("button", { name: /plantar/i }));
    expect(onClick).toHaveBeenCalledWith(2);
  });
});
