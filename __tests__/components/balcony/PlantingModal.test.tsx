import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PlantingModal } from "@/components/balcony/PlantingModal";
import type { Plant } from "@/lib/types/plant";

const plants: Plant[] = [
  {
    id: "tomate-cherry",
    nombre: "Tomate cherry",
    emoji: "🍅",
    dificultad: "facil",
    luz: ["sol-pleno"],
    temporadasSiembra: ["verano"],
    semanasCiclo: 16,
    descripcionCorta: "Da fruto.",
  },
  {
    id: "lavanda",
    nombre: "Lavanda",
    emoji: "💜",
    dificultad: "facil",
    luz: ["sol-pleno"],
    temporadasSiembra: ["verano"],
    semanasCiclo: 20,
    descripcionCorta: "Aromática.",
  },
];

describe("PlantingModal", () => {
  it("lista las plantas disponibles", () => {
    render(<PlantingModal plants={plants} onSelect={() => {}} onClose={() => {}} />);
    expect(screen.getByText("Tomate cherry")).toBeInTheDocument();
    expect(screen.getByText("Lavanda")).toBeInTheDocument();
  });

  it("muestra estado vacío si no hay plantas compatibles", () => {
    render(<PlantingModal plants={[]} onSelect={() => {}} onClose={() => {}} />);
    expect(screen.getByText(/no hay plantas/i)).toBeInTheDocument();
  });

  it("onSelect se llama con la planta elegida", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<PlantingModal plants={plants} onSelect={onSelect} onClose={() => {}} />);
    await user.click(screen.getByRole("button", { name: /tomate cherry/i }));
    expect(onSelect).toHaveBeenCalledWith(plants[0]);
  });

  it("onClose se llama al pulsar el botón cerrar", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<PlantingModal plants={plants} onSelect={() => {}} onClose={onClose} />);
    await user.click(screen.getByRole("button", { name: /cerrar/i }));
    expect(onClose).toHaveBeenCalled();
  });
});
