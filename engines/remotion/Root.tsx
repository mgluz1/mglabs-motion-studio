import React from 'react';
import {Composition, Still} from 'remotion';
import {FORMATOS, FPS} from './formats';
import {SiteShowcase, siteShowcaseSchema, SITE_SHOWCASE_FRAMES} from '../../templates/SiteShowcase';
import {KineticTeaser, kineticTeaserSchema, teaserFrames} from '../../templates/KineticTeaser';
import exemploSite from '../../projects/exemplo-mglabs/site-showcase.props.json';
import exemploTeaser from '../../projects/exemplo-mglabs/teaser.props.json';
import {Banner, bannerSchema} from '../../templates/Banner';
import bannerReadme from '../../projects/readme/banner.props.json';
import {ProdutoCinematico, produtoCinematicoSchema, PRODUTO_FRAMES} from '../../templates/ProdutoCinematico';
import perfume from '../../projects/teste-perfume/props.json';
import {AppLaunch, appLaunchSchema, appLaunchFrames} from '../../templates/AppLaunch';
import exemploApp from '../../projects/exemplo-app/props.json';
import {Narrativa2D, narrativa2DSchema, narrativaFrames} from '../../templates/Narrativa2D';
import narrativa from '../../projects/teste-narrativa/props.json';
import {SitePremium, sitePremiumSchema, SITE_PREMIUM_FRAMES} from '../../templates/SitePremium';
import caseHm2 from '../../projects/case-hm2/props.json';
import {SaasDemo, saasDemoSchema, saasDemoFrames} from '../../templates/SaasDemo';
import demoController from '../../projects/demo-controller/props.json';
import {LogoRevealTemplate, logoRevealSchema, LOGO_REVEAL_FRAMES} from '../../templates/LogoRevealTemplate';
import exemploLogo from '../../projects/exemplo-logo/props.json';
import {AnuncioAdesivo, anuncioAdesivoSchema, anuncioFrames, ANUNCIO_FPS} from '../../templates/AnuncioAdesivo';
import {StoryAdesivo} from '../../templates/StoryAdesivo';
import {TourSite, tourSiteSchema, tourFrames, TOUR_FPS} from '../../templates/TourSite';
import {TourNarrado, tourNarradoSchema, narradoFrames, NARRADO_FPS} from '../../templates/TourNarrado';
import exemploNarrado from '../../projects/exemplo-narrado/props.json';
import salvaehTour from '../../projects/salvaeh-tour/props.json';
import salvaehStory from '../../projects/salvaeh-story/props.json';
import salvaehX from '../../projects/salvaeh-x/props.json';

