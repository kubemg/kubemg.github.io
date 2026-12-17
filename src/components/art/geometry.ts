// Every illustration on the site is built from one solid: the hexagon of the
// kubemg mark, given thickness. It is pushed back along the hexagon's own
// 30-degree axis, so exactly two side faces show and the outline stays a hexagon.

const HALF_WIDTH = Math.sqrt(3) / 2

type Point = [number, number]

const join = (points: Point[]) =>
  points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')

export function corners(x: number, y: number, r: number): Point[] {
  const w = r * HALF_WIDTH
  return [
    [x, y - r],
    [x + w, y - r / 2],
    [x + w, y + r / 2],
    [x, y + r],
    [x - w, y + r / 2],
    [x - w, y - r / 2],
  ]
}

export function solid(x: number, y: number, r: number, depth: number) {
  const front = corners(x, y, r)
  const back = front.map(
    ([px, py]): Point => [px - depth * HALF_WIDTH, py + depth / 2],
  )
  return {
    front: join(front),
    left: join([front[4], front[5], back[5], back[4]]),
    base: join([front[3], front[4], back[4], back[3]]),
  }
}

/** The centres of a honeycomb: one in the middle and six around it. */
export function honeycomb(x: number, y: number, r: number, gap = 1.14) {
  const step = 2 * r * HALF_WIDTH * gap
  const ring = [0, 60, 120, 180, 240, 300].map((deg) => {
    const a = (deg * Math.PI) / 180
    return { x: x + step * Math.cos(a), y: y + step * Math.sin(a), deg }
  })
  return [{ x, y, deg: -1 }, ...ring].sort((a, b) => b.x - a.x || a.y - b.y)
}

/** A hexagonal wall with an opening in the middle of its left side. */
export function wall(x: number, y: number, r: number, opening: number) {
  const c = corners(x, y, r)
  const left = c[4][0]
  return (
    `M${left.toFixed(1)} ${(y + opening / 2).toFixed(1)}` +
    [c[4], c[3], c[2], c[1], c[0], c[5]]
      .map(([px, py]) => `L${px.toFixed(1)} ${py.toFixed(1)}`)
      .join('') +
    `L${left.toFixed(1)} ${(y - opening / 2).toFixed(1)}`
  )
}
