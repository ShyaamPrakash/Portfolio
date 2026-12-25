export type JourneyLayer = {
  index: string;
  kicker: string;
  title: string;
  detail: string;
};

// Nine captions for the nine ASCII tunnel gates. Each layer draws only on
// facts already present in the earlier chapters and curated project data.
export const journeyLayers: JourneyLayer[] = [
  {
    index: '01',
    kicker: 'THE BEGINNING',
    title: 'PSG College of Technology',
    detail: 'Integrated M.Sc. Software Systems · 2025–2030',
  },
  {
    index: '02',
    kicker: 'THE APPROACH',
    title: 'Mathematics meets software',
    detail: 'Connecting mathematical ideas with the programs we use every day.',
  },
  {
    index: '03',
    kicker: 'FUNDAMENTALS',
    title: 'CS50x',
    detail: 'C · C++ · breaking problems into smaller pieces of logic',
  },
  {
    index: '04',
    kicker: 'PRACTICE',
    title: '300 LeetCode problems',
    detail: 'Algorithms · data structures · pattern recognition',
  },
  {
    index: '05',
    kicker: 'BUILDING',
    title: 'Python · Web · SQL',
    detail: 'Turning ideas into working projects',
  },
  {
    index: '06',
    kicker: 'MACHINE LEARNING',
    title: 'House Price Estimator',
    detail: 'Comparing three models to find the most accurate price',
  },
  {
    index: '07',
    kicker: 'SYSTEMS',
    title: 'BunkMart · CanteenLedger',
    detail: 'Campus marketplace · canteen operations and persistent records',
  },
  {
    index: '08',
    kicker: 'BEYOND THE CODE',
    title: 'Class Representative',
    detail: 'Executive member · Student Research Council · working together',
  },
  {
    index: '09',
    kicker: 'LIVE PRODUCTS',
    title: 'MeowMic · Meridian',
    detail: 'A multiplayer voice game · academic tracking used by about 50 people',
  },
];
