export const BRAND = {
  name: 'Optimal Delux Limited',
  shortName: 'Optimal Delux',
  tagline: 'Empowering African Agriculture',
  description:
    'Optimal Delux Limited modernizes African agriculture through precision agronomy, smart farm infrastructure, soil laboratory science, and sustainable outgrower networks across Nigeria.',
  email: 'optimaldelux@gmail.com',
  phoneDisplay: '+234 803 653 5223',
  phoneHref: 'tel:+2348036535223',
  whatsappDigits: '2348036535223',
  foundedYear: 2014,
  offices: [
    {
      label: 'Headquarters',
      name: 'Abuja HQ',
      address: 'Plot 452 Constitution Avenue, Central Business District, Abuja, Nigeria.',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Plot+452+Constitution+Avenue+Central+Business+District+Abuja+Nigeria',
    },
    {
      label: 'Regional Office',
      name: 'Kano Branch',
      address: 'G24, Abdullahi Bayero Road, Nassarawa, Kano, Nigeria.',
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Abdullahi+Bayero+Road+Nassarawa+Kano+Nigeria',
    },
  ],
} as const

export function getWhatsAppUrl(customMessage?: string): string {
  const text =
    customMessage ??
    'Hello Optimal Delux Limited, I would like to learn more about your agricultural solutions and services.'
  return `https://wa.me/${BRAND.whatsappDigits}?text=${encodeURIComponent(text)}`
}

export const NAV_LINKS = [
  { to: '/', label: 'Home', exact: true },
  { to: '/about', label: 'About Us', exact: false },
  { to: '/services', label: 'Services', exact: false },
  { to: '/case-studies', label: 'Case Studies', exact: false },
  { to: '/sustainability', label: 'Sustainability', exact: false },
  { to: '/media', label: 'Media', exact: false },
  { to: '/contact', label: 'Contact', exact: false },
] as const
