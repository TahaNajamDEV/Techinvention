"use client";

export default function BackgroundGrid() {
  return (
    <div className="relative tech-grid-bg" aria-hidden="true">

      {/* Ambient glow */}
      <div className="tech-grid-ambient" />

      {/* Vertical architectural lines */}
      <span className="tech-grid-line line-1" />
      <span className="tech-grid-line line-2" />
      <span className="tech-grid-line line-3" />
      <span className="tech-grid-line line-4" />

      {/* Moving light beams */}
      <span className="tech-grid-beam beam-1" />
      <span className="tech-grid-beam beam-2" />
      <span className="tech-grid-beam beam-3" />
      <span className="tech-grid-beam beam-4" />

      {/* Center glow */}
      <div className="tech-grid-center-glow" />

      {/* Bottom perspective grid */}
      <div className="tech-grid-floor">
        <div className="tech-grid-floor-inner" />
      </div>

      {/* Small particles */}
      <div className="tech-grid-particles">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>



    </div>
  );
}