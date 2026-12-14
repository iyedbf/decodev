/**
 * Avec Cache Components, generateStaticParams doit renvoyer au moins un paramètre.
 * Si une collection est vide, un slug réservé (rendu en 404) est utilisé.
 */
export const PLACEHOLDER_SLUG = "_vide";

export function toStaticParams(items: { slug: string }[], max = 50): { slug: string }[] {
  const params = items.slice(0, max).map((i) => ({ slug: i.slug }));
  return params.length ? params : [{ slug: PLACEHOLDER_SLUG }];
}
