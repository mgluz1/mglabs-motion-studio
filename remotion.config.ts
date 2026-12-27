import {Config} from '@remotion/cli/config';

// Ativos estáticos (fontes, marcas, capturas) ficam em assets/.
Config.setPublicDir('assets');
Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(92);
Config.setOverwriteOutput(true);
// Chrome headless: use REMOTION_CHROME para apontar um navegador já instalado
// (útil em nuvem com rede restrita). Sem a variável, o Remotion baixa o próprio.
if (process.env.REMOTION_CHROME) {
  Config.setBrowserExecutable(process.env.REMOTION_CHROME);
}
