#!/usr/bin/env node
// Exporta um MP4 renderizado para WebM, GIF e pôster (PNG) com FFmpeg.
// Uso: node scripts/export.mjs <video.mp4> [webm,gif,poster]
import {execFileSync} from 'node:child_process';
import {existsSync} from 'node:fs';

const [mp4, lista = 'webm,gif,poster'] = process.argv.slice(2);
if (!mp4 || !existsSync(mp4)) { console.error('Uso: node scripts/export.mjs <video.mp4> [webm,gif,poster]'); process.exit(1); }
const base = mp4.replace(/\.mp4$/, '');
const ff = (args) => execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...args], {stdio: 'inherit'});
const feitos = [];
for (const tipo of lista.split(',')) {
  if (tipo === 'webm') { ff(['-i', mp4, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '32', '-row-mt', '1', '-an', `${base}.webm`]); feitos.push(`${base}.webm`); }
  if (tipo === 'gif') {
    // Paleta própria por vídeo: GIF leve e sem faixas. 12 fps, 540 px de largura.
    ff(['-i', mp4, '-vf', 'fps=12,scale=540:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128[p];[b][p]paletteuse=dither=sierra2_4a', `${base}.gif`]);
    feitos.push(`${base}.gif`);
  }
  if (tipo === 'poster') { ff(['-ss', '2.5', '-i', mp4, '-frames:v', '1', `${base}-poster.png`]); feitos.push(`${base}-poster.png`); }
}
console.log(JSON.stringify({exportados: feitos}));
