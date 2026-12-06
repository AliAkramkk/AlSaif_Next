// src/config/site.js
export const site = {
  name: "Al Saif Interiors",
  founded: 2006,
  whatsapp:
    "https://wa.me/971588742991?text=" +
    encodeURIComponent("Hello Al Saif, I'd like to discuss a project."),
  instagram: "https://instagram.com/YOUR_HANDLE",   // replace
  linkedin: "https://linkedin.com/company/YOUR_PAGE", // replace
};
export const yearsInBusiness = () => new Date().getFullYear() - site.founded;