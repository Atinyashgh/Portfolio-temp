import fs from 'fs';
import path from 'path';

const filesOrder = [
  'src/components/Icons.jsx',
  'src/data/skills.js',
  'src/data/projects.js',
  'src/components/Navbar.jsx',
  'src/components/CodeWindow.jsx',
  'src/components/Hero.jsx',
  'src/components/About.jsx',
  'src/components/Skills.jsx',
  'src/components/ProjectCard.jsx',
  'src/components/Projects.jsx',
  'src/components/Contact.jsx',
  'src/components/Footer.jsx',
  'src/App.jsx',
  'src/main.jsx'
];

const combinedCode = [
  "// Auto-generated single bundle for browser execution without bundler",
  "const { useState, useEffect, useRef, useMemo, useCallback, createContext, useContext } = React;\n"
];

for (const filepath of filesOrder) {
  if (fs.existsSync(filepath)) {
    let content = fs.readFileSync(filepath, 'utf-8');
    
    // Strip import statements
    content = content.replace(/import\s+[\s\S]*?from\s+['"].*?['"];?/g, '');
    // Convert export default function Name to function Name
    content = content.replace(/export\s+default\s+function\s+/g, 'function ');
    // Convert export const name to const name
    content = content.replace(/export\s+const\s+/g, 'const ');
    // Convert export function name to function name
    content = content.replace(/export\s+function\s+/g, 'function ');

    combinedCode.push(`\n// --- ${filepath} ---\n`);
    combinedCode.push(content);
  }
}

if (!fs.existsSync('dist')) {
  fs.mkdirSync('dist', { recursive: true });
}

const bundlePath = path.join('dist', 'app.jsx');
const result = combinedCode.join('\n');
fs.writeFileSync(bundlePath, result, 'utf-8');
console.log(`Successfully generated bundle at ${bundlePath} (${Buffer.byteLength(result, 'utf-8')} bytes)`);
