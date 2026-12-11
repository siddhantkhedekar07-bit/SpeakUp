export default function FeedbackCard({ metrics, feedback }) {
  const sections = [
    { title: "Strengths", items: feedback.strengths, cls: "feedback-card__list--good" },
    { title: "Improvements", items: feedback.improvements, cls: "feedback-card__list--warn" },
    { title: "Grammar notes", items: feedback.grammar_notes, cls: "feedback-card__list--info" },
  ];

  return (
    <div className="feedback-card">
      <div className="feedback-card__score">
        <span className="feedback-card__score-value">{feedback.score}</span>
        <span className="feedback-card__score-label">/ 10</span>
      </div>

      {sections.map(
        (s) =>
          s.items?.length > 0 && (
            <div className="feedback-card__section" key={s.title}>
              <h4>{s.title}</h4>
              <ul className={s.cls}>
                {s.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )
      )}

      {feedback.vocabulary_tip && (
        <div className="feedback-card__tip">
          <strong>Vocabulary tip:</strong> {feedback.vocabulary_tip}
        </div>
      )}
    </div>
  );
}
