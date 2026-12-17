// Resume section content (mirrors public/Dominic-Vicente-Resume.pdf).
export const summary = [
  'I like problems where software meets the physical world. Most recently, I built an end-to-end computer-vision safety pipeline for construction sites, raising zone-entry precision from 69% to 80%.',
  'I care about the parts that make AI trustworthy: measuring changes on labeled data, testing on every pull request, and keeping a human in the loop before any AI output becomes an official record.',
];

export const education = [
  { label: 'B.S. Computer Science, San Diego State University', value: 'May 2028' },
  { label: 'Cumulative GPA 3.55 · 87 units completed', value: '' },
];

export const strengths = [
  'End-to-end ownership: backend API, frontend, and CI on a 5-person team.',
  'Measured results: I benchmark model changes on hand-labeled data before shipping.',
  'Responsible AI: human review before any detection becomes an official record.',
  'Testing discipline: Playwright suites and CI on every pull request.',
];

export const skills = [
  { group: 'Languages', items: ['Python', 'Kotlin', 'Java', 'C++', 'C#', 'MIPS', 'PowerShell'] },
  {
    group: 'Frameworks',
    items: ['React', 'React Native', 'FastAPI', 'PyTorch', 'OpenCV', 'Hugging Face Transformers', 'Claude API'],
  },
  {
    group: 'Tools',
    items: ['Docker', 'Git', 'GitHub Actions', 'Playwright', 'Azure', 'Ubuntu', 'Uvicorn', 'Pandas', 'pytest'],
  },
  { group: 'Data & infrastructure', items: ['PostgreSQL', 'Redis', 'MinIO', 'MQTT', 'JSON Schema', 'YAML'] },
];

export const certifications = [
  { label: 'CompTIA A+ Core 1', value: 'Completed' },
  { label: 'CompTIA A+ Core 2', value: 'In progress' },
  { label: 'AI-103', value: 'In progress' },
];

export const coursework = [
  { label: 'Artificial Intelligence', value: 'CS 450' },
  { label: 'Probability (with R simulation labs)', value: 'STATS 550' },
  { label: 'Discrete Mathematics', value: 'CS' },
];

export const direction = [
  { when: 'Now', title: 'Software engineering', text: 'Full-stack fundamentals, APIs, testing, and shipping working tools.' },
  {
    when: 'Now to 2027',
    title: 'Machine learning & AI',
    text: 'Computer vision, RAG, and LLM apps, backed by AI and probability coursework.',
  },
  { when: 'Long-term', title: 'Computational biology', text: 'Using data and models to answer biological questions.' },
];
