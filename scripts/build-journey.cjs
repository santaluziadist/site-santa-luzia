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
const fontRoot=path.dirname(require.resolve('@fontsource-variable/inter/package.json'));
const fontDir=path.join(dist,'assets','fonts');
fs.mkdirSync(fontDir,{recursive:true});
fs.copyFileSync(path.join(fontRoot,'files','inter-latin-wght-normal.woff2'),path.join(fontDir,'inter-latin.woff2'));
fs.copyFileSync(path.join(fontRoot,'LICENSE'),path.join(fontDir,'Inter-LICENSE.txt'));
const source = path.join(root,'assets','3D_animation_of_nutritional_formula_ff3e5dc4.mp4');
const target = path.join(dist,'assets','journey-frames-hd');
fs.mkdirSync(target, { recursive:true });
const command = spawnSync(ffmpeg, ['-hide_banner','-loglevel','error','-i',source,'-an','-vf','fps=24,scale=720:1280:flags=lanczos,unsharp=5:5:0.30:5:5:0.0,tile=2x3','-frames:v','40','-q:v','1','-y',path.join(target,'sheet-%02d.jpg')], {stdio:'inherit'});
if (command.status !== 0 || command.error) throw new Error('Unable to create journey frame atlas: '+ (command.error || command.status));
const sheets = fs.readdirSync(target).filter(name => /^sheet-\d\d\.jpg$/.test(name));
if(sheets.length !== 40) throw new Error('Expected 40 atlas sheets; found '+sheets.length);
console.log('Journey: 240 native 720x1280 frames, 40 atlas sheets, 24 fps.');

const poster=spawnSync(ffmpeg,['-hide_banner','-loglevel','error','-i',source,'-frames:v','1','-q:v','1','-y',path.join(dist,'assets','journey-poster.jpg')],{stdio:'inherit'});
if(poster.status!==0||poster.error)throw Error('Unable to create journey poster');

console.log('Journey atlas bytes: '+sheets.reduce((n,name)=>n+fs.statSync(path.join(target,name)).size,0));

/* F07 experimental six-stop pilot; the approved vertical journey remains untouched. */
const pilotSource=source;
if(fs.existsSync(pilotSource)){
 const pilotTarget=path.join(dist,'assets','experimental-journey');
 fs.mkdirSync(pilotTarget,{recursive:true});
 const pilot=spawnSync(ffmpeg,['-hide_banner','-loglevel','error','-i',pilotSource,'-an','-vf','fps=24,scale=640:360:force_original_aspect_ratio=decrease,pad=640:360:(ow-iw)/2:(oh-ih)/2:white,setsar=1,tile=3x2','-frames:v','40','-q:v','2','-y',path.join(pilotTarget,'sheet-%02d.jpg')],{stdio:'inherit'});
 if(pilot.status!==0||pilot.error)throw Error('Unable to build experimental journey');
 const count=fs.readdirSync(pilotTarget).filter(n=>/^sheet-\d\d\.jpg$/.test(n)).length;
 if(count!==40)throw Error('Expected 40 experimental sheets, found '+count);
 console.log('Experimental journey: 240 frames, 640x360, 24 fps.');
}

// F07: the approved six-stop experience is the homepage of the existing preview.
// Keep the previous institutional page available for the next design iteration.
const pilotPage = path.join(dist, 'experiencia.html');
if (!fs.existsSync(pilotSource) || !fs.existsSync(pilotPage)) {
  throw Error('Missing approved cinematic homepage assets');
}
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, 'site-anterior.html'));
const homepage = fs.readFileSync(pilotPage, 'utf8')
  .replaceAll('href="index.html"', 'href="site-anterior.html"');
fs.writeFileSync(pilotPage, homepage);
fs.writeFileSync(path.join(dist, 'index.html'), homepage);
console.log('Cinematic journey published at /; previous page preserved at /site-anterior.html.');
