/**
 * Extrait le message le plus parlant d'une erreur axios.
 * Couvre les trois formats du backend : RFC 7807 d'API Platform (`detail`,
 * `hydra:description`), les erreurs de champ d'AccountController (`errors`)
 * et les `error` / `message` simples.
 */
export function extractApiError(err: any, fallback: string): string {
  const data = err?.response?.data;
  if (!data || typeof data === 'string') return fallback;

  if (data.errors && typeof data.errors === 'object') {
    const first = Object.values(data.errors)[0];
    if (typeof first === 'string') return first;
  }

  if (Array.isArray(data.violations) && data.violations.length > 0) {
    const first = data.violations[0];
    if (typeof first?.message === 'string') return first.message;
  }

  return (
    data['hydra:description'] ??
    data.detail ??
    data.description ??
    data.error ??
    data.message ??
    fallback
  );
}

/** Erreurs par champ, pour afficher le message sous le bon Input. */
export function extractFieldErrors(err: any): Record<string, string> {
  const errors = err?.response?.data?.errors;
  if (!errors || typeof errors !== 'object') return {};
  return Object.fromEntries(
    Object.entries(errors).filter(([, value]) => typeof value === 'string')
  ) as Record<string, string>;
}
