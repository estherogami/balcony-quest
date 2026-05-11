import { render, screen } from "@testing-library/react";
import PlantDetailPage from "@/app/plant/[id]/page";

describe("PlantDetail (placeholder)", () => {
  it("muestra mensaje de próximamente con el id", async () => {
    const params = Promise.resolve({ id: "tomate-cherry" });
    const ui = await PlantDetailPage({ params });
    render(ui);
    expect(screen.getByText(/próximamente/i)).toBeInTheDocument();
    expect(screen.getByText(/tomate-cherry/)).toBeInTheDocument();
  });
});
