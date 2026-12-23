import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Compass,
  HelpCircle,
  Lightbulb,
  Rocket,
  Search,
  Sparkles,
} from 'lucide-react';

type ExperienceId = 'mystery-challenge' | 'future-me' | 'impossible-classroom' | 'what-if';

const MYSTERY_CLUES = [
  { id: 'c1', label: 'Lab Access Log', detail: 'Unlocked at 6:45 PM using an older keycard.' },
  { id: 'c2', label: 'Chalkboard Note', detail: 'Mentions "Prototype moved to Room 204 for calibration."' },
  { id: 'c3', label: 'Security Cam Frame', detail: 'Shows a student carrying a covered solar panel.' },
];

const FUTURE_INTERESTS = [
  'Technology',
  'Science',
  'Engineering',
  'Arts & Design',
  'Business',
  'Environment',
  'Research',
  'Social Impact',
];

const IMPOSSIBLE_SCENARIOS = [
  {
    id: 'mars',
    title: 'Design a School on Mars',
    prompt:
      'Your team has been asked to design a school on Mars. You must make sure students can learn, live and stay safe.',
    factors: ['Oxygen supply', 'Water recycling', 'Solar power', 'Radiation shielding'],
  },
  {
    id: 'bridge',
    title: 'Build a Bridge Without Metal',
    prompt:
      'Design a 50-meter pedestrian bridge over a river using only sustainable, non-metallic materials.',
    factors: ['Bamboo trusses', 'Stone arches', 'Tension ropes', 'Weight distribution'],
  },
];

const WHAT_IF_QUESTIONS = [
  {
    id: 'w1',
    category: 'Science & Space',
    question: 'What if Earth had two moons?',
    background: 'Consider how stronger ocean tides, brighter nights, and orbital mechanics would reshape life.',
    insight: 'Two moons would create much higher tides, alter coastal ecosystems, and brighten night skies.',
  },
  {
    id: 'w2',
    category: 'Future Technology',
    question: 'What if robots became our teachers?',
    background: 'Think about personalized 1-on-1 pacing versus human empathy and mentorship.',
    insight: 'AI tutors could personalize lessons for every student, while human mentors guide creativity and values.',
  },
  {
    id: 'w3',
    category: 'Environment',
    question: 'What if plastic disappeared completely?',
    background: 'Imagine packaging, medical devices, and oceans without synthetic polymers.',
    insight: 'Oceans would recover rapidly, while society would innovate biodegradable plant-based materials.',
  },
];

