// Live Fractal Studio controls. Draw code reads them through built-ins, so a
// slider updates the picture without rewriting the editor.

const params = {
  depth: 5,
  angle: 28,
  symmetry: 5,
  scale: 60,
  color: 0,
  anim: 0,
}

function clamp(n, lo, hi) {
  n = n | 0
  return n < lo ? lo : n > hi ? hi : n
}

export function setStudio(studio) {
  params.depth = clamp(studio.depth, 1, 8)
  params.angle = clamp(studio.angle, 0, 180)
  params.symmetry = clamp(studio.symmetry, 1, 12)
  params.scale = clamp(studio.scale, 10, 140)
  params.color = clamp(studio.color, 0, 3)
  params.anim = clamp(studio.anim, 0, 2)
}

export function depth() {
  return params.depth
}

export function angle() {
  return params.angle
}

export function symmetry() {
  return params.symmetry
}

export function scale() {
  return params.scale
}

export function colorMode() {
  return params.color
}

export function animMode() {
  return params.anim
}

// 0 rainbow by index, 1 hue by recursion level, 2 one ink, 3 a fixed palette.
export function paint(index, level) {
  const i = index | 0
  const lv = level | 0
  if (params.color === 2) return 0xf2e2c4
  if (params.color === 3) {
    const palette = [0xf07178, 0xffcb6b, 0xc3e88d, 0x89ddff, 0xc792ea, 0xf78c6c]
    const n = i < 0 ? -i : i
    return palette[n % palette.length]
  }
  const hue = params.color === 1 ? (lv * 47) % 360 : (i * 19) % 360
  return hsl(hue < 0 ? hue + 360 : hue, 0.75, 0.64)
}

function hsl(h, s, l) {
  const a = s * Math.min(l, 1 - l)
  const channel = (n) => {
    const k = (n + h / 30) % 12
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
    return Math.round(255 * color)
  }
  return (channel(0) << 16) | (channel(8) << 8) | channel(4)
}

// Rotate the integer vector (x, y) by degrees. Returns a Gleam pair.
export function rotate(x, y, degrees) {
  const r = (degrees | 0) * Math.PI / 180
  const c = Math.cos(r)
  const s = Math.sin(r)
  return [Math.round(x * c - y * s), Math.round(x * s + y * c)]
}

export function roll(min, max) {
  const lo = min | 0
  const hi = max | 0
  return lo + Math.floor(Math.random() * (hi - lo + 1))
}
