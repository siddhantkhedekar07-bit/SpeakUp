const CATEGORIES = ["Technology", "College Life", "Career", "Society", "Everyday Life", "Interview"];

const TOPICS = [
  { text: "The rise of remote work", category: "Technology" },
  { text: "Should college degrees be free?", category: "Society" },
  { text: "Tell us about yourself in 60 seconds", category: "Interview" },
  { text: "My biggest failure and what I learned", category: "Interview" },
  { text: "The future of smartphones", category: "Technology" },
  { text: "Is social media good for society?", category: "Society" },
  { text: "Balancing study and a part-time job", category: "College Life" },
  { text: "What makes a strong leader?", category: "Career" },
  { text: "The pros and cons of AI in classrooms", category: "Technology" },
  { text: "Describe your ideal summer break", category: "College Life" },
  { text: "Why companies should invest in employee growth", category: "Career" },
  { text: "How technology is changing family life", category: "Everyday Life" },
  { text: "A conflict I resolved with a teammate", category: "Interview" },
  { text: "The best meal I have ever cooked", category: "Everyday Life" },
  { text: "Should schools ban phones?", category: "College Life" },
  { text: "How to stay calm in an interview", category: "Interview" },
  { text: "The impact of streaming services", category: "Society" },
  { text: "Building a career without a degree", category: "Career" },
  { text: "Virtual reality and the future of entertainment", category: "Technology" },
  { text: "One book that changed my perspective", category: "Everyday Life" },
  { text: "Why everyone needs a side project", category: "Career" },
  { text: "How to make new friends as an adult", category: "Everyday Life" },
  { text: "The role of discipline in success", category: "Society" },
  { text: "A time I had to speak up for someone", category: "Interview" },
  { text: "The ethics of data collection", category: "Technology" },
  { text: "Preparing for final exams without stress", category: "College Life" },
  { text: "Public speaking is a superpower", category: "Society" },
  { text: "Negotiating a salary offer", category: "Career" },
  { text: "Smart homes: convenience or intrusion?", category: "Technology" },
  { text: "The best habit I adopted recently", category: "Everyday Life" },
  { text: "Why mentoring matters in the workplace", category: "Career" },
  { text: "Handling criticism in a group project", category: "College Life" },
  { text: "What I would do with a free year", category: "Everyday Life" },
  { text: "The future of renewable energy", category: "Society" },
  { text: "Answering 'Where do you see yourself in 5 years?'", category: "Interview" },
  { text: "Privacy vs convenience in modern apps", category: "Technology" },
  { text: "How to pick a college major", category: "College Life" },
  { text: "Remote vs office: where do people thrive?", category: "Career" },
  { text: "My most memorable trip", category: "Everyday Life" },
  { text: "Tell us about a project you are proud of", category: "Interview" },
  { text: "The disappearing art of small talk", category: "Society" },
];

const DIFFICULTIES = ["easy", "medium", "hard"];

// Spread difficulties evenly across the list
TOPICS.forEach((t, i) => {
  t.difficulty = DIFFICULTIES[i % 3];
});

export function getRandomTopic(category, difficulty) {
  const pool = TOPICS.filter(
    (t) =>
      (!category || t.category === category) &&
      (!difficulty || t.difficulty === difficulty)
  );
  if (pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

export { TOPICS, CATEGORIES, DIFFICULTIES };
