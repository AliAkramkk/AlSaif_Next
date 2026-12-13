
export const site = {
  name: "Al Saif Decor",
  founded: 2006,

  whatsapp:
    "https://wa.me/971588742991?text=" +
    encodeURIComponent("Hello Al Saif, I'd like to discuss a project."),

  instagram: "https://www.instagram.com/alsaifdecor/",

  linkedin: "https://www.linkedin.com/company/alsaifdecor/",

  email: "creative@alsaifdecor.com",
  phone: "+971588742991",
};

export const yearsInBusiness = () =>
  new Date().getFullYear() - site.founded;
