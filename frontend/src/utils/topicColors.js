// One accent colour per exam topic. Each colour is dark enough for white text on it.
// Matched by keyword against questions.section, e.g. "B · React", "HTML5", "Node.js & Express".
export const TOPICS = [
  { key: 'html',    label: 'HTML',    match: /html/i,          color: '#c2410c', soft: '#fff4ec' },
  { key: 'css',     label: 'CSS',     match: /css/i,           color: '#1d4ed8', soft: '#eef3ff' },
  { key: 'react',   label: 'React',   match: /react/i,         color: '#0e7490', soft: '#e9f7fb' },
  { key: 'node',    label: 'Node.js', match: /node/i,          color: '#047857', soft: '#eaf8f2' },
  { key: 'express', label: 'Express', match: /express|rest/i,  color: '#374151', soft: '#f1f2f4' },
  { key: 'mysql',   label: 'MySQL',   match: /mysql|sql/i,     color: '#7e22ce', soft: '#f6eefd' },
  { key: 'mongodb', label: 'MongoDB', match: /mongo/i,         color: '#4d7c0f', soft: '#f2f8e9' }
];

const DEFAULT_TOPIC = { key: 'default', label: 'General', color: '#667eea', soft: '#f0f4ff' };

// The earliest keyword in the section name wins, so "Node.js & Express" is Node.js
// and "MySQL / MongoDB" is MySQL.
export const getTopic = (section = '') => {
  let best = null;
  let bestIndex = Infinity;
  for (const topic of TOPICS) {
    const m = section.match(topic.match);
    if (m && m.index < bestIndex) {
      best = topic;
      bestIndex = m.index;
    }
  }
  return best || DEFAULT_TOPIC;
};

// CSS custom properties for an element whose children use var(--topic) / var(--topic-soft).
export const topicStyle = (section) => {
  const t = getTopic(section);
  return { '--topic': t.color, '--topic-soft': t.soft };
};
