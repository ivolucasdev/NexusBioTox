const fs = require('fs');
const path = require('path');

const exts = new Set(['.ts', '.tsx', '.js', '.jsx', '.html', '.css', '.scss']);
const ignoreDirs = new Set(['node_modules', '.git', 'dist', 'build']);
const root = process.cwd();

const mappings = [
  // gray -> nexus
  { from: /\btext-gray-900\b/g, to: 'text-nexus-900' },
  { from: /\btext-gray-700\b/g, to: 'text-nexus-700' },
  { from: /\btext-gray-600\b/g, to: 'text-nexus-600' },
  { from: /\btext-gray-500\b/g, to: 'text-nexus-500' },
  { from: /\btext-gray-400\b/g, to: 'text-nexus-400' },
  { from: /\btext-gray-300\b/g, to: 'text-nexus-300' },

  { from: /\bborder-gray-300\b/g, to: 'border-nexus-300' },
  { from: /\bbg-gray-200\b/g, to: 'bg-nexus-200' },
  { from: /\bbg-gray-100\b/g, to: 'bg-nexus-100' },
  { from: /\bhover:bg-nexus-100\b/g, to: 'hover:bg-nexus-100' },

  // primary -> nexus (explicit mappings)
  { from: /\btext-primary-100\b/g, to: 'text-nexus-100' },
  { from: /\btext-primary-600\b/g, to: 'text-nexus-600' },
  { from: /\btext-primary-800\b/g, to: 'text-nexus-800' },
  { from: /\bhover:text-nexus-600\b/g, to: 'hover:text-nexus-600' },
  { from: /\bhover:text-nexus-800\b/g, to: 'hover:text-nexus-800' },
  { from: /\bbg-primary-100\b/g, to: 'bg-nexus-100' },
  { from: /\bbg-primary-200\b/g, to: 'bg-nexus-200' },
  { from: /\bborder-primary-\b/g, to: 'border-nexus-' },

  // secondary -> nexus
  { from: /\btext-secondary-900\b/g, to: 'text-nexus-900' },
  { from: /\btext-secondary-700\b/g, to: 'text-nexus-700' },
  { from: /\btext-secondary-600\b/g, to: 'text-nexus-600' },
  { from: /\bbg-secondary-100\b/g, to: 'bg-nexus-100' },
  { from: /\bhover:bg-nexus-200\b/g, to: 'hover:bg-nexus-200' },
  { from: /\btext-secondary-600\b/g, to: 'text-nexus-600' },

  // generic: border-primary-<num>, bg-primary-<num>, hover:bg-primary-<num>, hover:text-primary-<num>
  { from: /\bborder-primary-(\d{3})\b/g, to: 'border-nexus-$1' },
  { from: /\bbg-primary-(\d{3})\b/g, to: 'bg-nexus-$1' },
  { from: /\bhover:bg-primary-(\d{3})\b/g, to: 'hover:bg-nexus-$1' },
  { from: /\bhover:text-primary-(\d{3})\b/g, to: 'hover:text-nexus-$1' },
  { from: /\btext-primary-(\d{3})\b/g, to: 'text-nexus-$1' },

  // generic secondary patterns
  { from: /\bborder-secondary-(\d{3})\b/g, to: 'border-nexus-$1' },
  { from: /\bbg-secondary-(\d{3})\b/g, to: 'bg-nexus-$1' },
  { from: /\bhover:bg-secondary-(\d{3})\b/g, to: 'hover:bg-nexus-$1' },
  { from: /\bhover:text-secondary-(\d{3})\b/g, to: 'hover:text-nexus-$1' },
  { from: /\btext-secondary-(\d{3})\b/g, to: 'text-nexus-$1' }
];

let updatedFiles = 0;
let updatedLines = 0;

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (ignoreDirs.has(e.name)) continue;
      walk(full);
    } else {
      if (!exts.has(path.extname(e.name))) continue;
      let content = fs.readFileSync(full, 'utf8');
      let original = content;
      for (const m of mappings) {
        content = content.replace(m.from, m.to);
      }
      if (content !== original) {
        fs.writeFileSync(full, content, 'utf8');
        updatedFiles++;
        console.log('[migrated]', full);
      }
    }
  }
}

console.log('Starting migration of Tailwind color classes to nexus theme...');
walk(root);
console.log(`Migration finished. Files updated: ${updatedFiles}`);
if (updatedFiles === 0) process.exit(0);
process.exit(0);
