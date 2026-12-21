export const brands = [
  "BN Paul",
  "GEW",
  "Krishna Rubber",
  "DI valves",
  "VG",
  "VNC",
  "Shree Siddhi",
  "Shree Shyam",
  "Shree",
  "JUTC",
  "Ajanta",
  "Shaurya",
  "Kritika",
  "Agrawal",
  "Inder",
  "Ludhra",
];

export const brandLink = (name) =>
  "/brands/" + name.toLowerCase().replaceAll(" ", "-") + "/";
export const pages = brands.map(brandLink);
