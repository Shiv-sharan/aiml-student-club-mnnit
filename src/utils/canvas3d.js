const PHI = (1 + Math.sqrt(5)) / 2;

export const ICOSAHEDRON_VERTS = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

export const ICOSAHEDRON_EDGES = (() => {
  const edges = [];
  for (let i = 0; i < ICOSAHEDRON_VERTS.length; i += 1) {
    for (let j = i + 1; j < ICOSAHEDRON_VERTS.length; j += 1) {
      const dist = Math.hypot(
        ICOSAHEDRON_VERTS[i][0] - ICOSAHEDRON_VERTS[j][0],
        ICOSAHEDRON_VERTS[i][1] - ICOSAHEDRON_VERTS[j][1],
        ICOSAHEDRON_VERTS[i][2] - ICOSAHEDRON_VERTS[j][2]
      );
      if (dist < 1.15) edges.push([i, j]);
    }
  }
  return edges;
})();

export const CUBE_VERTS = [
  [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
  [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1],
  [0, 0, 0],
];

export const CUBE_EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
  [0, 6], [1, 7], [2, 4], [3, 5],
];

/**
 * Perspective-project a 3D point after X/Y rotation into 2D canvas coordinates.
 */
export function project3D(vx, vy, vz, ax, ay, scale, cx, cy, fov = 340) {
  const cy1 = Math.cos(ay);
  const sy1 = Math.sin(ay);
  const x1 = vx * cy1 - vz * sy1;
  const z1 = vx * sy1 + vz * cy1;
  const cx1 = Math.cos(ax);
  const sx1 = Math.sin(ax);
  const y2 = vy * cx1 - z1 * sx1;
  const z2 = vy * sx1 + z1 * cx1;
  const depth = fov / (fov + z2 * scale);
  return { x: cx + x1 * scale * depth, y: cy + y2 * scale * depth, z: z2 };
}