export function SpecialExperiencesPage() {
  const [activeExp, setActiveExp] = useState<ExperienceId | null>(null);
  const [completedExps, setCompletedExps] = useState<ExperienceId[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  // Mystery Challenge state
  const [foundClues, setFoundClues] = useState<string[]>([]);
  const [mysteryAnswer, setMysteryAnswer] = useState('');
  const [mysteryResult, setMysteryResult] = useState<string | null>(null);

  // Future Me state
  const [futureInterests, setFutureInterests] = useState<string[]>(['Technology', 'Science']);
  const [futureAmbition, setFutureAmbition] = useState('');
  const [futureSaved, setFutureSaved] = useState(false);

  // Impossible Classroom state
  const [selectedScenario, setSelectedScenario] = useState(IMPOSSIBLE_SCENARIOS[0]);
  const [selectedFactors, setSelectedFactors] = useState<string[]>(['Oxygen supply', 'Solar power']);
  const [impossibleSolution, setImpossibleSolution] = useState('');

  // What If state
  const [whatIfIdx, setWhatIfIdx] = useState(0);
  const [whatIfAnswer, setWhatIfAnswer] = useState('');
  const [whatIfSubmitted, setWhatIfSubmitted] = useState(false);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const markComplete = (id: ExperienceId) => {
    setCompletedExps((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const handleSolveMystery = (e: FormEvent) => {
    e.preventDefault();
    if (!mysteryAnswer.trim()) return;
    setMysteryResult(
      'Case Solved! The prototype was moved to Room 204 for calibration before the exhibition.',
    );
    markComplete('mystery-challenge');
    notify('Mystery Challenge completed!');
  };

  const handleSaveFuture = (e: FormEvent) => {
    e.preventDefault();
    setFutureSaved(true);
    markComplete('future-me');
    notify('Future Me roadmap saved!');
  };

  const handleSubmitImpossible = (e: FormEvent) => {
    e.preventDefault();
    if (!impossibleSolution.trim()) return;
    markComplete('impossible-classroom');
    notify('Creative solution submitted for evaluation!');
  };

  const handleSubmitWhatIf = (e: FormEvent) => {
    e.preventDefault();
    if (!whatIfAnswer.trim()) return;
    setWhatIfSubmitted(true);
    markComplete('what-if');
    notify('Thought experiment recorded!');
  };

  // Dedicated Experience Views
  if (activeExp === 'mystery-challenge') {
    return (
      <div className="cm-page">
        {toast && <div className="sd-toast">{toast}</div>}
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setActiveExp(null)}
        >
          <ArrowLeft size={15} /> Back to Special Experiences
        </button>

        <section className="se-banner se-banner-mystery">
          <span className="sd-pill-gold">Mystery Challenge</span>
          <h1>The Mystery of the Disappearing Prototype</h1>
          <p>Every clue tells a story. Inspect the clues below and solve the case!</p>
        </section>

        <section className="sd-panel">
          <div className="sd-panel-title">
            <span>Step 1: Investigate Clues ({foundClues.length}/{MYSTERY_CLUES.length})</span>
          </div>
          <div className="ex-cards-grid">
            {MYSTERY_CLUES.map((clue) => {
              const discovered = foundClues.includes(clue.id);
              return (
                <article key={clue.id} className="ex-card">
                  <strong><Search size={14} /> {clue.label}</strong>
                  <p style={{ fontSize: '0.84rem', color: '#4d6664', margin: '8px 0' }}>
                    {discovered ? clue.detail : 'Click inspect to reveal this clue.'}
                  </p>
                  <button
                    type="button"
                    className={discovered ? 'sd-pill-teal' : 'sd-btn-teal'}
                    onClick={() =>
                      setFoundClues((prev) => (prev.includes(clue.id) ? prev : [...prev, clue.id]))
                    }
                  >
                    {discovered ? '✓ Discovered' : 'Inspect Clue'}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        <form className="sd-panel" onSubmit={handleSolveMystery}>
          <div className="sd-panel-title">Step 2: Submit Your Solution</div>
          <div className="field">
            <label htmlFor="mys-ans">What happened to the prototype?</label>
            <textarea
              id="mys-ans"
              rows={3}
              value={mysteryAnswer}
              onChange={(e) => setMysteryAnswer(e.target.value)}
              placeholder="Explain your reasoning based on the clues..."
              required
            />
          </div>
          <button type="submit" className="sd-btn-teal">
            Solve Mystery
          </button>
          {mysteryResult && (
            <p className="sd-pill-teal" style={{ marginTop: '12px', display: 'inline-block' }}>
              {mysteryResult}
            </p>
          )}
        </form>
      </div>
    );
  }

  if (activeExp === 'future-me') {
    return (
      <div className="cm-page">
        {toast && <div className="sd-toast">{toast}</div>}
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setActiveExp(null)}
        >
          <ArrowLeft size={15} /> Back to Special Experiences
        </button>

        <section className="se-banner se-banner-future">
          <span className="sd-pill-teal">Future Me</span>
          <h1>Imagine Your Future. Start Building It Today.</h1>
          <p>Select your interests and build a personalized future roadmap.</p>
        </section>

        <form className="sd-panel" onSubmit={handleSaveFuture}>
          <div className="sd-panel-title">1. Discover Your Interests</div>
          <div className="sf-filter-row" style={{ marginBottom: '16px' }}>
            {FUTURE_INTERESTS.map((int) => {
              const active = futureInterests.includes(int);
              return (
                <button
                  key={int}
                  type="button"
                  className={`sd-tag-btn ${active ? 'active' : ''}`}
                  onClick={() =>
                    setFutureInterests((prev) =>
                      prev.includes(int) ? prev.filter((x) => x !== int) : [...prev, int],
                    )
                  }
                >
                  {int}
                </button>
              );
            })}
          </div>
          <div className="field">
            <label htmlFor="fut-amb">2. My Future Ambition</label>
            <input
              id="fut-amb"
              type="text"
              value={futureAmbition}
              onChange={(e) => setFutureAmbition(e.target.value)}
              placeholder="e.g. Build clean-energy AI systems"
            />
          </div>
          <button type="submit" className="sd-btn-teal">
            Save My Future Roadmap
          </button>
          {futureSaved && (
            <div className="sd-list-row" style={{ marginTop: '14px' }}>
              <div>
                <strong>Your Future Possibilities</strong>
                <small>
                  Interests: {futureInterests.join(', ')} • Suggested Paths: AI Engineer,
                  Sustainability Researcher, Product Designer
                </small>
              </div>
              <span className="sd-pill-teal">Saved</span>
            </div>
          )}
        </form>
      </div>
    );
  }

  if (activeExp === 'impossible-classroom') {
    return (
      <div className="cm-page">
        {toast && <div className="sd-toast">{toast}</div>}
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setActiveExp(null)}
        >
          <ArrowLeft size={15} /> Back to Special Experiences
        </button>

        <section className="se-banner se-banner-impossible">
          <span className="sd-pill-gold">Impossible Classroom</span>
          <h1>{selectedScenario.title}</h1>
          <p>{selectedScenario.prompt}</p>
        </section>

        <div className="sf-filter-row">
          {IMPOSSIBLE_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              className={`sd-tag-btn ${selectedScenario.id === sc.id ? 'active' : ''}`}
              onClick={() => setSelectedScenario(sc)}
            >
              {sc.title}
            </button>
          ))}
        </div>

        <form className="sd-panel" onSubmit={handleSubmitImpossible}>
          <div className="sd-panel-title">Problem-Solving Workspace</div>
          <p style={{ fontSize: '0.84rem', color: '#5b7370', marginBottom: '8px' }}>
            Select key systems to include in your design:
          </p>
          <div className="sf-filter-row" style={{ marginBottom: '14px' }}>
            {selectedScenario.factors.map((f) => (
              <button
                key={f}
                type="button"
                className={`sd-tag-btn ${selectedFactors.includes(f) ? 'active' : ''}`}
                onClick={() =>
                  setSelectedFactors((prev) =>
                    prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f],
                  )
                }
              >
                {f}
              </button>
            ))}
          </div>
          <div className="field">
            <label htmlFor="imp-sol">Your Creative Solution *</label>
            <textarea
              id="imp-sol"
              rows={3}
              value={impossibleSolution}
              onChange={(e) => setImpossibleSolution(e.target.value)}
              placeholder="Explain how your design works..."
              required
            />
          </div>
          <button type="submit" className="sd-btn-teal">
            Submit Solution
          </button>
        </form>
      </div>
    );
  }

  if (activeExp === 'what-if') {
    const currentQ = WHAT_IF_QUESTIONS[whatIfIdx];
    return (
      <div className="cm-page">
        {toast && <div className="sd-toast">{toast}</div>}
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setActiveExp(null)}
        >
          <ArrowLeft size={15} /> Back to Special Experiences
        </button>

        <section className="se-banner se-banner-whatif">
          <span className="sd-pill-teal">{currentQ.category}</span>
          <h1>{currentQ.question}</h1>
          <p>{currentQ.background}</p>
        </section>

        <form className="sd-panel" onSubmit={handleSubmitWhatIf}>
          <div className="sd-panel-title">Your Thought Experiment</div>
          <div className="field">
            <label htmlFor="wi-ans">Imagine what would happen:</label>
            <textarea
              id="wi-ans"
              rows={3}
              value={whatIfAnswer}
              onChange={(e) => setWhatIfAnswer(e.target.value)}
              placeholder="Write your ideas and reasoning..."
              required
            />
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="submit" className="sd-btn-teal">
              Submit Answer
            </button>
            <button
              type="button"
              className="sd-quick-btn"
              onClick={() => {
                setWhatIfIdx((i) => (i + 1) % WHAT_IF_QUESTIONS.length);
                setWhatIfAnswer('');
                setWhatIfSubmitted(false);
              }}
            >
              Explore Another Question
            </button>
          </div>
          {whatIfSubmitted && (
            <div className="sd-list-row" style={{ marginTop: '14px' }}>
              <div>
                <strong>Expert Perspective</strong>
                <small>{currentQ.insight}</small>
              </div>
              <span className="sd-pill-teal">Completed</span>
            </div>
          )}
        </form>
      </div>
    );
  }

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      {/* Hero Header */}
      <section className="se-hero">
        <div>
          <span className="sd-welcome-pill">Beyond the Classroom</span>
          <h1>Beyond the Classroom</h1>
          <p>
            Explore extraordinary experiences, challenge your imagination and discover what
            you&apos;re capable of. &ldquo;Think beyond what you know. Discover what you could
            become.&rdquo;
          </p>
        </div>
        <div className="se-hero-stats">
          <div className="sd-stat-box"><strong>{completedExps.length} / 4</strong><small>Completed</small></div>
          <div className="sd-stat-box"><strong>120 XP</strong><small>Experience Points</small></div>
        </div>
      </section>

      {/* 4 Main Experience Cards */}
      <div className="sd-projects-grid">
        <article className="se-exp-card se-card-mystery">
          <div className="sd-project-top">
            <span className="sd-pill-gold"><Search size={13} /> Mystery Challenge</span>
            {completedExps.includes('mystery-challenge') && <CheckCircle2 size={16} color="#14b8a6" />}
          </div>
          <h2>Mystery Challenge</h2>
          <p>Every clue tells a story. Investigate scenes, analyze evidence, and solve the case.</p>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => setActiveExp('mystery-challenge')}
          >
            Start Mystery
          </button>
        </article>

        <article className="se-exp-card se-card-future">
          <div className="sd-project-top">
            <span className="sd-pill-teal"><Compass size={13} /> Future Me</span>
            {completedExps.includes('future-me') && <CheckCircle2 size={16} color="#14b8a6" />}
          </div>
          <h2>Future Me</h2>
          <p>Imagine your future. Discover interests, explore career possibilities, and build your roadmap.</p>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => setActiveExp('future-me')}
          >
            Start My Future Journey
          </button>
        </article>

        <article className="se-exp-card se-card-impossible">
          <div className="sd-project-top">
            <span className="sd-pill-gold"><Rocket size={13} /> Impossible Classroom</span>
            {completedExps.includes('impossible-classroom') && <CheckCircle2 size={16} color="#14b8a6" />}
          </div>
          <h2>Impossible Classroom</h2>
          <p>In this classroom, ordinary answers are not enough. Solve wild, creative scenarios.</p>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => setActiveExp('impossible-classroom')}
          >
            Start Exploring
          </button>
        </article>

        <article className="se-exp-card se-card-whatif">
          <div className="sd-project-top">
            <span className="sd-pill-teal"><HelpCircle size={13} /> What If?</span>
            {completedExps.includes('what-if') && <CheckCircle2 size={16} color="#14b8a6" />}
          </div>
          <h2>What If?</h2>
          <p>One question can change the way you see the world. Explore thought experiments.</p>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => setActiveExp('what-if')}
          >
            Explore What If
          </button>
        </article>
      </div>

      {/* Achievements */}
      <section className="sd-panel">
        <div className="sd-panel-title">
          <span><Award size={16} /> My Experience Achievements</span>
          <span className="sd-pill-teal"><Sparkles size={12} /> Badges</span>
        </div>
        <div className="ex-cards-grid">
          <div className="sd-list-row">
            <div><strong><Lightbulb size={14} /> Curiosity Champion</strong><small>Explore your first Special Experience</small></div>
            <span className="sd-pill-gold">Unlocked</span>
          </div>
          <div className="sd-list-row">
            <div><strong>🕵️ Master Detective</strong><small>Solve a Mystery Challenge</small></div>
            <span className={completedExps.includes('mystery-challenge') ? 'sd-pill-teal' : 'sd-pill-gold'}>
              {completedExps.includes('mystery-challenge') ? 'Unlocked' : 'In Progress'}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
