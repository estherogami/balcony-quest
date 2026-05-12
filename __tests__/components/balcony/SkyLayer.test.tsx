import { render } from "@testing-library/react";
import { SkyLayer } from "@/components/balcony/SkyLayer";

describe("SkyLayer", () => {
  it("renderiza con data-hora distinto para cada hora del día", () => {
    const { container: dia } = render(<SkyLayer hora="dia" />);
    const { container: noche } = render(<SkyLayer hora="noche" />);
    const { container: amanecer } = render(<SkyLayer hora="amanecer" />);
    const { container: atardecer } = render(<SkyLayer hora="atardecer" />);

    expect(dia.querySelector("[data-hora='dia']")).toBeInTheDocument();
    expect(noche.querySelector("[data-hora='noche']")).toBeInTheDocument();
    expect(amanecer.querySelector("[data-hora='amanecer']")).toBeInTheDocument();
    expect(atardecer.querySelector("[data-hora='atardecer']")).toBeInTheDocument();
  });

  it("muestra luna+estrellas solo de noche", () => {
    const { container: dia } = render(<SkyLayer hora="dia" />);
    const { container: noche } = render(<SkyLayer hora="noche" />);
    expect(dia.querySelector("[data-testid='moon']")).not.toBeInTheDocument();
    expect(noche.querySelector("[data-testid='moon']")).toBeInTheDocument();
  });
});
