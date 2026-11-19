export const company = {
  name: "Tri Shop Informática",
  shortName: "Tri Shop",
  city: "Santa Maria",
  state: "RS",
  address: "Rua Olavo Bilac, 95",
  zip: "97015-440",
  phoneDisplay: "(55) 3223-4101",
  phoneHref: "tel:+555532234101",
  whatsappDisplay: "(55) 3223-4101",
  // Country code 55 + area code 55 + number.
  whatsappNumber: "555532234101",
  email: "neimar@trishopinfo.com.br",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Olavo+Bilac%2C+95+-+Santa+Maria%2C+RS",
  mapsEmbed:
    "https://www.google.com/maps?q=Rua+Olavo+Bilac,+95+-+Santa+Maria,+RS&output=embed",
};

export const brands = [
  "HP",
  "Epson",
  "LG",
  "Elgin",
  "Toledo",
  "IBM",
  "Urano",
  "Equisul",
  "Microsoft",
  "Linux",
];

export function whatsappLink(message: string | undefined = "Olá! Vim pelo site da Tri Shop e gostaria de atendimento.") {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
