/** Joins the details that exist, e.g. "Continente · Christmas season". */
export function joinDetails(...details: (string | undefined)[]) {
  return details.filter(Boolean).join(" · ");
}
