import { Link } from "react-router-dom";

const FEATURES = [
  {
    icon: "🎤",
    title: "Speak, don't type",
    text: "Practice out loud with live speech-to-text — exactly like the real thing.",
  },
  {
    icon: "⏱️",
    title: "Timed pressure",
    text: "A spotlight timer keeps you honest and builds real speaking stamina.",
  },
  {
    icon: "📊",
    title: "Instant feedback",
    text: "Word count, pace, and filler words — measured the moment you stop.",
  },
];

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero__spotlight" />
        <p className="hero__eyebrow">Find your voice</p>
        <h1>
          Step onto the <em>stage</em>. Speak with <em>confidence</em>.
        </h1>
        <p style={{ color: "var(--text-dim)", maxWidth: "52ch" }}>
          SpeakUp is your speaking gym — grab a random topic, hit the mic,
          and watch your confidence grow one session at a time.
        </p>
        <Link to="/practice" className="btn btn--amber hero__cta">
          Start Practice →
        </Link>
      </section>

      <section className="features">
        {FEATURES.map((f) => (
          <div className="feature-card" key={f.title}>
            <div className="feature-card__icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
