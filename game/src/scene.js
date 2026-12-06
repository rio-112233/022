// scene.js — paints the whole dusk scene on one canvas, with code only.
// No image files: sky, sea, cliff, lighthouse, cottage, pier and both
// characters are drawn from shapes, gradients and paths.

const W = 1280;
const H = 720;

function sky(ctx, lit) {
  const g = ctx.createLinearGradient(0, 0, 0, H * 0.62);
  if (lit) {
    g.addColorStop(0, '#1c1440'); g.addColorStop(0.55, '#5a2d63'); g.addColorStop(1, '#c96a3a');
  } else {
    g.addColorStop(0, '#241a4e'); g.addColorStop(0.55, '#6b3a68'); g.addColorStop(1, '#e07b39');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H * 0.62);
}

function stars(ctx) {
  ctx.fillStyle = 'rgba(255, 244, 200, .9)';
  const pts = [[90, 70], [210, 40], [330, 90], [470, 45], [620, 80], [760, 38], [900, 70], [1050, 45], [1180, 90], [150, 150], [540, 130], [830, 140], [1120, 160], [260, 190], [700, 180]];
  for (const [x, y] of pts) {
    ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
  }
}

function sun(ctx) {
  const g = ctx.createRadialGradient(1010, 330, 8, 1010, 330, 130);
  g.addColorStop(0, 'rgba(255, 226, 140, .95)');
  g.addColorStop(0.35, 'rgba(255, 170, 80, .55)');
  g.addColorStop(1, 'rgba(255, 150, 60, 0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(1010, 330, 130, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffe6a0';
  ctx.beginPath(); ctx.arc(1010, 330, 42, 0, Math.PI * 2); ctx.fill();
}

function sea(ctx) {
  const g = ctx.createLinearGradient(0, H * 0.58, 0, H);
  g.addColorStop(0, '#c96a3a'); g.addColorStop(0.25, '#7a4a63'); g.addColorStop(1, '#241a4e');
  ctx.fillStyle = g;
  ctx.fillRect(0, H * 0.58, W, H * 0.42);
  // Painted wave strokes catching the sunset.
  ctx.strokeStyle = 'rgba(255, 200, 120, .55)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 9; i++) {
    const y = 440 + i * 26;
    ctx.beginPath();
    ctx.moveTo(60 + i * 40, y);
    ctx.bezierCurveTo(300 + i * 30, y - 8, 700 - i * 20, y + 8, 1220 - i * 30, y - 4);
    ctx.stroke();
  }
  // The ferry, far out, waiting for the light.
  ctx.fillStyle = '#1c1233';
  ctx.fillRect(1050, 452, 120, 26);
  ctx.fillRect(1085, 430, 50, 24);
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath(); ctx.arc(1072, 462, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1148, 462, 4, 0, Math.PI * 2); ctx.fill();
}

function cliff(ctx) {
  ctx.fillStyle = '#3a2b52';
  ctx.beginPath();
  ctx.moveTo(0, 720); ctx.lineTo(0, 470); ctx.lineTo(180, 430); ctx.lineTo(330, 450);
  ctx.lineTo(430, 420); ctx.lineTo(560, 470); ctx.lineTo(640, 520); ctx.lineTo(640, 720);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255, 190, 110, .18)';
  ctx.beginPath();
  ctx.moveTo(0, 720); ctx.lineTo(0, 520); ctx.lineTo(180, 480); ctx.lineTo(330, 500);
  ctx.lineTo(430, 470); ctx.lineTo(560, 510); ctx.lineTo(640, 560); ctx.lineTo(640, 720);
  ctx.closePath(); ctx.fill();
  // Grass tufts on the cliff top.
  ctx.strokeStyle = '#5d7a4a'; ctx.lineWidth = 3;
  for (const [x, y] of [[60, 465], [150, 445], [260, 455], [380, 435], [480, 460], [580, 495]]) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 6, y - 16); ctx.moveTo(x, y); ctx.lineTo(x, y - 18); ctx.moveTo(x, y); ctx.lineTo(x + 6, y - 15); ctx.stroke();
  }
}

