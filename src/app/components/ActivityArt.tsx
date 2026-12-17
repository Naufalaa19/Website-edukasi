import type { ReactNode } from 'react';

const GAME_ART = new Set(['brush', 'food', 'match', 'trophy', 'pretest', 'stage-brush', 'stage-sugar', 'stage-doctor', 'stage-myth', 'books', 'mascot', 'finish']);
export const artSrc = (name: string) => `/img/${GAME_ART.has(name) ? 'game' : 'activities'}/${name}.webp`;

/** Decorative 3D illustration that floats gently (motion is disabled by the reduced-motion preference). */
export function Art3D({ name, className = '' }: { name: string; className?: string }) {
  return <img className={`art3d ${className}`} src={artSrc(name)} alt="" aria-hidden="true" draggable={false} />;
}

export function ActivityArt({ icon, badge }: { icon: string; badge?: string }) {
  return (
    <div className="activity-art">
      <span className="activity-stage" aria-hidden="true">
        <img src={artSrc(icon)} alt="" loading="lazy" />
      </span>
      {badge && <span className="activity-badge">{badge}</span>}
    </div>
  );
}

/** Page banner shared by the games, quiz and tools pages. Titles and copy are passed in unchanged. */
export function HeroBanner({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <div className="material-banner page-hero px-4 pb-12 pt-24 text-center" data-activity={icon}>
      <div className="banner-bubbles" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="relative mx-auto max-w-4xl">
        <span className="hero-art" aria-hidden="true"><img src={artSrc(icon)} alt="" /></span>
        {children}
      </div>
    </div>
  );
}
