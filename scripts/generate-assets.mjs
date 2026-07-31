import fs from 'fs';
import zlib from 'zlib';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function crc32(buf) {
  let c = 0xffffffff;
  const table = [];
  for (let n = 0; n < 256; n += 1) {
    let c2 = n;
    for (let k = 0; k < 8; k += 1) {
      c2 = c2 & 1 ? 0xedb88320 ^ (c2 >>> 1) : c2 >>> 1;
    }
    table[n] = c2;
  }
  for (let i = 0; i < buf.length; i += 1) {
    c = table[(c ^ buf[i]) & 255] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const typeData = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(typeData));
  return Buffer.concat([len, typeData, crc]);
}

function png(width, height, rgba) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * (width * 4 + 1)] = 0;
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4;
      const o = y * (width * 4 + 1) + 1 + x * 4;
      raw[o] = rgba[i];
      raw[o + 1] = rgba[i + 1];
      raw[o + 2] = rgba[i + 2];
      raw[o + 3] = rgba[i + 3];
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function createCanvas(width, height) {
  return {
    width,
    height,
    data: Buffer.alloc(width * height * 4),
  };
}

function setPixel(canvas, x, y, r, g, b, a = 255) {
  if (x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) return;
  const i = (y * canvas.width + x) * 4;
  canvas.data[i] = r;
  canvas.data[i + 1] = g;
  canvas.data[i + 2] = b;
  canvas.data[i + 3] = a;
}

function fillRect(canvas, x0, y0, w, h, r, g, b, a = 255) {
  for (let y = y0; y < y0 + h; y += 1) {
    for (let x = x0; x < x0 + w; x += 1) {
      setPixel(canvas, x, y, r, g, b, a);
    }
  }
}

function fillCircle(canvas, cx, cy, rad, r, g, b, a = 255) {
  for (let y = Math.floor(cy - rad); y <= Math.ceil(cy + rad); y += 1) {
    for (let x = Math.floor(cx - rad); x <= Math.ceil(cx + rad); x += 1) {
      if ((x - cx) ** 2 + (y - cy) ** 2 <= rad ** 2) {
        setPixel(canvas, x, y, r, g, b, a);
      }
    }
  }
}

function fillRounded(canvas, x0, y0, w, h, radius, r, g, b, a = 255) {
  for (let y = y0; y < y0 + h; y += 1) {
    for (let x = x0; x < x0 + w; x += 1) {
      const dx = Math.max(radius - (x - x0), 0, x - (x0 + w - 1 - radius));
      const dy = Math.max(radius - (y - y0), 0, y - (y0 + h - 1 - radius));
      const inside =
        dx * dx + dy * dy <= radius * radius ||
        (x >= x0 + radius && x < x0 + w - radius) ||
        (y >= y0 + radius && y < y0 + h - radius);
      if (inside) setPixel(canvas, x, y, r, g, b, a);
    }
  }
}

function toPng(canvas) {
  return png(canvas.width, canvas.height, canvas.data);
}

function whitePixel() {
  const c = createCanvas(2, 2);
  fillRect(c, 0, 0, 2, 2, 255, 255, 255);
  return toPng(c);
}

function makePanel() {
  const c = createCanvas(64, 64);
  fillRounded(c, 2, 2, 60, 60, 10, 255, 248, 239);
  return toPng(c);
}

function makeBtn() {
  const c = createCanvas(220, 64);
  fillRounded(c, 0, 0, 220, 64, 16, 232, 90, 79);
  return toPng(c);
}

function makeTable() {
  const c = createCanvas(140, 80);
  fillRounded(c, 8, 20, 124, 52, 10, 92, 58, 42);
  fillRounded(c, 4, 8, 132, 22, 8, 140, 90, 60);
  return toPng(c);
}

function makeSecretCard() {
  const c = createCanvas(64, 48);
  fillRounded(c, 0, 0, 64, 48, 8, 42, 28, 20);
  fillRounded(c, 3, 3, 58, 42, 6, 255, 248, 236);
  return toPng(c);
}

function makeCup() {
  const c = createCanvas(24, 30);
  fillRounded(c, 4, 6, 16, 20, 4, 220, 120, 100);
  fillRect(c, 8, 2, 8, 5, 220, 120, 100);
  return toPng(c);
}

function makePhone() {
  const c = createCanvas(22, 34);
  fillRounded(c, 2, 1, 18, 32, 4, 40, 44, 52);
  fillRect(c, 5, 5, 12, 18, 120, 180, 220);
  return toPng(c);
}

