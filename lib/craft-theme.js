// Per-craft colours (match the chip colours in globals.css) and icon path.
export const craftTheme = {
  crochet: { bg: "#F3DDF0", bd: "#B98BB5", fg: "#5B2A57" },
  pottery: { bg: "#FBE8CF", bd: "#D9A25F", fg: "#6B4112" },
  "grass-weaving": { bg: "#E3EDD6", bd: "#8DAA6A", fg: "#3F5A22" },
  woodwork: { bg: "#F8D9B8", bd: "#D08A4C", fg: "#6B3A12" },
  "warli-art": { bg: "#FCEBB5", bd: "#E0B53A", fg: "#6B5000" },
  "home-decor": { bg: "#F9D9CF", bd: "#D88C78", fg: "#6B2E1E" },
};
export const craftIcon = (slug) => `/crafts/${slug}.png`;
