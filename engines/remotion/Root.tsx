import React from 'react';
import {Composition, Still} from 'remotion';
import {FORMATOS, FPS} from './formats';
import {SiteShowcase, siteShowcaseSchema, SITE_SHOWCASE_FRAMES} from '../../templates/SiteShowcase';
import {KineticTeaser, kineticTeaserSchema, teaserFrames} from '../../templates/KineticTeaser';
import exemploSite from '../../projects/exemplo-mglabs/site-showcase.props.json';
import exemploTeaser from '../../projects/exemplo-mglabs/teaser.props.json';
import {Banner, bannerSchema} from '../../templates/Banner';
import bannerReadme from '../../projects/readme/banner.props.json';

/** Cada template é registrado em todos os formatos: <Template>-<formato>. */
export const Root: React.FC = () => (
  <>
    <Still id="Banner" component={Banner} schema={bannerSchema} defaultProps={bannerReadme} width={1280} height={400} />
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
      </React.Fragment>
    ))}
  </>
);
