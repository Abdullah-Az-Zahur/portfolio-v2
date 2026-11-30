export const mountKeyframes = {
  opacity: [0, 1, 0, 1, 0, 1, 0.15, 1, 0.35, 1, 0.6, 1, 1],
  filter: [
    "brightness(8) blur(1.5px)",
    "brightness(0.1) blur(0px)",
    "brightness(8) blur(1.2px)",
    "brightness(0.15) blur(0px)",
    "brightness(6) blur(1px)",
    "brightness(0.3) blur(0px)",
    "brightness(5) blur(0.8px)",
    "brightness(0.5) blur(0px)",
    "brightness(3) blur(0.5px)",
    "brightness(0.85) blur(0px)",
    "brightness(1.8) blur(0.2px)",
    "brightness(1.2) blur(0px)",
    "brightness(1) blur(0px)",
  ],
  textShadow: [
    "0 0 20px var(--brand-glow, rgba(103,232,249,0.85))",
    "none",
    "0 0 20px var(--brand-glow, rgba(103,232,249,0.85))",
    "none",
    "0 0 18px var(--brand-glow, rgba(103,232,249,0.85))",
    "none",
    "0 0 14px var(--brand-glow, rgba(103,232,249,0.85))",
    "none",
    "0 0 10px var(--brand-glow, rgba(103,232,249,0.85))",
    "none",
    "0 0 6px var(--brand-glow, rgba(103,232,249,0.85))",
    "0 0 3px var(--brand-glow, rgba(103,232,249,0.85))",
    "none",
  ],
};

export const mountTimes = [
  0, 0.05, 0.1, 0.18, 0.24, 0.34, 0.42, 0.54, 0.62, 0.74, 0.82, 0.92, 1,
];

export const activeKeyframes = {
  opacity: [1, 0.15, 1, 0.3, 1],
  filter: [
    "brightness(1)",
    "brightness(4)",
    "brightness(2.5)",
    "brightness(3.5)",
    "brightness(1)",
  ],
  textShadow: [
    "0 0 0px transparent",
    "0 0 12px var(--brand-glow, rgba(103,232,249,0.85))",
    "0 0 18px var(--brand-glow, rgba(103,232,249,0.85))",
    "0 0 10px var(--brand-glow, rgba(103,232,249,0.85))",
    "0 0 0px transparent",
  ],
};

export function getInitialDelays(text: string) {
  return Array.from({ length: text.length }, (_, index) => {
    if (text[index] === " ") return 0;
    const seed = (index * 9301 + 49297) % 233280;
    return (seed / 233280) * 1.8;
  });
}
