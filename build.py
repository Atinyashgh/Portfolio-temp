import os
import re

files_order = [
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
]

combined_code = []
combined_code.append("// Auto-generated single bundle for browser execution without bundler")
combined_code.append("const { useState, useEffect, useRef, useMemo, useCallback, createContext, useContext } = React;\n")

for filepath in files_order:
    if os.path.exists(filepath):
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
            
        # Strip import statements
        content = re.sub(r'import\s+[\s\S]*?from\s+[\'"].*?[\'"];?', '', content)
        # Convert export default function Name to function Name
        content = re.sub(r'export\s+default\s+function\s+', 'function ', content)
        # Convert export const name to const name
        content = re.sub(r'export\s+const\s+', 'const ', content)
        # Convert export function name to function name
        content = re.sub(r'export\s+function\s+', 'function ', content)
        
        combined_code.append(f"\n// --- {filepath} ---\n")
        combined_code.append(content)

os.makedirs('dist', exist_ok=True)
bundle_path = os.path.join('dist', 'app.jsx')
with open(bundle_path, 'w', encoding='utf-8') as f:
    f.write("\n".join(combined_code))

print(f"Successfully generated bundle at {bundle_path} ({len('\n'.join(combined_code))} bytes)")
