import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const coversDir = path.resolve(__dirname, '../public/covers');

const files = fs.readdirSync(coversDir).filter(f => f.endsWith('.svg'));

console.log(`Checking ${files.length} SVG files...`);

for (const file of files) {
  const content = fs.readFileSync(path.join(coversDir, file), 'utf8');
  const textWithoutComments = content.replace(/<!--[\s\S]*?-->/g, '');
  const unescapedAmp = textWithoutComments.match(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g);
  if (unescapedAmp) {
    console.error(`[FAIL] ${file} has unescaped ampersands!`, unescapedAmp);
  } else {
    console.log(`[PASS] ${file}`);
  }
}
