#!/usr/bin/env node
// Revisão visual: confere duração, resolução e quadros pretos, e monta uma folha de contato
// com 8 quadros para olhar antes de entregar.
// Uso: node scripts/qa.mjs <video.mp4>
import {execFileSync, spawnSync} from 'node:child_process';

const mp4 = process.argv[2];
if (!mp4) { console.error('Uso: node scripts/qa.mjs <video.mp4>'); process.exit(1); }
const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', mp4]).toString());
const v = probe.streams.find((s) => s.codec_type === 'video');
const dur = Number(probe.format.duration);
const pretos = spawnSync('ffmpeg', ['-i', mp4, '-vf', 'blackdetect=d=0.3:pix_th=0.05', '-an', '-f', 'null', '-'], {encoding: 'utf8'}).stderr ?? '';
const folha = mp4.replace(/\.mp4$/, '-qa.jpg');
const passo = Math.max(1, Math.floor((Number(v.nb_frames) || dur * 30) / 8));
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp4, '-vf', `select='not(mod(n\\,${passo}))',scale=360:-1,tile=4x2:padding=8:color=white`, '-frames:v', '1', folha]);
const relatorio = {
  arquivo: mp4,
  resolucao: `${v.width}x${v.height}`,
  fps: v.r_frame_rate,
  duracao_s: +dur.toFixed(2),
  codec: v.codec_name,
  quadros_pretos: (pretos.match(/black_start/g) || []).length,
  folha_de_contato: folha,
};
console.log(JSON.stringify(relatorio, null, 2));
if (relatorio.quadros_pretos > 0) process.exitCode = 2;
