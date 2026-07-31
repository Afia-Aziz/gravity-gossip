import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'dist', 'index.html');
const outDir = path.join(root, 'submission');
const dest = path.join(outDir, 'GravityGossip-AppLovin.html');

if (!fs.existsSync(src)) {
  console.error('Missing dist/index.html — run vite build first.');
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
fs.copyFileSync(src, dest);
const kb = (fs.statSync(dest).size / 1024).toFixed(1);
console.log(`Copied submission HTML (${kb} KB) → submission/GravityGossip-AppLovin.html`);
