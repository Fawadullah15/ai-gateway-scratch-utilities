const fs = require('fs');
const path = require('path');

const replacements = [
  // Primary 3D Color Mapping
  ['#00c8ff', '#14B8A6'],
  ['#00e5ff', '#14B8A6'],
  ['#00f0ff', '#14B8A6'],
  ['#7c3aed', '#2563EB'],
  ['#7C3AED', '#2563EB'],
  ['#4f46e5', '#0F766E'],
  ['#4F46E5', '#0F766E'],
  ['#3730A3', '#0F766E'],
  ['#8888ff', '#67E8F9'],
  ['#8888FF', '#67E8F9'],
  ['#a5b4fc', '#67E8F9'],
  ['#C084FC', '#67E8F9'],

  // Background/Surface Colors
  ['#020817', '#020708'],
  ['#030508', '#020708'],
  ['#010203', '#020708'],
  ['#010308', '#020708'],
  ['#020304', '#020708'],
  ['#02050a', '#020708'],
  ['#020305', '#020708'],
  ['#010204', '#020708'],
  ['#020202', '#020708'],
  ['#05070a', '#050C0E'],
  ['#050505', '#050C0E'],
  ['#0a0a0f', '#071214'],
  ['#11111a', '#0A181B'],
  ['#0d1e35', '#071214'],
  ['#06152B', '#050C0E'],
  ['#040f24', '#050C0E'],
  ['#040d21', '#050C0E'],
  ['#0A2347', '#0A181B'],
  ['#001122', '#050C0E'],
  ['#1e1e2f', '#0A181B'],
  ['#2d2d44', '#1A3533'],
  ['#333344', '#1A3533'],
  ['#4a6080', '#3A5553'],
  ['#445566', '#3A5553'],
  ['#1a2535', '#0D2023'],
  ['#c0d0e0', '#A7C7C5'],
  ['#8a9bb0', '#6F8F8D'],

  // Text/Light Colors
  ['#F8FAFC', '#F0FDFA'],
  ['#F8FAFF', '#F0FDFA'],
  ['#888888', '#6F8F8D'],
  ['#111111', '#0A181B'],

  // GLOBE/EARTH SPECIFIC
  ['#48D7FF', '#67E8F9'],
  ['#22D3EE', '#14B8A6'],
  ['#3B82F6', '#2563EB'],
  ['#24A8FF', '#67E8F9'],
  ['#1677FF', '#14B8A6'],

  // WebGLFallback.tsx specific
  ['rgba(2, 8, 23, 0.95)', 'rgba(2, 7, 8, 0.95)'],
  ['rgba(0, 200, 255, 0.08)', 'rgba(20, 184, 166, 0.08)'],
  ['rgba(148, 163, 184, 0.8)', 'rgba(167, 199, 197, 0.8)'],
  ['0 0 30px #00c8ff, 0 0 60px #7c3aed', '0 0 30px #14B8A6, 0 0 60px #2563EB']
];

function processDirectory(dir, modifiedFiles) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath, modifiedFiles);
    } else if (fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let newContent = content;
      
      for (const [search, replace] of replacements) {
        // Use global replacement.
        // We use split/join for exact substring replacement to avoid regex special character issues,
        // although in this case they are mostly colors.
        newContent = newContent.split(search).join(replace);
      }
      
      if (content !== newContent) {
        fs.writeFileSync(fullPath, newContent, 'utf8');
        modifiedFiles.push(fullPath);
      }
    }
  }
}

const targetDir = "c:\\Users\\Pc\\.gemini\\antigravity\\scratch\\Quantum AI website\\components\\3d";
const modifiedFiles = [];
processDirectory(targetDir, modifiedFiles);
console.log(modifiedFiles.join('\n'));
