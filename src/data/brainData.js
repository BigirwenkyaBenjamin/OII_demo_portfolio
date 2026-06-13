// Node positions are in a 520x520 viewBox
export const NODES = [
  {
    id: 'about',
    label: 'ABOUT',
    cx: 260, cy: 80,
    r: 14, ringR: 22,
    color: 'cyan',
    connectedTraces: ['t1','t7','t8','t21','t22'],
  },
  {
    id: 'coding',
    label: 'CODING',
    cx: 400, cy: 200,
    r: 12, ringR: 20,
    color: 'cyan',
    connectedTraces: ['t4','t8','t10','t27','t28'],
  },
  {
    id: 'science',
    label: 'CS',
    cx: 375, cy: 260,
    r: 10, ringR: 18,
    color: 'amber',
    connectedTraces: ['t14','t17','t20'],
  },
  {
    id: 'writing',
    label: 'WRITING',
    cx: 120, cy: 200,
    r: 12, ringR: 20,
    color: 'cyan',
    connectedTraces: ['t3','t7','t9','t25','t26'],
  },
  {
    id: 'photo',
    label: 'PHOTO',
    cx: 145, cy: 260,
    r: 10, ringR: 18,
    color: 'amber',
    connectedTraces: ['t13','t16','t20'],
  },
  {
    id: 'resume',
    label: 'RÉSUMÉ',
    cx: 400, cy: 340,
    r: 11, ringR: 19,
    color: 'cyan',
    connectedTraces: ['t6','t10','t12','t30'],
  },
  {
    id: 'contact',
    label: 'CONTACT',
    cx: 260, cy: 440,
    r: 12, ringR: 20,
    color: 'amber',
    connectedTraces: ['t2','t11','t12'],
    labelBelow: true,
  },
  // satellite node (writing sub)
  {
    id: 'writing',
    label: null,
    cx: 120, cy: 340,
    r: 8, ringR: 15,
    color: 'cyan',
    connectedTraces: ['t5','t9','t11'],
    satellite: true,
  },
];

export const TRACES = [
  // Outer spurs
  { id: 't1',  d: 'M260 80 L260 50' },
  { id: 't2',  d: 'M260 440 L260 470' },
  { id: 't3',  d: 'M120 200 L70 185' },
  { id: 't4',  d: 'M400 200 L450 185' },
  { id: 't5',  d: 'M120 340 L80 360' },
  { id: 't6',  d: 'M400 340 L440 355' },
  // Outer ring arcs
  { id: 't7',  d: 'M260 80 Q180 130 120 200' },
  { id: 't8',  d: 'M260 80 Q340 130 400 200' },
  { id: 't9',  d: 'M120 200 L145 260 L120 340' },
  { id: 't10', d: 'M400 200 L375 260 L400 340' },
  { id: 't11', d: 'M120 340 Q180 400 260 440' },
  { id: 't12', d: 'M400 340 Q320 400 260 440' },
  // Inner cross
  { id: 't13', d: 'M145 260 L260 220' },
  { id: 't14', d: 'M375 260 L260 220' },
  { id: 't15', d: 'M260 220 L260 300' },
  { id: 't16', d: 'M145 260 Q200 280 260 300' },
  { id: 't17', d: 'M375 260 Q320 280 260 300' },
  // Center grid
  { id: 't18', d: 'M220 220 L220 300' },
  { id: 't19', d: 'M300 220 L300 300' },
  { id: 't20', d: 'M220 260 L300 260' },
  // Doodle squiggles
  { id: 't21', d: 'M260 80 Q255 110 240 120 Q225 130 220 150' },
  { id: 't22', d: 'M260 80 Q265 110 280 120 Q295 130 300 150' },
  { id: 't23', d: 'M120 340 L160 360 Q180 370 200 380' },
  { id: 't24', d: 'M400 340 L360 360 Q340 370 320 380' },
  // Bus traces
  { id: 't25', d: 'M210 200 L210 180' },
  { id: 't26', d: 'M220 200 L220 180' },
  { id: 't27', d: 'M300 200 L300 180' },
  { id: 't28', d: 'M310 200 L310 180' },
  { id: 't29', d: 'M210 320 L210 340' },
  { id: 't30', d: 'M310 320 L310 340' },
];
