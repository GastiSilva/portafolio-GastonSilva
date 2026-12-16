// Procedural nebula texture: domain-warped fractal noise (gas filaments),
// a second noise field for dark dust lanes, and a diagonal band that
// concentrates the gas like a real nebula instead of filling the screen.
// Pure JS with no DOM, so it can run in a worker-free effect or in Node.

function makeNoise(seed) {
  function hash(x, y) {
    let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ seed
    h = Math.imul(h ^ (h >>> 13), 1274126177)
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295
  }

  function noise(x, y) {
    const xi = Math.floor(x)
    const yi = Math.floor(y)
    const xf = x - xi
    const yf = y - yi
    const u = xf * xf * (3 - 2 * xf)
    const v = yf * yf * (3 - 2 * yf)
    const a = hash(xi, yi)
    const b = hash(xi + 1, yi)
    const c = hash(xi, yi + 1)
    const d = hash(xi + 1, yi + 1)
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
  }

  // Each octave is rotated so the value-noise grid does not show.
  const COS = Math.cos(0.6)
  const SIN = Math.sin(0.6)
  return function fbm(x, y, octaves = 5) {
    let sum = 0
    let amp = 0.5
    let norm = 0
    for (let i = 0; i < octaves; i++) {
      sum += amp * noise(x, y)
      norm += amp
      const nx = (x * COS - y * SIN) * 2.03 + 17.1
      y = (x * SIN + y * COS) * 2.03 + 9.7
      x = nx
      amp *= 0.5
    }
    return sum / norm
  }
}

/** Vertical center (0-1) of the nebula band at horizontal position nx (0-1). */
export const bandCenterY = (nx) => 0.82 - 0.62 * nx

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v)
const smooth = (e0, e1, v) => {
  const t = clamp01((v - e0) / (e1 - e0))
  return t * t * (3 - 2 * t)
}
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]

const DARK = {
  base: [3, 4, 10],
  deep: [42, 40, 112], // cold indigo, the bulk of the gas
  teal: [32, 134, 164], // oxygen-like blue-teal
  rose: [184, 68, 132], // dusty hydrogen rose, kept desaturated
  core: [236, 214, 222], // pale glow where the gas is densest
}

const LIGHT = {
  base: [250, 252, 251],
  deep: [178, 224, 198], // soft pitch green
  teal: [166, 208, 238], // pale sky
  rose: [208, 188, 236], // faint lavender
  core: [255, 255, 255],
}

/**
 * Builds the nebula fields once and returns RGBA pixels for both themes.
 * @returns {{ width: number, height: number, dark: Uint8ClampedArray, light: Uint8ClampedArray }}
 */
export function generateNebula(width, height, seed = 1337) {
  const fbm = makeNoise(seed)
  const dark = new Uint8ClampedArray(width * height * 4)
  const light = new Uint8ClampedArray(width * height * 4)
  const scale = 2.4 / width

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const px = x * scale
      const py = y * scale
      const nx = x / width
      const ny = y / height

      // Domain warping: q bends space, r bends it again, f is the final gas.
      const qx = fbm(px, py, 4)
      const qy = fbm(px + 5.2, py + 1.3, 4)
      const rx = fbm(px + 3 * qx + 1.7, py + 3 * qy + 9.2, 4)
      const ry = fbm(px + 3 * qx + 8.3, py + 3 * qy + 2.8, 4)
      const f = fbm(px + 2.6 * rx, py + 2.6 * ry)
      // Fine filaments that ride on the warped field.
      const fine = fbm(px * 3.2 + rx * 2, py * 3.2 + ry * 2, 4)
      // Broad, soft glow under the filaments so the gas reads as volume.
      const glow = smooth(0.32, 0.72, fbm(px * 0.55 + 3.1, py * 0.55 + 7.4, 3))

      // Diagonal band from bottom-left to top-right.
      const d = (ny - bandCenterY(nx)) * 1.15
      const band = Math.exp(-(d * d) / (2 * 0.2 * 0.2))

      let gas = (0.62 * smooth(0.36, 0.8, f) + 0.38 * glow) * (0.14 + 0.86 * band)
      const dust = smooth(0.52, 0.74, fbm(px * 2.2 + rx * 1.5, py * 2.2 + ry * 1.5, 4))
      gas *= 1 - 0.7 * dust * band
      gas = clamp01((gas + 0.3 * smooth(0.5, 0.8, fine) * band * gas) * 1.55)

      const tealMix = smooth(0.42, 0.68, qx)
      const roseMix = smooth(0.45, 0.66, ry) * band
      const coreMix = smooth(0.6, 0.82, f) * glow * band * (1 - dust)

      for (const [palette, out, strength] of [
        [DARK, dark, 1],
        [LIGHT, light, 1],
      ]) {
        let col = mix(palette.deep, palette.teal, tealMix)
        col = mix(col, palette.rose, roseMix)
        col = mix(col, palette.core, coreMix * 0.7)
        const final = mix(palette.base, col, gas * strength)
        const i = (y * width + x) * 4
        out[i] = final[0]
        out[i + 1] = final[1]
        out[i + 2] = final[2]
        out[i + 3] = 255
      }
    }
  }

  return { width, height, dark, light }
}
