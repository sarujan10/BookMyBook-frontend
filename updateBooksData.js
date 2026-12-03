import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const booksDataPath = path.resolve(__dirname, '../src/data/booksData.js');

let content = fs.readFileSync(booksDataPath, 'utf8');

const idToCover = {
  'bmb-nov-01': '/covers/the-midnight-library.svg',
  'bmb-nov-02': '/covers/atomic-habits.svg',
  'bmb-nov-03': '/covers/psychology-of-money.svg',
  'bmb-nov-04': '/covers/the-silent-patient.svg',
  'bmb-nov-05': '/covers/project-hail-mary.svg',
  'bmb-nov-06': '/covers/attack-on-titan-vol1.svg',
  'bmb-nov-07': '/covers/the-blue-umbrella.svg',
  'bmb-nov-08': '/covers/amar-chitra-katha-mahabharata.svg',
  'bmb-nov-09': '/covers/wings-of-fire.svg',
  'bmb-nov-10': '/covers/sapiens.svg',
  'bmb-nov-11': '/covers/panchatantra.svg',
  'bmb-nov-12': '/covers/gitanjali.svg',
  'bmb-nov-13': '/covers/ikigai.svg',
  'bmb-nov-14': '/covers/verity.svg',
  'bmb-nov-15': '/covers/nineteen-eighty-four.svg',
  'bmb-01': '/covers/database-system-concepts.svg',
  'bmb-02': '/covers/operating-systems-notes.svg',
  'bmb-03': '/covers/higher-engineering-mathematics.svg',
  'bmb-04': '/covers/dsa-cpp-lab-manual.svg',
  'bmb-05': '/covers/university-pyq-papers.svg',
  'bmb-06': '/covers/signals-and-systems.svg',
  'bmb-07': '/covers/gate-cse-solved.svg',
  'bmb-08': '/covers/digital-logic-morris-mano.svg',
  'bmb-13': '/covers/clrs-algorithms.svg',
  'bmb-17': '/covers/compiler-design-notes.svg',
};

for (const [id, coverUrl] of Object.entries(idToCover)) {
  // Find the block starting with id: '{id}'
  const idRegex = new RegExp(`(id:\\s*['"]${id}['"][\\s\\S]*?coverImage:\\s*['"])([^'"]+)(['"])`);
  if (idRegex.test(content)) {
    content = content.replace(idRegex, `$1${coverUrl}$3`);
    console.log(`Updated cover for ${id} -> ${coverUrl}`);
  } else {
    console.warn(`Could not find id: ${id}`);
  }
}

fs.writeFileSync(booksDataPath, content, 'utf8');
console.log('booksData.js successfully updated with unique cover images!');