function lighthouse(ctx, lit) {
  // Tower: striped, with a clear focal point — the lamp room on top.
  ctx.fillStyle = '#f3e6c8';
  ctx.beginPath();
  ctx.moveTo(470, 470); ctx.lineTo(490, 170); ctx.lineTo(560, 170); ctx.lineTo(580, 470);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath(); ctx.moveTo(478, 380); ctx.lineTo(572, 380); ctx.lineTo(576, 470); ctx.lineTo(474, 470); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(486, 250); ctx.lineTo(564, 250); ctx.lineTo(568, 320); ctx.lineTo(482, 320); ctx.closePath(); ctx.fill();
  // Gallery and lamp room.
  ctx.fillStyle = '#2c2140';
  ctx.fillRect(478, 150, 94, 22);
  ctx.fillStyle = lit ? '#ffe9a8' : '#3a2f55';
  ctx.fillRect(492, 108, 66, 44);
  ctx.strokeStyle = '#1c1233'; ctx.lineWidth = 4;
  ctx.strokeRect(492, 108, 66, 44);
  ctx.beginPath(); ctx.moveTo(492, 108); ctx.lineTo(492, 152); ctx.moveTo(525, 108); ctx.lineTo(525, 152); ctx.moveTo(558, 108); ctx.lineTo(558, 152); ctx.stroke();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath(); ctx.moveTo(484, 108); ctx.lineTo(525, 78); ctx.lineTo(566, 108); ctx.closePath(); ctx.fill();
  // Door at the base.
  ctx.fillStyle = '#4a2c1a';
  ctx.beginPath(); ctx.moveTo(512, 470); ctx.lineTo(512, 420); ctx.quadraticCurveTo(525, 404, 538, 420); ctx.lineTo(538, 470); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd76a';
  ctx.beginPath(); ctx.arc(533, 448, 3, 0, Math.PI * 2); ctx.fill();
  // Small round window.
  ctx.fillStyle = '#2c2140';
  ctx.beginPath(); ctx.arc(525, 350, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = lit ? '#ffe9a8' : '#8a7ab0';
  ctx.beginPath(); ctx.arc(525, 350, 6, 0, Math.PI * 2); ctx.fill();

  if (lit) {
    // The beam: two cones of gold sweeping the sea, and a glow on the lamp.
    const beam = ctx.createLinearGradient(525, 130, 1280, 200);
    beam.addColorStop(0, 'rgba(255, 230, 150, .85)');
    beam.addColorStop(1, 'rgba(255, 230, 150, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath(); ctx.moveTo(525, 118); ctx.lineTo(1280, 60); ctx.lineTo(1280, 260); ctx.lineTo(525, 148); ctx.closePath(); ctx.fill();
    const glow = ctx.createRadialGradient(525, 130, 4, 525, 130, 120);
    glow.addColorStop(0, 'rgba(255, 240, 170, .9)');
    glow.addColorStop(1, 'rgba(255, 240, 170, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(525, 130, 120, 0, Math.PI * 2); ctx.fill();
  }
}

function cottage(ctx) {
  // Mira's cottage, right of the lighthouse, warm window glowing.
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(700, 520, 170, 110);
  ctx.fillStyle = '#8a2f24';
  ctx.beginPath(); ctx.moveTo(685, 522); ctx.lineTo(785, 440); ctx.lineTo(885, 522); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd76a';
  ctx.fillRect(730, 555, 34, 40);
  ctx.fillRect(806, 555, 34, 40);
  ctx.strokeStyle = '#4a2c1a'; ctx.lineWidth = 3;
  ctx.strokeRect(730, 555, 34, 40); ctx.strokeRect(806, 555, 34, 40);
  ctx.fillStyle = '#4a2c1a';
  ctx.fillRect(772, 570, 26, 60);
  // Chimney with a curl of smoke.
  ctx.fillStyle = '#5a3a28'; ctx.fillRect(838, 452, 22, 60);
  ctx.strokeStyle = 'rgba(240, 230, 220, .6)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(850, 448); ctx.quadraticCurveTo(830, 420, 852, 395); ctx.quadraticCurveTo(870, 375, 852, 355); ctx.stroke();
}

function pier(ctx) {
  ctx.fillStyle = '#5a3a28';
  for (let i = 0; i < 6; i++) ctx.fillRect(120 + i * 34, 560, 26, 120);
  ctx.fillStyle = '#7a5236';
  ctx.fillRect(90, 545, 260, 18);
  ctx.fillRect(90, 600, 260, 14);
  // Rope coil and a bucket on the pier.
  ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(330, 552, 12, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(330, 552, 6, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#3a5a7a'; ctx.fillRect(120, 528, 26, 22);
}

function drawFisherman(ctx) {
  // Bapak Tua: seated on the pier edge, white beard, wide hat — reads by silhouette.
  const x = 262; const y = 560;
  ctx.fillStyle = '#2c2140';
  ctx.beginPath(); ctx.arc(x, y - 78, 20, 0, Math.PI * 2); ctx.fill(); // head
  ctx.fillStyle = '#e8c9a0';
  ctx.beginPath(); ctx.arc(x, y - 76, 15, 0, Math.PI * 2); ctx.fill(); // face
  ctx.fillStyle = '#f5f0e6';
  ctx.beginPath(); ctx.moveTo(x - 15, y - 66); ctx.quadraticCurveTo(x, y - 34, x + 15, y - 66); ctx.lineTo(x + 11, y - 46); ctx.lineTo(x - 11, y - 46); ctx.closePath(); ctx.fill(); // beard
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath(); ctx.ellipse(x, y - 88, 26, 8, 0, 0, Math.PI * 2); ctx.fill(); // hat brim
  ctx.beginPath(); ctx.arc(x, y - 90, 13, Math.PI, 0); ctx.fill(); // hat crown
  ctx.fillStyle = '#a85a2e';
  ctx.beginPath(); ctx.moveTo(x - 22, y - 52); ctx.quadraticCurveTo(x - 26, y - 10, x - 18, y); ctx.lineTo(x + 18, y); ctx.quadraticCurveTo(x + 26, y - 10, x + 22, y - 52); ctx.closePath(); ctx.fill(); // rust robe
  ctx.strokeStyle = '#8a6b4a'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 24, y - 40); ctx.lineTo(x + 60, y + 6); ctx.stroke(); // fishing rod
  ctx.strokeStyle = 'rgba(240, 240, 240, .7)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x + 60, y + 6); ctx.lineTo(x + 62, y + 46); ctx.stroke(); // line
}

function drawMira(ctx) {
  // Mira, the young keeper: red scarf, teal coat, dark hair in a bun — reads by silhouette.
  // She stands clear of the centre, so the talk box never hides her.
  const x = 990; const y = 640;
  ctx.fillStyle = '#1c1233';
  ctx.beginPath(); ctx.arc(x, y - 128, 17, 0, Math.PI * 2); ctx.fill(); // hair
  ctx.beginPath(); ctx.arc(x, y - 146, 8, 0, Math.PI * 2); ctx.fill(); // bun
  ctx.fillStyle = '#f0c9a0';
  ctx.beginPath(); ctx.arc(x, y - 124, 14, 0, Math.PI * 2); ctx.fill(); // face
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(x - 16, y - 112, 32, 10); // scarf
  ctx.beginPath(); ctx.moveTo(x + 14, y - 108); ctx.lineTo(x + 30, y - 84); ctx.lineTo(x + 22, y - 80); ctx.lineTo(x + 10, y - 100); ctx.closePath(); ctx.fill(); // scarf tail
  ctx.fillStyle = '#2e7f7a';
  ctx.beginPath(); ctx.moveTo(x - 20, y - 102); ctx.lineTo(x + 20, y - 102); ctx.lineTo(x + 26, y - 30); ctx.lineTo(x - 26, y - 30); ctx.closePath(); ctx.fill(); // coat
  ctx.fillStyle = '#f5e9c8';
  ctx.fillRect(x - 4, y - 102, 8, 74); // coat opening
  ctx.strokeStyle = '#2e7f7a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 18, y - 96); ctx.lineTo(x - 34, y - 62); ctx.stroke(); // arm
  ctx.beginPath(); ctx.moveTo(x + 18, y - 96); ctx.lineTo(x + 34, y - 64); ctx.stroke(); // arm
  ctx.fillStyle = '#3a2b52';
  ctx.fillRect(x - 22, y - 30, 18, 30); // legs
  ctx.fillRect(x + 4, y - 30, 18, 30);
  // A small lantern swinging from her hand, unlit until the end.
  ctx.strokeStyle = '#ffd76a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 34, y - 64); ctx.lineTo(x + 40, y - 52); ctx.stroke();
  ctx.fillStyle = '#8a6b2f';
  ctx.fillRect(x + 33, y - 52, 14, 18);
}

function drawProps(ctx, state) {
  // Brass oil can by the cottage step (gone once taken).
  if (!state.has('oil')) {
    ctx.fillStyle = '#c9a24d';
    ctx.beginPath(); ctx.ellipse(748, 560, 22, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(748, 528, 10, 18);
    ctx.beginPath(); ctx.moveTo(758, 530); ctx.quadraticCurveTo(776, 534, 772, 552); ctx.lineTo(766, 552); ctx.quadraticCurveTo(768, 540, 758, 538); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8a6b2f';
    ctx.fillRect(742, 522, 22, 6);
  }
  // Flint stone by the cottage wall (gone once taken).
  if (!state.has('flint')) {
    ctx.fillStyle = '#7a7a85';
    ctx.beginPath(); ctx.moveTo(878, 605); ctx.lineTo(898, 587); ctx.lineTo(918, 603); ctx.lineTo(910, 617); ctx.lineTo(886, 617); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#9a9aa5';
    ctx.beginPath(); ctx.moveTo(886, 601); ctx.lineTo(898, 591); ctx.lineTo(906, 601); ctx.closePath(); ctx.fill();
  }
  // Old locked chest.
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(1050, 540, 90, 60);
  ctx.beginPath(); ctx.ellipse(1095, 540, 45, 18, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#c9a24d';
  ctx.fillRect(1090, 552, 10, 48);
  ctx.beginPath(); ctx.arc(1095, 566, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2b1a';
  ctx.beginPath(); ctx.arc(1095, 566, 3.5, 0, Math.PI * 2); ctx.fill();
}

function ground(ctx) {
  // Foreground grass the characters stand on.
  ctx.fillStyle = '#2e4a2e';
  ctx.beginPath();
  ctx.moveTo(0, 720); ctx.lineTo(0, 640); ctx.quadraticCurveTo(320, 600, 640, 640);
  ctx.quadraticCurveTo(960, 680, 1280, 630); ctx.lineTo(1280, 720); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a7a3a'; ctx.lineWidth = 2.5;
  for (let x = 40; x < 1280; x += 90) {
    const y = 668 + (x % 180 === 0 ? 18 : 6);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 5, y - 14); ctx.moveTo(x, y); ctx.lineTo(x, y - 16); ctx.moveTo(x, y); ctx.lineTo(x + 5, y - 13); ctx.stroke();
  }
}

/** Paint the whole scene. `state` carries the inventory set and whether the lamp is lit. */
export function paintScene(canvas, state) {
  const ctx = canvas.getContext('2d');
  const lit = state.lit;
  sky(ctx, lit);
  stars(ctx);
  sun(ctx);
  sea(ctx);
  cliff(ctx);
  lighthouse(ctx, lit);
  cottage(ctx);
  pier(ctx);
  drawProps(ctx, state);
  ground(ctx);
  drawFisherman(ctx);
  drawMira(ctx);
}
