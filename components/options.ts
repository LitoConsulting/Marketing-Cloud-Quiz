// Shared answer styling for phone and big screen, so the colors/shapes match between the two.
// Colors come from the active theme's CSS variables (app/globals.css); icons from the theme config.
export const OPTION_COLORS = ['bg-opt-1', 'bg-opt-2', 'bg-opt-3', 'bg-opt-4'];
export const OPTION_HEX = ['rgb(var(--opt-1))', 'rgb(var(--opt-2))', 'rgb(var(--opt-3))', 'rgb(var(--opt-4))'];

export function ordinal(n: number): string {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export function formatPoints(n: number): string {
  return n.toLocaleString('en-US');
}
