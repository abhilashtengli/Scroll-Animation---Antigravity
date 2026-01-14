import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outDir = path.join(__dirname, '../public/frames');

if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

console.log(`Generating 255 frames in ${outDir}...`);

for (let i = 0; i < 255; i++) {
  const fileName = `frame_${String(i).padStart(3, '0')}.svg`;
  const content = `<svg width="1920" height="1080" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="#050505" />
  <rect width="100%" height="100%" fill="none" stroke="#222" stroke-width="20" />
  <circle cx="960" cy="540" r="${50 + i * 2}" fill="none" stroke="#333" stroke-width="5" />
  <text x="50%" y="50%" font-family="monospace" font-weight="bold" font-size="120" fill="#333" text-anchor="middle" dy=".3em">
    FRAME ${i}
  </text>
</svg>`;
  fs.writeFileSync(path.join(outDir, fileName), content);
}

console.log('Done.');
