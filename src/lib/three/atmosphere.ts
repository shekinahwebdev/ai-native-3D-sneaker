/**
 * Derives a barely-there ambient tint from the currently selected sneaker's
 * dominant color, so the hero atmosphere reflects the design without ever
 * becoming a colored background fill. Near-white/near-black uppers fall back
 * to a neutral tint since a literal hue read would look wrong (a faint tinted
 * halo around a white or black shoe reads as a lighting error, not a design cue).
 */
function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

function saturation([r, g, b]: [number, number, number]): number {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
}

export function atmosphereGradient(dominantColor: string): string {
  const rgb = hexToRgb(dominantColor);
  const luminance = relativeLuminance(rgb);
  const sat = saturation(rgb);

  const neutral = luminance > 0.8 || sat < 0.08;
  const [r, g, b] = neutral ? [255, 255, 255] : rgb;

  return [
    `radial-gradient(circle at 72% 48%, rgba(${r}, ${g}, ${b}, 0.06), rgba(${r}, ${g}, ${b}, 0.018) 30%, transparent 60%)`,
    "#090909",
  ].join(", ");
}
