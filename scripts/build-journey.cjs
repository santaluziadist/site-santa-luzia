const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const ffmpeg = path.join(path.dirname(require.resolve('@ffmpeg-installer/linux-x64/package.json')), 'ffmpeg');
const root = path.resolve(__dirname, '..');
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
const exclude = new Set(['node_modules', 'dist', 'scripts', 'package.json', 'package-lock.json', 'vercel.json', 'DESIGN.md', 'tests', 'docs', 'AGENTS.md']);
for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (entry.name.startsWith('.') || exclude.has(entry.name)) continue;
  fs.cpSync(path.join(root, entry.name), path.join(dist, entry.name), { recursive: true });
}
const source = path.join(root,'assets','3D_animation_of_nutritional_formula_ff3e5dc4.mp4');
const target = path.join(dist,'assets','journey-frames-hd');
fs.mkdirSync(target, { recursive:true });
const command = spawnSync(ffmpeg, ['-hide_banner','-loglevel','error','-i',source,'-an','-vf','fps=24,scale=720:1280:flags=lanczos,tile=2x3','-frames:v','40','-q:v','2','-y',path.join(target,'sheet-%02d.jpg')], {stdio:'inherit'});
if (command.status !== 0 || command.error) throw new Error('Unable to create journey frame atlas: '+ (command.error || command.status));
const sheets = fs.readdirSync(target).filter(name => /^sheet-\d\d\.jpg$/.test(name));
if(sheets.length !== 40) throw new Error('Expected 40 atlas sheets; found '+sheets.length);
console.log('Journey: 240 native 720x1280 frames, 40 atlas sheets, 24 fps.');

const poster=spawnSync(ffmpeg,['-hide_banner','-loglevel','error','-i',source,'-frames:v','1','-q:v','2','-y',path.join(dist,'assets','journey-poster.jpg')],{stdio:'inherit'});
if(poster.status!==0||poster.error)throw Error('Unable to create journey poster');
