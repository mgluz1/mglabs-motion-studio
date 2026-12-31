#!/usr/bin/env node
// Exporta um MP4 renderizado para WebM, GIF e pôster (PNG) com FFmpeg.
// Uso: node scripts/export.mjs <video.mp4> [webm,gif,poster,social] [--trilha audio.wav]
// social = MP4 pronto para rede: volume em -14 LUFS (o render sai em cerca de -21), AAC 256k e início rápido. Não recomprime o vídeo.
import {execFileSync, spawnSync} from 'node:child_process';
import {existsSync} from 'node:fs';

const [mp4, lista = 'webm,gif,poster'] = process.argv.slice(2);
if (!mp4 || !existsSync(mp4)) { console.error('Uso: node scripts/export.mjs <video.mp4> [webm,gif,poster]'); process.exit(1); }
const trilha = process.argv.includes('--trilha') ? process.argv[process.argv.indexOf('--trilha') + 1] : null;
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
  if (tipo === 'social') {
    // Duas passadas: mede e depois corrige, para não bombear a música. --trilha troca só o áudio, sem renderizar de novo.
    const fonte = trilha ?? mp4;
    const alvo = 'loudnorm=I=-14:TP=-1.5:LRA=9';
    const med = spawnSync('ffmpeg', ['-hide_banner', '-i', fonte, '-vn', '-af', `${alvo}:print_format=json`, '-f', 'null', '-'], {encoding: 'utf8'}).stderr;
    const m = JSON.parse(med.slice(med.lastIndexOf('{'), med.lastIndexOf('}') + 1));
    const af = `${alvo}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}`;
    ff(['-i', mp4, '-i', fonte, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', af, '-ar', '48000', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', `${base}-social.mp4`]);
    feitos.push(`${base}-social.mp4`);
  }
  if (tipo === 'poster') { ff(['-ss', '2.5', '-i', mp4, '-frames:v', '1', `${base}-poster.png`]); feitos.push(`${base}-poster.png`); }
}
console.log(JSON.stringify({exportados: feitos}));
