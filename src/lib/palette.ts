export type VisitorPaletteId = "warm-editorial" | "obsidian-mint" | "aubergine-pearl";

export const DEFAULT_PALETTE: VisitorPaletteId = "warm-editorial";
export const PALETTE_STORAGE_KEY = "portfolio_theme_palette";
export const PALETTE_CHANGE_EVENT = "portfolio-palette-change";

export interface PaletteOptionMeta {
  id: VisitorPaletteId;
  label: string;
  description: string;
  swatches: [string, string, string];
}

export const VISITOR_PALETTES: PaletteOptionMeta[] = [
  {
    id: "warm-editorial",
    label: "Warm Editorial",
    description: "Espresso black, burgundy & warm beige",
    swatches: ["#120e0d", "#a83842", "#d8bfa3"],
  },
  {
    id: "obsidian-mint",
    label: "Obsidian Mint",
    description: "Deep obsidian, mint & parchment",
    swatches: ["#070909", "#8be0c5", "#d4bc94"],
  },
  {
    id: "aubergine-pearl",
    label: "Aubergine & Pearl",
    description: "Restrained plum charcoal & soft pearl",
    swatches: ["#29242d", "#715c70", "#eee8ed"],
  },
];

export function isValidVisitorPalette(value: string | null | undefined): value is VisitorPaletteId {
  return (
    value === "warm-editorial" ||
    value === "obsidian-mint" ||
    value === "aubergine-pearl"
  );
}
