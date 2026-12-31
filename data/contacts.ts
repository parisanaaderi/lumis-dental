export type ContactItem = { title: string; value: string; href?: string; icon: string; external?: boolean };
export const contacts: ContactItem[] = [
  { title: 'Phone', value: '09127609242', href: 'tel:09127609242', icon: '/assets/contact-icons/phone.svg' },
  { title: 'Email', value: 'Fakhrianhasti@gmail.com', href: 'mailto:Fakhrianhasti@gmail.com', icon: '/assets/contact-icons/email.svg' },
  { title: 'Instagram', value: 'Instagram: lumis.dental', href: 'https://instagram.com/lumis.dental', icon: '/assets/contact-icons/instagram.svg', external: true },
  { title: 'Location', value: 'Tehran | Iran', icon: '/assets/contact-icons/location.svg' },
];