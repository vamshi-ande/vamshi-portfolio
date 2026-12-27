/**
 * The signature object, described once. One set of blocks holds four poses:
 * idea (a single block) → interface (a page) → system (that page with its API, services and data behind it) → product.
 * The realtime scene (Scene.tsx) and the pre-rendered stills in /public/film both read this file.
 */
export type Vec3 = [number, number, number];
type At = { p: Vec3; s: Vec3 };
export type Tone = "body" | "paper" | "lavender" | "violet" | "plum";
export type Piece = { tone: Tone; at: [At, At, At, At] };

export const tones: Record<Tone, string> = {
  body: "#3b2540",
  paper: "#e9e2ec",
  lavender: "#b9a5dc",
  violet: "#7a57c9",
  plum: "#6a3157",
};

/** Hidden inside the block, or inside the page slab. */
const inside: At = { p: [0, 0, 0], s: [0.08, 0.08, 0.08] };
const sunk = (x: number, y: number): At => ({ p: [x, y, 0], s: [0.08, 0.08, 0.06] });

const pieces: Piece[] = [];

// The page: a cube, then a slab, then a laptop lid.
pieces.push({
  tone: "body",
  at: [
    { p: [0, 0, 0], s: [1.7, 1.7, 1.7] },
    { p: [0, 0, 0], s: [6.4, 4, 0.16] },
    { p: [0, 0, 0], s: [6.4, 4, 0.16] },
    { p: [0, 0.1, 0], s: [6.4, 4.1, 0.16] },
  ],
});

/** An interface element: x, y from the page's top-left corner. */
function el(tone: Tone, x: number, y: number, w: number, h: number, lift = 0.1) {
  const p: Vec3 = [x + w / 2 - 3.2, 2 - y - h / 2, 0.08 + lift / 2];
  const on: At = { p, s: [w, h, lift] };
  pieces.push({ tone, at: [inside, on, { p: [p[0], p[1], p[2] + 0.12], s: on.s }, sunk(p[0], p[1])] });
}
el("paper", 0.35, 0.3, 0.55, 0.16);
el("lavender", 3.1, 0.33, 0.5, 0.09, 0.06);
el("lavender", 3.8, 0.33, 0.5, 0.09, 0.06);
el("lavender", 4.5, 0.33, 0.5, 0.09, 0.06);
el("violet", 5.25, 0.24, 0.8, 0.28);
el("paper", 0.35, 0.85, 2.7, 0.3, 0.14);
el("paper", 0.35, 1.25, 2.05, 0.3, 0.14);
el("lavender", 0.35, 1.76, 2.3, 0.08, 0.05);
el("lavender", 0.35, 1.93, 1.8, 0.08, 0.05);
el("violet", 0.35, 2.2, 0.95, 0.3, 0.16);
el("lavender", 3.45, 0.85, 2.6, 1.65, 0.22);
el("plum", 0.35, 2.8, 1.78, 0.9, 0.16);
el("plum", 2.31, 2.8, 1.78, 0.9, 0.16);
el("plum", 4.27, 2.8, 1.78, 0.9, 0.16);

/** A block of the system behind the page, which later becomes part of the machine. */
function sys(tone: Tone, p: Vec3, s: Vec3, product: At) {
  pieces.push({ tone, at: [inside, sunk(p[0] * 0.8, p[1] * 0.8), { p, s }, product] });
}
const deck = (x: number, z: number, w: number, d: number): At => ({ p: [x, -1.99, z], s: [w, 0.05, d] });

// API: one row of narrow gates.
[-2.4, -1.2, 0, 1.2, 2.4].forEach((x, i) => sys("lavender", [x, 0, -1.7], [0.85, 2.7, 0.18], deck(0, 0.62 + i * 0.36, 5.4, 0.26)));
// Services: two rows of cubes.
[-2.05, 0, 2.05].forEach((x) =>
  [0.95, -0.95].forEach((y) => sys(x === 0 ? "violet" : "plum", [x, y, -3.5], [1.25, 1.25, 0.8], { p: [x, -2.08, 1.4], s: [0.3, 0.05, 0.3] })),
);
// Data: three broad stores. One becomes the keyboard deck, one the trackpad, one the phone.
sys("paper", [-2.1, 0, -5.5], [1.7, 3, 0.85], { p: [0, -2.08, 2.05], s: [6.4, 0.16, 4.1] });
sys("body", [0, 0, -5.5], [1.7, 3, 0.85], deck(0, 3.25, 1.9, 1.15));
sys("paper", [2.1, 0, -5.5], [1.7, 3, 0.85], { p: [4.35, -1.02, 2.5], s: [1.12, 2.28, 0.14] });

// Connections, only present while the system is open.
const rod = (x: number, y: number, z0: number, z1: number) =>
  pieces.push({
    tone: "paper",
    at: [inside, sunk(x, y), { p: [x, y, (z0 + z1) / 2], s: [0.05, 0.05, Math.abs(z1 - z0)] }, { p: [x * 0.5, -2.08, 1.6], s: [0.05, 0.05, 0.05] }],
  });
[-2.4, -1.2, 0, 1.2, 2.4].forEach((x) => rod(x, 0.7, 0, -1.7));
[-2.05, 0, 2.05].forEach((x) => [0.95, -0.95].forEach((y) => rod(x, y, -1.7, -3.2)));
[-2.1, 0, 2.1].forEach((x) => rod(x, -0.9, -3.6, -5.2));

export { pieces };

/** Where the whole object sits in each pose: rotation (radians), scale, and centre offset. */
export const stances: { r: Vec3; k: number; c: Vec3 }[] = [
  { r: [0.42, -0.62, 0], k: 1, c: [0, 0, 0] },
  { r: [0.1, -0.34, 0], k: 0.92, c: [0, 0, 0] },
  { r: [0.36, -0.82, 0], k: 0.8, c: [0, 0, 2.6] },
  { r: [0.2, -0.42, 0], k: 0.86, c: [-0.3, 0.5, -1] },
];

/** Screens on the finished product: centre, size. Sit just in front of the lid and the phone. */
export const screens = {
  laptop: { p: [0, 0.12, 0.085] as Vec3, s: [6.1, 3.8] as [number, number] },
  phone: { p: [4.35, -1.02, 2.575] as Vec3, s: [1.0, 2.14] as [number, number] },
};
