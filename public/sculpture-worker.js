const norm = (v) => {
  const l = Math.hypot(...v);
  return v.map((n) => n / l);
};
const cross = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const center = (t) => [
  (2 + 0.62 * Math.cos(3 * t)) * Math.cos(2 * t),
  (2 + 0.62 * Math.cos(3 * t)) * Math.sin(2 * t),
  0.95 * Math.sin(3 * t),
];
function mesh() {
  const points = [];
  const faces = [];
  const n = 128,
    m = 10;
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2,
      c = center(t),
      d = center(t + 0.001);
    const tangent = norm(d.map((v, k) => v - c[k]));
    const side = norm(cross(tangent, [0, 0, 1])),
      up = cross(tangent, side);
    for (let j = 0; j < m; j++) {
      const a = (j / m) * Math.PI * 2;
      points.push(
        c.map(
          (v, k) => v + 0.31 * (Math.cos(a) * side[k] + Math.sin(a) * up[k]),
        ),
      );
    }
  }
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++)
      faces.push([
        i * m + j,
        ((i + 1) % n) * m + j,
        ((i + 1) % n) * m + ((j + 1) % m),
        i * m + ((j + 1) % m),
      ]);
  return { points, faces };
}
let el,
  ctx,
  width = 500,
  height = 500,
  angle = 0.45,
  timer;
let playing = true,
  active = true;
const pointer = { x: 0, y: 0 };
const { points, faces } = mesh();
function draw() {
  if (!ctx || !el) return;
  const a = angle + pointer.x * 0.18,
    b = 0.55 + pointer.y * 0.18;
  const rotated = points.map(([x, y, z]) => {
    const xx = x * Math.cos(a) + z * Math.sin(a),
      zz = -x * Math.sin(a) + z * Math.cos(a);
    return [
      xx,
      y * Math.cos(b) - zz * Math.sin(b),
      y * Math.sin(b) + zz * Math.cos(b),
    ];
  });
  const scale = Math.min(width, height) * 0.145;
  const projected = rotated.map(([x, y, z]) => {
    const p = 8 / (8 - z);
    return [width / 2 + x * scale * p, height / 2 + y * scale * p];
  });
  ctx.clearRect(0, 0, width, height);
  const sorted = faces
    .map((f) => ({ f, z: f.reduce((s, i) => s + rotated[i][2], 0) / 4 }))
    .sort((a, b) => a.z - b.z);
  for (const { f, z } of sorted) {
    const p = rotated[f[0]],
      q = rotated[f[1]],
      r = rotated[f[2]];
    const normal = norm(
      cross(
        q.map((v, k) => v - p[k]),
        r.map((v, k) => v - p[k]),
      ),
    );
    const light = Math.abs(
      normal[0] * 0.35 + normal[1] * -0.65 + normal[2] * 0.67,
    );
    const shine = Math.pow(light, 13);
    const value = Math.min(245, 30 + light * 105 + shine * 115);
    const warm = Math.max(0, normal[0] * -1) * Math.max(0, normal[2]) * 0.4;
    ctx.fillStyle = `rgb(${Math.round(value + warm * 50)},${Math.round(value - warm * 12)},${Math.round(value - warm * 24)})`;
    ctx.beginPath();
    f.forEach((index, j) => {
      const v = projected[index];
      if (j === 0) ctx.moveTo(v[0], v[1]);
      else ctx.lineTo(v[0], v[1]);
    });
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ctx.fillStyle;
    ctx.lineWidth = 0.65;
    ctx.stroke();
  }
}
function schedule() {
  clearTimeout(timer);
  if (playing && active) {
    timer = setTimeout(() => {
      angle += 0.004;
      draw();
      schedule();
    }, 33);
  }
}
onmessage = ({ data }) => {
  if (data.type === "init") {
    el = data.canvas;
    ctx = el.getContext("2d");
  }
  if (data.type === "size" && ctx) {
    width = data.width;
    height = data.height;
    el.width = width * data.dpr;
    el.height = height * data.dpr;
    ctx.setTransform(data.dpr, 0, 0, data.dpr, 0, 0);
    draw();
    postMessage("ready");
  }
  if (data.type === "state") {
    playing = data.playing;
    active = data.active;
  }
  if (data.type === "pointer") {
    pointer.x = data.x;
    pointer.y = data.y;
    if (!playing && active) draw();
  }
  // Pointer messages update the pose without starving the animation timer.
  if (data.type !== "pointer") schedule();
};
