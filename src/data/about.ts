// Content for the full-screen "About me" panel (components/AboutPanel.astro).
// To show a photo, add src/assets/profile.jpg (or .png/.webp); initials are used until then.
export const about = {
  // TODO(content): review and make these your own words
  bio: [
    "I'm a computer science student at San Diego State University who likes building software that has to hold up outside the screen: on a construction site, in a classroom, or at a city permit office.",
    "The projects I'm proudest of are ones where being wrong has a real cost, which is why I care so much about measuring, testing, and keeping people in the loop. Longer term, I want to point those skills at biology, using data and models to answer questions about living systems.",
  ],
  facts: [
    { label: 'Based in', value: 'San Diego, CA' },
    { label: 'Studying', value: 'Computer science at SDSU, Class of 2028' },
    { label: 'Focus', value: 'Applied AI and computational biology' },
    { label: 'Looking for', value: 'Summer 2027 SWE and ML/AI internships' },
  ],
  now: [
    'Finishing my third year of computer science at SDSU.',
    'Learning C++ and studying for CompTIA A+ Core 2 and AI-103.',
    'Going to SDSU AI Club meetings and workshops.',
    'Looking for a summer 2027 software engineering or ML/AI internship.',
  ],
  // Shown as "Outside of code" in the About panel; the block is hidden while empty.
  interests: [
    { name: 'Climbing', detail: "Climbing for almost a year, mostly indoors. I'm sending V4–V5." },
    { name: 'Snowboarding', detail: 'Riding for over 10 years. I used to compete.' },
    { name: 'TV shows', detail: 'My favorites are Dexter, The Simpsons, and Better Call Saul.' },
    { name: 'Anime', detail: 'My favorites are Code Geass, Neon Genesis Evangelion, and Mushoku Tensei.' },
    { name: 'Movies', detail: 'My favorite movie of all time is Baby Driver.' },
  ],
};
