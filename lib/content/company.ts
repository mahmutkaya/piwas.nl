export const company = {
  name: "Piwas",
  founder: "Mahmut Kaya",
  email: "info@piwas.nl",
  phone: "+31 6 86433636",
  phoneHref: "+31686433636",
  street: "Mariënpoort 22",
  postalCode: "8701 XZ",
  city: "Bolsward",
  country: "Netherlands",
  kvk: "95898115",
  vat: "NL005177244B88",
  legalForm: null,
} as const;

export const emailLink = (subject: string) =>
  `mailto:${company.email}?subject=${encodeURIComponent(subject)}`;
