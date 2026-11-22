// Real contact details, copied from the TOS Travel website.
export const BRAND = {
  name: 'TOS Travel Agency',
  short: 'TOS Travel',
  tagline: 'Siem Reap tours, stays & transport',
  phoneDisplay: '+855 87 762 902',
  phoneAltDisplay: '+855 71 605 2026',
  phoneTel: 'tel:+85587762902',
  phoneAltTel: 'tel:+855716052026',
  whatsapp: 'https://wa.me/85587762902',
  telegram: 'https://t.me/SOKHOURRN_HAM',
  email: 'hamsokhoeurn3@gmail.com',
  address: 'Krong Siem Reap, Cambodia',
  map: 'https://maps.app.goo.gl/knUvz7R7JEakgb3f9',
  facebook: 'https://www.facebook.com/share/18kgwHphWu/',
  tiktok: 'https://www.tiktok.com/@tostravelagency?_r=1&_t=ZS-9BTEH7Zvf6X',
  instagram: 'https://www.instagram.com/tostravelagency_99?exln=MWsydHp2b2ZqamliNw==',
};

export function whatsappLink(message?: string): string {
  return message ? `${BRAND.whatsapp}?text=${encodeURIComponent(message)}` : BRAND.whatsapp;
}
