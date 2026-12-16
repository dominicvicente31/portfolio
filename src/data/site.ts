// Site-wide settings and copy. Edit here; components read from this file.
export const site = {
  name: 'Dominic Vicente',
  title: 'Dominic Vicente — Portfolio',
  description:
    'Dominic Vicente, computer science student at San Diego State University building applied AI, from computer-vision safety pipelines to Claude-powered apps. Seeking summer 2027 SWE and ML/AI internships.',

  email: 'dominicvicente31@gmail.com', // shown on the page
  mailTo: 'dominicvicente31@gmail.com', // where the contact form delivers
  github: 'dominicvicente31',
  linkedin: 'https://www.linkedin.com/in/dominic-vicente-b5852827a/',
  resumePdf: '/Dominic-Vicente-Resume.pdf',

  status: 'Seeking summer 2027 SWE & ML/AI internships',
  facts: [
    { label: 'School', value: 'San Diego State University' },
    { label: 'Major', value: 'Computer Science, B.S.' },
    { label: 'Graduating', value: 'May 2028' },
    { label: 'Based in', value: 'San Diego, CA' },
  ],
};

export const nav = [
  { href: '#resume', label: 'Resume' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact', cta: true },
];
