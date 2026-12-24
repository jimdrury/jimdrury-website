import type { AuroraVariantUniforms } from "@/components/aurora-background";

type Rgb = [number, number, number];

const clamp01 = (value: number): number => {
  return Math.min(1, Math.max(0, value));
};

export const hexToRgb = (hex: string): Rgb => {
  const value = hex.replace("#", "");
  return [
    Number.parseInt(value.slice(0, 2), 16) / 255,
    Number.parseInt(value.slice(2, 4), 16) / 255,
    Number.parseInt(value.slice(4, 6), 16) / 255,
  ];
};

const channelToLinear = (channel: number): number => {
  const value = clamp01(channel);
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
};

export const relativeLuminance = ([r, g, b]: Rgb): number => {
  return (
    0.2126 * channelToLinear(r) +
    0.7152 * channelToLinear(g) +
    0.0722 * channelToLinear(b)
  );
};

export const contrastRatio = (foreground: Rgb, background: Rgb): number => {
  const first = relativeLuminance(foreground);
  const second = relativeLuminance(background);
  const [lighter, darker] = first > second ? [first, second] : [second, first];
  return (lighter + 0.05) / (darker + 0.05);
};

const mix = (from: Rgb, to: Rgb, amount: number): Rgb => {
  return [
    from[0] * (1 - amount) + to[0] * amount,
    from[1] * (1 - amount) + to[1] * amount,
    from[2] * (1 - amount) + to[2] * amount,
  ];
};

const ease = (value: number): number => {
  return value * value * value * (value * (value * 6 - 15) + 10);
};

const paletteColor = (t: number, colors: [Rgb, Rgb, Rgb, Rgb]): Rgb => {
  const wrapped = ((t % 1) + 1) % 1;
  const segment = wrapped * 4;
  const amount = ease(segment - Math.floor(segment));
  if (segment < 1) {
    return mix(colors[0], colors[1], amount);
  }
  if (segment < 2) {
    return mix(colors[1], colors[2], amount);
  }
  if (segment < 3) {
    return mix(colors[2], colors[3], amount);
  }
  return mix(colors[3], colors[0], amount);
};

const hash = (x: number, y: number): number => {
  const value = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return value - Math.floor(value);
};

const octave = (x: number, y: number, time: number): number => {
  let value = Math.sin(x * 3 + time);
  value += Math.sin(y * 3.7 - time * 0.8);
  value += Math.sin((x + y) * 2.3 + time * 0.6);
  value += Math.sin(Math.hypot(x - 0.5, y - 0.5) * 6 - time);
  return value * 0.25;
};

const fbm = (x: number, y: number, time: number): number => {
  let value = 0;
  let amplitude = 0.65;
  let px = x;
  let py = y;
  let t = time;
  for (let i = 0; i < 3; i += 1) {
    value += octave(px, py, t) * amplitude;
    px *= 2;
    py *= 2;
    t *= 1.2;
    amplitude *= 0.5;
  }
  return value;
};

const flowField = (
  x: number,
  y: number,
  time: number,
): { flow: number; warp: number } => {
  const qx = fbm(x, y, time);
  const qy = fbm(x + 5.2, y + 1.3, time);
  const rx = fbm(x + 1.8 * qx + 1.7, y + 1.8 * qy + 9.2, time * 0.6);
  const ry = fbm(x + 1.8 * qx + 8.3, y + 1.8 * qy + 2.8, time * 0.6);
  return {
    flow: fbm(x + 2 * rx, y + 2 * ry, time),
    warp: Math.hypot(rx, ry),
  };
};

const smoothstep = (edge0: number, edge1: number, value: number): number => {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

const shadePixel = (
  uvx: number,
  uvy: number,
  time: number,
  uniforms: AuroraVariantUniforms,
  seed: number,
  fragX: number,
  fragY: number,
): Rgb => {
  const angle = ((uniforms.angle + seed) * Math.PI) / 180;
  const dirX = Math.cos(angle);
  const dirY = Math.sin(angle);
  const gradient = (uvx - 0.5) * dirX + (uvy - 0.5) * dirY + 0.5;
  const t = time * uniforms.speed;
  const { flow, warp } = flowField(
    uvx * uniforms.detail + dirX * 0.5 * t + uniforms.angle + seed,
    uvy * uniforms.detail + dirY * 0.5 * t + uniforms.angle + seed,
    t,
  );
  let color = paletteColor(gradient * 0.3 + t + flow * uniforms.turbulence, [
    uniforms.color1,
    uniforms.color2,
    uniforms.color3,
    uniforms.color4,
  ]);
  const highlight = smoothstep(0.5, 1.4, warp) * 0.18;
  color = [
    color[0] + highlight * 0.9,
    color[1] + highlight * 0.95,
    color[2] + highlight * 1,
  ];
  const shadeAmount = 0.78 + 0.22 * smoothstep(1.3, 0, warp);
  color = [
    color[0] * shadeAmount,
    color[1] * shadeAmount,
    color[2] * shadeAmount,
  ];
  const grain = (hash(fragX, fragY) - 0.5) * 0.04;
  return [
    clamp01(color[0] + grain),
    clamp01(color[1] + grain),
    clamp01(color[2] + grain),
  ];
};

export type SwirlContrastSample = {
  brightest: Rgb;
  darkest: Rgb;
  worstByInk: Record<string, number>;
};

export const sampleSwirlContrast = ({
  uniforms,
  seed = 0,
  inks,
  region = { x0: 40, x1: 760, y0: 4, y1: 300 },
  width = 1440,
  height = 300,
}: {
  uniforms: AuroraVariantUniforms;
  seed?: number;
  inks: Record<string, string>;
  region?: { x0: number; x1: number; y0: number; y1: number };
  width?: number;
  height?: number;
}): SwirlContrastSample => {
  const fallback = hexToRgb(uniforms.fallback);
  let brightest: Rgb = [0, 0, 0];
  let darkest: Rgb = [1, 1, 1];
  let brightestLum = -1;
  let darkestLum = 2;

  for (const time of [0, 0.8, 2.4, 5.1, 9.6]) {
    for (let y = region.y0; y < region.y1; y += 8) {
      for (let x = region.x0; x < region.x1; x += 8) {
        const shader = shadePixel(
          x / width,
          y / height,
          time,
          uniforms,
          seed,
          x,
          y,
        );
        const visible = mix(fallback, shader, uniforms.opacity);
        const luminance = relativeLuminance(visible);
        if (luminance > brightestLum) {
          brightestLum = luminance;
          brightest = visible;
        }
        if (luminance < darkestLum) {
          darkestLum = luminance;
          darkest = visible;
        }
      }
    }
  }

  const worstByInk: Record<string, number> = {};
  for (const [name, hex] of Object.entries(inks)) {
    const ink = hexToRgb(hex);
    worstByInk[name] = Math.min(
      contrastRatio(ink, brightest),
      contrastRatio(ink, darkest),
    );
  }

  return { brightest, darkest, worstByInk };
};

export const formatRgb = (color: Rgb): string => {
  return `rgb(${color.map((channel) => Math.round(channel * 255)).join(", ")})`;
};
