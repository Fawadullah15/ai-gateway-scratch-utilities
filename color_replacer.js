const fs = require('fs');
const path = require('path');

const dirs = [
  'c:\\Users\\Pc\\.gemini\\antigravity\\scratch\\Quantum AI website\\components\\layout',
  'c:\\Users\\Pc\\.gemini\\antigravity\\scratch\\Quantum AI website\\components\\ui'
];

const replacements = [
  [/#[fF]8[fF][aA][fF][cC]/g, '#F0FDFA'],
  [/#[fF]8[fF][aA][fF][fF]/g, '#F0FDFA'],
  [/#94[aA]3[bB]8/g, '#A7C7C5'],
  [/#64748[bB]/g, '#6F8F8D'],
  [/#38[bB][dD][fF]8/g, '#14B8A6'],
  [/#55[dD]6[fF][fF]/g, '#67E8F9'],
  [/#1677[fF][fF]/g, '#0F766E'],
  [/#0050[bB]3/g, '#0D5A54'],
  [/#[cC][bB][dD]5[eE]1/g, '#A7C7C5'],
  [/#[eE]2[eE]8[fF]0/g, '#F0FDFA'],
  [/#334155/g, '#3A5553'],
  [/#030712/g, '#020708'],
  [/#030508/g, '#020708'],
  [/#020817/g, '#020708'],
  [/#818[cC][fF]8/g, '#67E8F9'],
  [/#7[dD][dD]3[fF][cC]/g, '#67E8F9'],
  [/#4[fF]46[eE]5/g, '#0F766E'],
  [/#3[bB]82[fF]6/g, '#14B8A6'],
  [/#020[fF]25/g, '#020708'],
  [/#06152[bB]/g, '#050C0E'],
  [/#20[aA]8[fF][fF]/g, '#14B8A6'],

  // Special RGBA edge case from WelcomeIntro
  [/rgba\(\s*59\s*,\s*130\s*,\s*246\s*,\s*0\.8\s*\)/g, 'rgba(20, 184, 166, 0.6)'],
  
  // Normal RGBA Replacements
  [/rgba\(\s*6\s*,\s*21\s*,\s*43\s*,/g, 'rgba(7, 18, 20,'],
  [/rgba\(\s*8\s*,\s*28\s*,\s*58\s*,/g, 'rgba(10, 24, 27,'],
  [/rgba\(\s*3\s*,\s*7\s*,\s*18\s*,/g, 'rgba(2, 7, 8,'],
  [/rgba\(\s*2\s*,\s*8\s*,\s*23\s*,/g, 'rgba(2, 7, 8,'],
  [/rgba\(\s*22\s*,\s*119\s*,\s*255\s*,/g, 'rgba(20, 184, 166,'],
  [/rgba\(\s*56\s*,\s*189\s*,\s*248\s*,/g, 'rgba(20, 184, 166,'],
  [/rgba\(\s*79\s*,\s*70\s*,\s*229\s*,/g, 'rgba(15, 118, 110,'],
  [/rgba\(\s*55\s*,\s*48\s*,\s*163\s*,/g, 'rgba(15, 118, 110,'],
  [/rgba\(\s*30\s*,\s*58\s*,\s*138\s*,/g, 'rgba(15, 118, 110,'],
  [/rgba\(\s*10\s*,\s*15\s*,\s*45\s*,/g, 'rgba(5, 12, 14,'],
  [/rgba\(\s*85\s*,\s*214\s*,\s*255\s*,/g, 'rgba(103, 232, 249,'],
  [/rgba\(\s*59\s*,\s*130\s*,\s*246\s*,/g, 'rgba(20, 184, 166,']
];

let modifiedFiles = [];

for (const dir of dirs) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isFile()) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let originalContent = content;
      for (const [regex, replacement] of replacements) {
        content = content.replace(regex, replacement);
      }
      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        modifiedFiles.push(fullPath);
      }
    }
  }
}

console.log('Modified files:\n' + modifiedFiles.join('\n'));
