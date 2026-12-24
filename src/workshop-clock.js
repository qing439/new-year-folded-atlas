// A working enamel-and-brass clock on the workshop gable. The painted dial on
// village-workshop is covered by this foil-stamped one; winding the gear swings
// its hands from 11:52 to midnight and pops the dial as it strikes.
const SIZE = 384, C = SIZE / 2;
const GOLD = '#e6c177', GOLD_LIGHT = '#ffe6b0', GOLD_DARK = '#9d6f3c', CREAM = '#f6e6c2';

function canvas() {
  const c = document.createElement('canvas');
  c.width = c.height = SIZE;
  return c;
}
function goldStroke(ctx) {
  const g = ctx.createLinearGradient(0, 0, SIZE, SIZE);
  g.addColorStop(0, GOLD_LIGHT); g.addColorStop(.4, '#d8a860');
  g.addColorStop(.74, GOLD_DARK); g.addColorStop(1, '#e9c887');
  return g;
}
function star(ctx, x, y, r, color) {
  ctx.fillStyle = color; ctx.beginPath();
  for (let k = 0; k < 16; k++) {
    const a = k * Math.PI / 8, s = k % 2 ? r * .24 : r;
    ctx.lineTo(x + s * Math.sin(a), y + s * Math.cos(a));
  }
  ctx.closePath(); ctx.fill();
}
function drawDial() {
  const c = canvas(), x = c.getContext('2d');
  // Deep enamel face.
  const face = x.createRadialGradient(C - 40, C - 56, 16, C, C, 186);
  face.addColorStop(0, '#315a4b'); face.addColorStop(.62, '#173d36'); face.addColorStop(1, '#0a231f');
  x.beginPath(); x.arc(C, C, 176, 0, Math.PI * 2); x.fillStyle = face; x.fill();
  let seed = 9173;
  const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 1200; i++) {
    x.fillStyle = rnd() > .5 ? 'rgba(255,214,150,.055)' : 'rgba(0,0,0,.075)';
    x.fillRect(rnd() * SIZE, rnd() * SIZE, 1 + rnd() * 2, 1);
  }
  // Outer brass rim and inner rules.
  x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 4;
  x.beginPath(); x.arc(C, C, 185, 0, Math.PI * 2); x.stroke();
  x.strokeStyle = goldStroke(x); x.lineWidth = 9;
  x.beginPath(); x.arc(C, C, 181, 0, Math.PI * 2); x.stroke();
  x.strokeStyle = 'rgba(255,246,206,.85)'; x.lineWidth = 1.4;
  x.beginPath(); x.arc(C, C, 175, 0, Math.PI * 2); x.stroke();
  x.strokeStyle = goldStroke(x); x.lineWidth = 2.6;
  x.beginPath(); x.arc(C, C, 160, 0, Math.PI * 2); x.stroke();
  // Minute track: sixty ticks, with longer gilded hours.
  for (let i = 0; i < 60; i++) {
    const a = i * Math.PI / 30, five = i % 5 === 0;
    const r0 = five ? 146 : 153, r1 = 168;
    x.strokeStyle = five ? CREAM : 'rgba(230,193,119,.72)';
    x.lineWidth = five ? 3.4 : 1.3; x.lineCap = 'round';
    x.beginPath();
    x.moveTo(C + Math.sin(a) * r0, C - Math.cos(a) * r0);
    x.lineTo(C + Math.sin(a) * r1, C - Math.cos(a) * r1);
    x.stroke();
  }
  // Painted hour numerals, slightly softened with a cast shadow.
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = 'bold 41px Georgia, "Times New Roman", serif';
  for (let n = 1; n <= 12; n++) {
    const a = n * Math.PI / 6;
    const px = C + Math.sin(a) * 121, py = C - Math.cos(a) * 121;
    x.fillStyle = 'rgba(0,0,0,.42)'; x.fillText(String(n), px + 1.5, py + 2);
    x.fillStyle = n % 3 === 0 ? '#fff1c8' : CREAM; x.fillText(String(n), px, py);
  }
  // A small maker's rosette below the twelve.
  star(x, C, C + 64, 10, 'rgba(230,193,119,.72)');
  star(x, C, C - 64, 0, GOLD);
  return c;
}
function drawHand(length, width, spade) {
  const c = canvas(), x = c.getContext('2d');
  x.save(); x.translate(C, C);
  const paint = goldStroke(x);
  x.shadowColor = 'rgba(0,0,0,.42)'; x.shadowBlur = 5; x.shadowOffsetX = 2; x.shadowOffsetY = 3;
  // Tail counterweight.
  x.beginPath(); x.arc(0, 30, width * .82, 0, Math.PI * 2); x.fillStyle = paint; x.fill();
  // Shaft with a pointed tip and a little spade shoulder.
  x.beginPath();
  x.moveTo(-width * .5, 24);
  x.lineTo(-width * .42, -length * .6);
  x.lineTo(-width * (spade ? 1.55 : .9), -length * .7);
  x.lineTo(-width * (spade ? 1.35 : .68), -length * .83);
  x.lineTo(0, -length);
  x.lineTo(width * (spade ? 1.35 : .68), -length * .83);
  x.lineTo(width * (spade ? 1.55 : .9), -length * .7);
  x.lineTo(width * .42, -length * .6);
  x.lineTo(width * .5, 24);
  x.closePath(); x.fillStyle = paint; x.fill();
  x.shadowColor = 'transparent';
  // Engraved centre line.
  x.strokeStyle = 'rgba(70,40,14,.55)'; x.lineWidth = 1.4;
  x.beginPath(); x.moveTo(0, 14); x.lineTo(0, -length * .88); x.stroke();
  x.restore();
  return c;
}
export function installWorkshopClock(T, shop, effects) {
  // Measured on village-workshop.webp: 901 x 480, dial centre (434, 148), r 70.
  const IW = 901, IH = 480, CX = 434, CY = 149, R = 70.5;
  const diameter = 2 * R / IW * shop.width;
  const group = new T.Group();
  group.name = 'Working gable clock';
  group.position.set((CX / IW - .5) * shop.width, (1 - CY / IH) * shop.height + shop.lift, .024);
  shop.pose.add(group);
  function plane(canvas, order, opacity = 1) {
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4;
    const mat = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false, opacity });
    const mesh = new T.Mesh(new T.PlaneGeometry(diameter, diameter), mat);
    mesh.renderOrder = order; mesh.frustumCulled = false; group.add(mesh);
    return { mesh, mat };
  }
  const dial = plane(drawDial(), 2);
  const hour = plane(drawHand(106, 15, true), 3);
  const minute = plane(drawHand(160, 7, false), 4);
  const cap = new T.Mesh(new T.CircleGeometry(diameter * 26 / SIZE, 20),
    new T.MeshBasicMaterial({ color: 0xe6c177, toneMapped: false }));
  cap.position.z = .003; cap.renderOrder = 5; group.add(cap);

  // 11:52 -> midnight. The minute hand takes one extra lap while the hour
  // hand eases up to twelve; the dial gives a quick brass pop on arrival.
  const H0 = 356, M0 = 312, H1 = 360, M1 = 720;
  let began = -Infinity, lastT = 0;
  effects.push((t, on, reduced, open) => {
    if (t < lastT) began = -Infinity;
    lastT = t;
    let h = H0, m = M0, pop = 0, lit = 0;
    if (began !== -Infinity) {
      const d = t - began;
      if (reduced) { h = H1; m = M1; lit = 1; }
      else {
        const p = Math.min(1, Math.max(0, d / 1.55));
        const e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        h = H0 + (H1 - H0) * e; m = M0 + (M1 - M0) * e;
        const q = Math.min(1, Math.max(0, (d - 1.38) / .62));
        pop = Math.sin(q * Math.PI) * (1 - .28 * q);
        lit = Math.min(1, d / 1.5);
      }
    }
    hour.mesh.rotation.z = -h * Math.PI / 180;
    minute.mesh.rotation.z = -m * Math.PI / 180;
    group.scale.setScalar(1 + .075 * pop);
    const v = .9 + .2 * lit + .14 * pop;
    dial.mat.color.setRGB(v, v * .985, v * .94);
    cap.material.color.setRGB(.86 + .22 * lit + .2 * pop, .74 + .2 * lit + .16 * pop, .46 + .15 * lit + .12 * pop);
  });
  return { group, ring(time) { began = time; } };
}
