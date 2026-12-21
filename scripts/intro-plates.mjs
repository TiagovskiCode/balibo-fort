// intro-plates.mjs — prepara os recortes da abertura a partir das fotografias reais do portão (correr só se as fotografias mudarem).
// Entrada: src/assets/img/official/trust/IMG_1646-full.jpg (paisagem) e IMG_1683-full.jpg (retrato). Saída: src/assets/img/intro/.
// O céu e o vão do portão ficam transparentes; a fotografia é escurecida para o fim do dia; a bandeira fotografada, caída no
// mastro, é retirada porque a bandeira da abertura é desenhada em movimento no mesmo mastro.
import sharp from 'sharp';
const SRC = 'src/assets/img/official/trust/', OUT = 'src/assets/img/intro/';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const step = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const inPoly = (x, y, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };

async function plate({ file, units, crop, width, name, wallTop, hole, solid, flag, pole, clone, tint, quality }) {
  const m = await sharp(SRC + file).metadata(); const k = m.width / units;
  const [cx, cy, cw, ch] = crop; const height = Math.round((width * ch) / cw); const u = cw / width; // unidades por pixel de saída
  let base = await sharp(SRC + file).extract({ left: Math.round(cx * k), top: Math.round(cy * k), width: Math.round(cw * k), height: Math.round(ch * k) }).resize(width, height, { fit: 'fill' }).removeAlpha().toBuffer();
  for (const c of clone ?? []) { // continua a muralha por cima do que não pertence ao forte (cabine de obra)
    const W = Math.round(c.to[2] / u), H = Math.round(c.to[3] / u);
    const soft = Buffer.from(`<svg width="${W}" height="${H}"><defs><linearGradient id="g"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".16" stop-color="#fff"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`);
    const piece = await sharp(base).extract({ left: Math.round((c.from[0] - cx) / u), top: Math.round((c.from[1] - cy) / u), width: Math.round(c.from[2] / u), height: Math.round(c.from[3] / u) }).flop().resize(W, H, { fit: 'fill' }).ensureAlpha().composite([{ input: soft, blend: 'dest-in' }]).png().toBuffer();
    base = await sharp(base).composite([{ input: piece, left: Math.round((c.to[0] - cx) / u), top: Math.round((c.to[1] - cy) / u) }]).toBuffer();
  }
  const d = await sharp(base).raw().toBuffer(); const o = Buffer.alloc(width * height * 4); const alpha = new Float32Array(width * height);
  for (let j = 0; j < height; j++) for (let i = 0; i < width; i++) {
    const x = cx + i * u, y = cy + j * u, p = (j * width + i) * 3; const r = d[p], g = d[p + 1], b = d[p + 2];
    // céu: o azul nunca fica abaixo do verde/vermelho (as folhas e a pedra ficam); quanto mais clara a nuvem, maior a tolerância
    const Y = 0.299 * r + 0.587 * g + 0.114 * b;
    let sky = step(-17, -5, b - Math.max(r, g) + (Y - 150) * 0.11) * step(96, 138, Y);
    if (y > wallTop(x) || solid.some((q) => inPoly(x, y, q))) sky = 0;
    if (inPoly(x, y, flag)) sky = 1;
    if (hole.some((q) => inPoly(x, y, q))) sky = 1;
    alpha[j * width + i] = 1 - sky;
    // luz do fim do dia: baixa saturação, sombras fechadas, topo da muralha ligeiramente quente
    let L = 0.299 * r + 0.587 * g + 0.114 * b; const pink = r > 120 && b > 90 && r - g > 45 && b - g > 20; // fita da inauguração
    let R = r, G = g, B = b; if (pink) { L *= 0.4; R = G = B = L; }
    const s = 0.42; R = L + (R - L) * s; G = L + (G - L) * s; B = L + (B - L) * s;
    const e = tint(x, y); const curve = (v) => 255 * Math.pow(v / 255, 1.32) * e;
    const q = (j * width + i) * 4; o[q] = clamp(curve(R) * 1.04 + 5, 0, 255); o[q + 1] = clamp(curve(G) * 0.95 + 5, 0, 255); o[q + 2] = clamp(curve(B) * 0.9 + 6, 0, 255);
  }
  // mastro redesenhado sobre o original
  const [px0, py0, px1, py1, w0, w1] = pole;
  for (let j = 0; j < height; j++) { const y = cy + j * u; if (y < py0 || y > py1) continue; const t = (y - py0) / (py1 - py0), c = px0 + (px1 - px0) * t, w = w0 + (w1 - w0) * t;
    for (let i = 0; i < width; i++) { const x = cx + i * u, a = clamp((w / 2 - Math.abs(x - c)) / u + 0.5); if (!a) continue; const q = (j * width + i); const sh = 0.55 + 0.45 * Math.sin(((x - c) / w + 0.5) * Math.PI); alpha[q] = Math.max(alpha[q], a); o[q * 4] = 96 * sh; o[q * 4 + 1] = 48 * sh; o[q * 4 + 2] = 42 * sh; } }
  for (let q = 0; q < alpha.length; q++) o[q * 4 + 3] = Math.round(alpha[q] * 255);
  // franjas: o que toca no céu escurece, como em contraluz
  for (let q = 0; q < alpha.length; q++) if (alpha[q] < 0.97) { const e = 0.45 + 0.4 * alpha[q]; o[q * 4] *= e; o[q * 4 + 1] *= e; o[q * 4 + 2] *= e; }
  const img = sharp(o, { raw: { width, height, channels: 4 } });
  const info = await img.clone().avif({ quality, alphaQuality: 62, effort: 5 }).toFile(`${OUT}${name}.avif`);
  await img.png().toFile(`.cache/${name}.png`);
  console.log(name, width, height, Math.round(info.size / 1024) + ' KB');
}
await Promise.all([
  plate({ file: 'IMG_1646-full.jpg', units: 1800, crop: [330, 250, 1210, 800], width: 1720, name: 'gate-wide', quality: 38,
    wallTop: (x) => (x < 640 ? 752 : x < 818 ? 772 : x < 1060 ? 705 : x < 1190 ? 752 : 742),
    hole: [[[848, 809], [1037, 809], [1040, 992], [846, 992]]],
    solid: [[[640, 716], [700, 716], [700, 770], [640, 770]], [[728, 732], [822, 742], [822, 790], [728, 780]], [[832, 673], [863, 673], [863, 710], [832, 710]], [[923, 673], [950, 673], [950, 710], [923, 710]], [[1014, 671], [1045, 671], [1045, 710], [1014, 710]], [[1062, 725], [1240, 700], [1240, 790], [1062, 790]]],
    flag: [[914, 366], [952, 366], [952, 468], [914, 468]], pole: [929.5, 340, 937, 676, 6, 9],
    clone: [{ from: [334, 790, 190, 225], to: [1165, 752, 374, 268] }],
    tint: (x, y) => (0.6 - 0.3 * step(1050, 1500, x) - 0.24 * step(700, 330, x)) * (1 - 0.35 * step(980, 1050, y)) }),
  plate({ file: 'IMG_1683-full.jpg', units: 1100, crop: [0, 0, 1100, 1650], width: 1100, name: 'gate-tall', quality: 38,
    wallTop: (x) => (x < 175 ? 830 - x * 0.02 : x < 670 ? 694 : 838 - (x - 670) * 0.24),
    hole: [[[240, 932], [599, 927], [606, 1240], [612, 1322], [240, 1296]]],
    solid: [[[0, 728], [22, 735], [22, 850], [0, 850]], [[45, 752], [113, 760], [113, 850], [45, 850]], [[122, 782], [177, 786], [177, 850], [122, 850]], [[208, 643], [268, 643], [268, 700], [208, 700]], [[393, 645], [449, 645], [449, 700], [393, 700]], [[575, 645], [636, 645], [636, 700], [575, 700]], [[668, 792], [712, 780], [722, 786], [722, 850], [668, 850]], [[737, 768], [785, 751], [799, 757], [800, 830], [742, 830]], [[823, 742], [872, 723], [887, 730], [890, 810], [828, 810]], [[911, 714], [972, 695], [985, 701], [986, 780], [918, 785]], [[1010, 745], [1034, 664], [1060, 649], [1100, 684], [1100, 790], [1010, 790]]],
    flag: [[380, 104], [430, 104], [430, 292], [380, 292]], pole: [403, 84, 417, 648, 9, 14],
    tint: (x, y) => 0.66 - 0.18 * step(1300, 1600, y) - 0.14 * step(700, 1100, x) }),
]);
// Céu da fotografia de entrada (o mesmo pôr do sol visto da muralha), sem a árvore, para as nuvens se poderem mover.
{ const m = await sharp(SRC + 'IMG_7159-full.jpg').metadata(); const k = m.width / 1800;
  const i = await sharp(SRC + 'IMG_7159-full.jpg').extract({ left: Math.round(812 * k), top: 0, width: Math.round(830 * k), height: Math.round(655 * k) }).linear(1.45, -92).modulate({ brightness: 0.92, saturation: 1.25 }).resize(1280, 1010, { fit: 'fill' }).avif({ quality: 66 }).toFile(OUT + 'sky.avif'); console.log('sky', Math.round(i.size / 1024) + ' KB'); }
