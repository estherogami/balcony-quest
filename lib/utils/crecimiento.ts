const MS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;

export function getCrecimiento(
  fechaSiembra: string,
  semanasCiclo: number,
  now: Date = new Date()
): number {
  const siembra = new Date(fechaSiembra).getTime();
  const semanasTranscurridas = (now.getTime() - siembra) / MS_PER_WEEK;
  const progreso = semanasTranscurridas / semanasCiclo;
  if (progreso < 0) return 0;
  if (progreso > 1) return 1;
  return progreso;
}

export function semanaActual(
  fechaSiembra: string,
  now: Date = new Date()
): number {
  const siembra = new Date(fechaSiembra).getTime();
  const semanas = Math.floor((now.getTime() - siembra) / MS_PER_WEEK) + 1;
  return Math.max(1, semanas);
}

export function isCosecha(progreso: number): boolean {
  return progreso >= 1;
}