/** Cada template é registrado em todos os formatos: <Template>-<formato>. */
export const Root: React.FC = () => (
  <>
    <Still id="Banner" component={Banner} schema={bannerSchema} defaultProps={bannerReadme} width={1280} height={400} />
    {/* Só 16:9 e a 60 qps: o layout é desenhado para o feed do X no computador e no celular. */}
    <Composition id="AnuncioAdesivo-horizontal" component={AnuncioAdesivo} schema={anuncioAdesivoSchema} defaultProps={salvaehX as never}
      calculateMetadata={({props}) => ({durationInFrames: anuncioFrames(props.bpm, props.cenas)})}
      durationInFrames={anuncioFrames(120)} fps={ANUNCIO_FPS} width={1920} height={1080} />
    {/* O mesmo anúncio redesenhado em pé, para story e Reels. */}
    <Composition id="StoryAdesivo-vertical" component={StoryAdesivo} schema={anuncioAdesivoSchema} defaultProps={salvaehStory as never}
      calculateMetadata={({props}) => ({durationInFrames: anuncioFrames(props.bpm, props.cenas)})}
      durationInFrames={anuncioFrames(120)} fps={ANUNCIO_FPS} width={1080} height={1920} />
    {/* Tour de site com tomadas gravadas por capture/tour.mjs. */}
    <Composition id="TourSite-horizontal" component={TourSite} schema={tourSiteSchema} defaultProps={salvaehTour as never}
      calculateMetadata={({props}) => ({durationInFrames: tourFrames(props)})}
      durationInFrames={tourFrames({bpm: 120, batidas: 120})} fps={TOUR_FPS} width={1920} height={1080} />
    {/* Explicação de site com narração; os textos do cliente ficam em projects/privado/. */}
    <Composition id="TourNarrado-horizontal" component={TourNarrado} schema={tourNarradoSchema} defaultProps={exemploNarrado as never}
      calculateMetadata={({props}) => ({durationInFrames: narradoFrames(props)})}
      durationInFrames={narradoFrames({duracao: 60})} fps={NARRADO_FPS} width={1920} height={1080} />
    <Composition id="TourNarrado-vertical" component={TourNarrado} schema={tourNarradoSchema} defaultProps={exemploNarrado as never}
      calculateMetadata={({props}) => ({durationInFrames: narradoFrames(props)})}
      durationInFrames={narradoFrames({duracao: 60})} fps={NARRADO_FPS} width={1080} height={1920} />
    {Object.entries(FORMATOS).map(([nome, f]) => (
      <React.Fragment key={nome}>
        <Composition
          id={`SiteShowcase-${nome}`}
          component={SiteShowcase}
          schema={siteShowcaseSchema}
          defaultProps={exemploSite}
          durationInFrames={SITE_SHOWCASE_FRAMES}
          fps={FPS}
          width={f.width}
          height={f.height}
        />
        <Composition
          id={`KineticTeaser-${nome}`}
          component={KineticTeaser}
          schema={kineticTeaserSchema}
          defaultProps={exemploTeaser}
          calculateMetadata={({props}) => ({durationInFrames: teaserFrames(props)})}
          durationInFrames={teaserFrames(exemploTeaser)}
          fps={FPS}
          width={f.width}
          height={f.height}
        />
        <Composition id={`ProdutoCinematico-${nome}`} component={ProdutoCinematico} schema={produtoCinematicoSchema} defaultProps={perfume}
          durationInFrames={PRODUTO_FRAMES} fps={FPS} width={f.width} height={f.height} />
        <Composition id={`AppLaunch-${nome}`} component={AppLaunch} schema={appLaunchSchema} defaultProps={exemploApp as never}
          calculateMetadata={({props}) => ({durationInFrames: appLaunchFrames(props.bpm)})}
          durationInFrames={appLaunchFrames(120)} fps={FPS} width={f.width} height={f.height} />
        <Composition id={`Narrativa2D-${nome}`} component={Narrativa2D} schema={narrativa2DSchema} defaultProps={narrativa as never}
          calculateMetadata={({props}) => ({durationInFrames: narrativaFrames(props)})}
          durationInFrames={narrativaFrames(narrativa as never)} fps={FPS} width={f.width} height={f.height} />
        <Composition id={`SitePremium-${nome}`} component={SitePremium} schema={sitePremiumSchema} defaultProps={caseHm2}
          durationInFrames={SITE_PREMIUM_FRAMES} fps={FPS} width={f.width} height={f.height} />
        <Composition id={`SaasDemo-${nome}`} component={SaasDemo} schema={saasDemoSchema} defaultProps={demoController as never}
          calculateMetadata={({props}) => ({durationInFrames: saasDemoFrames(props)})}
          durationInFrames={saasDemoFrames(demoController as never)} fps={FPS} width={f.width} height={f.height} />
        <Composition id={`LogoReveal-${nome}`} component={LogoRevealTemplate} schema={logoRevealSchema} defaultProps={exemploLogo}
          durationInFrames={LOGO_REVEAL_FRAMES} fps={FPS} width={f.width} height={f.height} />
      </React.Fragment>
    ))}
  </>
);
