function siteOrigin(value: string | undefined) {
  if (!value?.trim()) return undefined;
  const url = new URL(value.trim());
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('NEXT_PUBLIC_SITE_URL must be a website origin such as https://your-domain.com, without a path, query or credentials.');
  }
  return url.origin;
}

export const siteUrl = siteOrigin(process.env.NEXT_PUBLIC_SITE_URL);
export const companyName = 'OrbisNexa Technologies';
export const seoCity = process.env.NEXT_PUBLIC_SEO_CITY?.trim() || '';
export const seoCountries = [...new Set((process.env.NEXT_PUBLIC_SEO_COUNTRIES || '').split(',').map(value => value.trim()).filter(Boolean))];
export const serviceArea = [seoCity, ...seoCountries].filter(Boolean);
export const serviceAreaText = serviceArea.join(', ');
export const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || undefined;

export function absoluteUrl(path: string) {
  return siteUrl ? new URL(path, siteUrl).href : undefined;
}

export function publicUrl(path: string) {
  return absoluteUrl(path) || path;
}
