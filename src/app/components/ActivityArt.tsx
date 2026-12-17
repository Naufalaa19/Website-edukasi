export function ActivityArt({ icon, badge }: { icon: string; badge?: string }) {
  return (
    <div className="activity-art">
      <span className="activity-stage" aria-hidden="true">
        <img src={`/img/activities/${icon}.webp`} alt="" loading="lazy" />
      </span>
      {badge && <span className="activity-badge">{badge}</span>}
    </div>
  );
}
