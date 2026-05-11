type BadgeVariant =
  | "tomate"
  | "hierba"
  | "flor"
  | "primavera"
  | "verano"
  | "otono"
  | "invierno";

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
}

export function Badge({ variant, children }: BadgeProps) {
  return (
    <span className={`badge badge-${variant}`}>
      {children}
    </span>
  );
}
