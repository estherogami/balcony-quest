import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "@/components/ui/Button";

describe("Button", () => {
  it("renderiza el texto del children", () => {
    render(<Button variant="primary">Guardar</Button>);
    expect(screen.getByRole("button", { name: "Guardar" })).toBeInTheDocument();
  });

  it("aplica la variante primary", () => {
    render(<Button variant="primary">OK</Button>);
    expect(screen.getByRole("button")).toHaveClass("btn-primary");
  });

  it("aplica la variante secondary", () => {
    render(<Button variant="secondary">Cancelar</Button>);
    expect(screen.getByRole("button")).toHaveClass("btn-secondary");
  });

  it("aplica la variante ghost", () => {
    render(<Button variant="ghost">Ver más</Button>);
    expect(screen.getByRole("button")).toHaveClass("btn-ghost");
  });

  it("llama a onClick al hacer click", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button variant="primary" onClick={onClick}>Click</Button>);
    await user.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("no llama a onClick si está disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button variant="primary" onClick={onClick} disabled>Click</Button>);
    await user.click(screen.getByRole("button"));
    expect(onClick).not.toHaveBeenCalled();
  });
});
