// Sheryians Coding School ke courses ka data.
// library: 'vgpu' = Frontend (blue), 'motion' = Backend (purple)
// hue: 0 = blue tint, 1 = purple tint (liquid ka rang)
// code: card par chhota sa tag line (duration / mode)

export type CardLibrary = 'vgpu' | 'motion';

export interface CardData {
  readonly id: string;
  readonly library: CardLibrary;
  readonly title: string;
  readonly line: string;
  readonly detail: string;
  readonly code: string;
  readonly hue: number;
}

export const CARDS: readonly CardData[] = [
  {
    id: 'html-css',
    library: 'vgpu',
    title: 'HTML & CSS',
    line: 'Web ki buniyad: pages banana aur unhe khoobsurat dikhana.',
    detail:
      'Semantic HTML, Flexbox, Grid aur responsive design seekhein. Har lesson ke baad ek chhota project banayein jo browser mein chal sake.',
    code: '4 weeks · Online & Offline',
    hue: 0,
  },
  {
    id: 'javascript',
    library: 'vgpu',
    title: 'JavaScript',
    line: 'Pages ko interactive banayein, logic aur DOM ke saath.',
    detail:
      'Variables, functions, arrays, objects, DOM manipulation aur async JavaScript. Mini games aur forms jaise projects se practice karein.',
    code: '6 weeks · Online & Offline',
    hue: 0,
  },
  {
    id: 'react',
    library: 'vgpu',
    title: 'React',
    line: 'Modern UI banayein jo components se bani hon aur fast chalen.',
    detail:
      'Components, props, state, hooks aur routing. Is course mein aap ek complete single page app banayenge aur GSAP ya Motion se animations bhi lagayenge.',
    code: '8 weeks · Online & Offline',
    hue: 0,
  },
  {
    id: 'frontend-bootcamp',
    library: 'vgpu',
    title: 'Frontend Bootcamp',
    line: 'HTML se React tak sab kuch, job ke liye tayyar hone ke liye.',
    detail:
      'Intensive bootcamp jisme HTML, CSS, JavaScript aur React shamil hain. Har hafte live mentoring aur portfolio ke liye projects milenge.',
    code: '16 weeks · Bootcamp',
    hue: 0,
  },
  {
    id: 'node-express',
    library: 'motion',
    title: 'Node & Express',
    line: 'Server banayein jo APIs serve kare aur data handle kare.',
    detail:
      'Node.js ki basics, Express routing, middleware, aur REST APIs. Authentication aur error handling bhi seekhenge.',
    code: '6 weeks · Online & Offline',
    hue: 1,
  },
  {
    id: 'database',
    library: 'motion',
    title: 'Database',
    line: 'Data ko save, search aur update karna seekhein.',
    detail:
      'SQL aur NoSQL ki basics, PostgreSQL aur MongoDB ke saath CRUD operations. Schema design aur queries par bhi kaam hoga.',
    code: '4 weeks · Online',
    hue: 1,
  },
  {
    id: 'full-stack',
    library: 'motion',
    title: 'Full Stack',
    line: 'Frontend aur backend ko jod kar mukammal web app banayein.',
    detail:
      'React frontend, Express backend aur database ko ek saath jodna. Course ke aakhir mein aap ek live project deploy karenge.',
    code: '12 weeks · Bootcamp',
    hue: 1,
  },
  {
    id: 'career',
    library: 'motion',
    title: 'Career Support',
    line: 'Resume, LinkedIn aur interview ki tayyari mein madad.',
    detail:
      'Resume review, mock interviews aur portfolio feedback. Industry experts se sawaal-jawab ka session bhi hoga.',
    code: 'Free with every course',
    hue: 1,
  },
];

export const CARD_BY_ID: ReadonlyMap<string, CardData> = new Map(CARDS.map((card) => [card.id, card]));