function makeSkin(r, g, b, key) {
  const c = createCanvas(64, 64);
  fillCircle(c, 32, 34, 24, r, g, b);
  fillCircle(c, 24, 32, 3, 35, 28, 24);
  fillCircle(c, 40, 32, 3, 35, 28, 24);
  fillRect(c, 26, 42, 12, 2, 120, 70, 70);
  return [key, toPng(c)];
}

function makeIconHeart() {
  const c = createCanvas(36, 36);
  fillCircle(c, 12, 14, 9, 30, 20, 20);
  fillCircle(c, 24, 14, 9, 30, 20, 20);
  for (let y = 14; y < 32; y += 1) {
    const t = (y - 14) / 18;
    const half = Math.floor(14 * (1 - t));
    fillRect(c, 18 - half, y, half * 2, 1, 30, 20, 20);
  }
  fillCircle(c, 12, 14, 7, 220, 45, 75);
  fillCircle(c, 24, 14, 7, 220, 45, 75);
  for (let y = 14; y < 30; y += 1) {
    const t = (y - 14) / 16;
    const half = Math.floor(12 * (1 - t));
    fillRect(c, 18 - half, y, half * 2, 1, 220, 45, 75);
  }
  return toPng(c);
}

function makeIconRaise() {
  const c = createCanvas(36, 36);
  fillCircle(c, 18, 18, 15, 30, 20, 20);
  fillCircle(c, 18, 18, 13, 34, 150, 70);
  fillRect(c, 16, 9, 4, 18, 255, 255, 255);
  fillRect(c, 11, 9, 14, 4, 255, 255, 255);
  fillRect(c, 11, 23, 14, 4, 255, 255, 255);
  return toPng(c);
}

function makeIconStar() {
  const c = createCanvas(36, 36);
  const cx = 18;
  const cy = 18;
  for (let i = 0; i < 5; i += 1) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    fillCircle(
      c,
      Math.round(cx + Math.cos(a) * 12),
      Math.round(cy + Math.sin(a) * 12),
      5,
      30,
      20,
      20,
    );
  }
  fillCircle(c, cx, cy, 9, 30, 20, 20);
  for (let i = 0; i < 5; i += 1) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    fillCircle(
      c,
      Math.round(cx + Math.cos(a) * 12),
      Math.round(cy + Math.sin(a) * 12),
      3,
      230,
      150,
      20,
    );
  }
  fillCircle(c, cx, cy, 7, 245, 180, 30);
  fillCircle(c, cx, cy, 3, 255, 240, 160);
  return toPng(c);
}

function makeIconTrip() {
  const c = createCanvas(36, 36);
  fillRect(c, 5, 15, 24, 8, 20, 30, 50);
  fillRect(c, 20, 8, 11, 6, 20, 30, 50);
  fillRect(c, 7, 20, 8, 10, 20, 30, 50);
  fillRect(c, 22, 10, 6, 12, 20, 30, 50);
  fillRect(c, 7, 16, 22, 5, 30, 110, 210);
  fillRect(c, 21, 9, 9, 4, 30, 110, 210);
  fillRect(c, 8, 20, 6, 8, 30, 110, 210);
  fillRect(c, 23, 11, 4, 10, 30, 110, 210);
  fillRect(c, 12, 17, 3, 3, 255, 255, 255);
  fillRect(c, 17, 17, 3, 3, 255, 255, 255);
  return toPng(c);
}
const assets = {
  pixel: whitePixel(),
  panel: makePanel(),
  btn: makeBtn(),
  table: makeTable(),
  secret: makeSecretCard(),
  cup: makeCup(),
  phone: makePhone(),
  skinFair: makeSkin(240, 200, 170, 'skinFair')[1],
  skinWarm: makeSkin(210, 160, 120, 'skinWarm')[1],
  skinDeep: makeSkin(120, 78, 52, 'skinDeep')[1],
  skinOlive: makeSkin(180, 140, 100, 'skinOlive')[1],
  iconCrush: makeIconHeart(),
  iconRaise: makeIconRaise(),
  iconRecipe: makeIconStar(),
  iconTrip: makeIconTrip(),
};

const lines = ['export const BASE64_ASSETS = {'];
for (const [key, value] of Object.entries(assets)) {
  lines.push(`  ${key}: 'data:image/png;base64,${value.toString('base64')}',`);
}
lines.push('};');
lines.push('');

const outPath = path.join(__dirname, '..', 'src', 'assets', 'base64Assets.js');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, lines.join('\n'));
console.log(`Wrote ${Object.keys(assets).length} assets`);
