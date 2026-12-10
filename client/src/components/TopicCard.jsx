export default function TopicCard({ topic }) {
  if (!topic) return null;
  return (
    <div className="topic-card" key={topic.text}>
      <div className="topic-card__meta">
        <span className="topic-card__tag">{topic.category}</span>
        <span className="topic-card__tag topic-card__tag--diff">{topic.difficulty}</span>
      </div>
      <p className="topic-card__text">{topic.text}</p>
    </div>
  );
}
