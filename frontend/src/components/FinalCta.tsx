interface FinalCtaProps {
  onJoinClick: () => void;
  onExploreClick: () => void;
}

export function FinalCta({ onJoinClick, onExploreClick }: FinalCtaProps) {
  return (
    <section className="sk-final-cta">
      <div className="sk-container">
        <div className="sk-cta-box">
          <h2>Ready to Unlock Your Potential?</h2>
          <p>
            Your next achievement starts with one step. Join Skiilskuul and explore a world of
            learning, creativity and opportunities.
          </p>
          <div className="sk-cta-actions">
            <button type="button" className="sk-btn sk-btn-white sk-btn-lg" onClick={onJoinClick}>
              Join Now
            </button>
            <button
              type="button"
              className="sk-btn sk-btn-outline-white sk-btn-lg"
              onClick={onExploreClick}
            >
              Explore Platform
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
