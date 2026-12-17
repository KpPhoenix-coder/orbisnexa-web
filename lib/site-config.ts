function siteOrigin(value: string | undefined) {
  if (!value?.trim()) return undefined;
  const url = new URL(value.trim());
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error('NEXT_PUBLIC_SITE_URL must be a website origin such as https://your-domain.com, without a path, query or credentials.');
  }
  return url.origin;
}

export const siteUrl = siteOrigin(process.env.NEXT_PUBLIC_SITE_URL);
export const companyName = 'OrbisNest Technologies';
export const brandName = 'OrbisNest';
export const socialProfiles = {
  LinkedIn: 'https://www.linkedin.com/company/orbisnest-technologies/',
  Instagram: '',
  Google: '',
};
export const officialProfiles = [...new Set(
  [...Object.values(socialProfiles), ...(process.env.NEXT_PUBLIC_ORGANIZATION_PROFILES || '').split(',')].map(value => value.trim()).filter(Boolean).map(value => {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || url.origin === siteUrl) {
      throw new Error('Organization profiles must be external HTTPS URLs without credentials.');
    }
    return url.href;
  })
)];
export const officePhone = '+91 9408679295';
export const office = {
  street: 'B-405, Satva 5, near Haridarshan', neighbourhood: 'New Naroda',
  city: 'Ahmedabad', postalCode: '382330', region: 'Gujarat', country: 'India', countryCode: 'IN',
};
export const officeAddress = [
  office.street, `${office.neighbourhood}, ${office.city} ${office.postalCode}, ${office.region}, ${office.country}`,
];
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
