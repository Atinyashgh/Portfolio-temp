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

// 1. Write app.jsx
const bundlePath = path.join('dist', 'app.jsx');
const result = combinedCode.join('\n');
fs.writeFileSync(bundlePath, result, 'utf-8');

// 2. Copy src/index.css to dist/index.css
if (fs.existsSync('src/index.css')) {
  fs.copyFileSync('src/index.css', path.join('dist', 'index.css'));
}

// 3. Copy & adjust index.html for dist/
if (fs.existsSync('index.html')) {
  let html = fs.readFileSync('index.html', 'utf-8');
  html = html.replace('./src/index.css', './index.css');
  html = html.replace('./dist/app.jsx', './app.jsx');
  fs.writeFileSync(path.join('dist', 'index.html'), html, 'utf-8');
}

console.log(`Successfully generated production bundle in dist/ directory.`);
