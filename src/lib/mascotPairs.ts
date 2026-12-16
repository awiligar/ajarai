const COLORS = ['#3B93F7', '#FFC93C', '#8DD448', '#FF5FA2', '#FF8A4C', '#A98BFA', '#3ECFBF', '#FF6B6B'] as const;
const SHAPES = ['triangle', 'star', 'rabbit', 'heart', 'frog'] as const;
const EYES = ['°', '—', '-', '^'] as const;

export type Shape = (typeof SHAPES)[number];
export type EyeStyle = (typeof EYES)[number];

export interface Mascot {
  shape: Shape;
  eyes: EyeStyle;
  color: string;
  /** Number of points, stars only (5 to 16) */
  points?: number;
}

type Point = [number, number];

interface ShapeSpec {
  inside: (x: number, y: number) => boolean;
  cy: number; // center used to trace the outline
  eye: number; // eye height
  gap: number; // half the distance between eyes
  smooth: number; // corner softening passes
}

const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];

export function randomMascot(): Mascot {
  const shape = pick(SHAPES);
  return {
    shape,
    eyes: pick(EYES),
    color: pick(COLORS),
    points: shape === 'star' ? 5 + Math.floor(Math.random() * 12) : undefined,
  };
}

function oval(x: number, y: number, cx: number, cy: number, rx: number, ry: number, a = 0): boolean {
  const dx = x - cx, dy = y - cy, c = Math.cos(a), s = Math.sin(a);
  return ((dx * c + dy * s) / rx) ** 2 + ((dy * c - dx * s) / ry) ** 2 <= 1;
}

function shapeSpec({ shape, points = 5 }: Mascot): ShapeSpec {
  switch (shape) {
    case 'triangle':
      return { cy: 0.2, eye: 0.25, gap: 0.27, smooth: 160,
        inside: (x, y) => y <= 0.75 && y >= -1 + 1.67 * Math.abs(x) };
    case 'rabbit':
      return { cy: 0.25, eye: 0.22, gap: 0.28, smooth: 14,
        inside: (x, y) => oval(x, y, 0, 0.32, 0.8, 0.62) ||
          oval(x, y, -0.33, -0.5, 0.22, 0.62, -0.2) || oval(x, y, 0.33, -0.5, 0.22, 0.62, 0.2) };
    case 'frog':
      return { cy: 0.2, eye: -0.4, gap: 0.46, smooth: 30,
        inside: (x, y) => oval(x, y, 0, 0.22, 1, 0.66) ||
          oval(x, y, -0.46, -0.34, 0.37, 0.37) || oval(x, y, 0.46, -0.34, 0.37, 0.37) };
    case 'heart':
      return { cy: 0, eye: -0.1, gap: 0.33, smooth: 45,
        inside: (x, y) => {
          const u = x / 0.9, v = -y / 0.9;
          return (u * u + v * v - 1) ** 3 - u * u * v ** 3 <= 0;
        } };
    case 'star': {
      const depth = points < 8 ? 0.34 : 0.22;
      return { cy: 0, eye: 0, gap: 0.2, smooth: points < 8 ? 14 : 5,
        inside: (x, y) => Math.hypot(x, y) <=
          1 - depth * (0.5 - 0.5 * Math.cos(points * (Math.atan2(y, x) + Math.PI / 2))) };
    }
  }
}

function outline({ inside, cy, smooth }: ShapeSpec): Point[] {
  const N = 240;
  let pts: Point[] = Array.from({ length: N }, (_, i): Point => {
    const a = (i / N) * Math.PI * 2;
    let r = 2;
    while (r > 0 && !inside(Math.cos(a) * r, cy + Math.sin(a) * r)) r -= 0.004;
    return [Math.cos(a) * r, cy + Math.sin(a) * r];
  });
  for (let k = 0; k < smooth; k++) {
    pts = pts.map(([x, y], i): Point => {
      const a = pts[(i + N - 1) % N], b = pts[(i + 1) % N];
      return [(a[0] + 2 * x + b[0]) / 4, (a[1] + 2 * y + b[1]) / 4];
    });
  }
  return pts;
}

function drawEye(g: CanvasRenderingContext2D, style: EyeStyle, x: number, y: number): void {
  g.beginPath();
  if (style === '°') {
    g.arc(x, y, Math.max(0.075, g.lineWidth * 1.1), 0, Math.PI * 2);
  } else if (style === '^') {
    g.moveTo(x - 0.1, y + 0.05);
    g.lineTo(x, y - 0.06);
    g.lineTo(x + 0.1, y + 0.05);
  } else {
    const w = style === '—' ? 0.13 : 0.065;
    g.moveTo(x - w, y);
    g.lineTo(x + w, y);
  }
  g.stroke();
}

export function drawMascot(canvas: HTMLCanvasElement, mascot: Mascot = randomMascot()): Mascot {
  const g = canvas.getContext('2d');
  if (!g) throw new Error('Canvas 2D context is not available');

  const spec = shapeSpec(mascot);
  const pts = outline(spec);
  // Render at 2x or more, so small canvases still get smooth edges
  const scale = Math.max(window.devicePixelRatio || 1, 2);
  const px = Math.round((canvas.clientWidth || 300) * scale);
  canvas.width = canvas.height = px; // also clears the canvas

  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const k = (px * 0.86) / Math.max(maxX - minX, maxY - minY);
  g.translate(px / 2, px / 2);
  g.scale(k, k);
  g.translate(-(minX + maxX) / 2, -(minY + maxY) / 2);

  g.beginPath();
  pts.forEach(([x, y]) => g.lineTo(x, y));
  g.closePath();
  g.fillStyle = mascot.color;
  g.fill();

  g.strokeStyle = '#17181a';
  g.lineWidth = Math.max(0.06, (2 * scale) / k); // eyes stay at least 2 CSS px thick
  g.lineCap = 'round';
  g.lineJoin = 'round';
  drawEye(g, mascot.eyes, -spec.gap, spec.eye);
  drawEye(g, mascot.eyes, spec.gap, spec.eye);

  return mascot;
}

/** Draws a new random mascot on each of the two canvases. */
export function fireMascotPair(idA = 'model_a', idB = 'model_b'): [Mascot, Mascot] {
  const get = (id: string): HTMLCanvasElement => {
    const el = document.getElementById(id);
    if (!(el instanceof HTMLCanvasElement)) throw new Error(`No canvas with id "${id}"`);
    return el;
  };
  const a = get(idA), b = get(idB);
  return [drawMascot(a), drawMascot(b)];
}

/** Redraws the same mascot whenever the canvas changes size. Returns a cleanup function. */
export function keepSharp(canvas: HTMLCanvasElement, mascot: Mascot): () => void {
  const observer = new ResizeObserver(() => {
    if (canvas.clientWidth) drawMascot(canvas, mascot);
  });
  observer.observe(canvas);
  return () => observer.disconnect();
}