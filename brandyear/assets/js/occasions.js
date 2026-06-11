// occasions.js — the 12 template definitions.
// Each occasion is a designed layout with VARIABLE SLOTS (logo, brand name, accent colour).
// One definition serves every user; the output is unique because the branding is theirs.
// To add a 13th occasion later: add an object here. Nothing else needs to change.

export const OCCASIONS = [
  { id:'newyear',     m:'January',   name:'New Year',            head:'Happy New Year',       greet:"Here's to a brilliant year ahead",   base:'#3a86ff', bg:['#10162e','#1b1233'], motif:'fireworks',
    desc:'Kick off the year with a celebratory post — your logo framed by fireworks in your brand colour.' },
  { id:'valentine',   m:'February',  name:"Valentine's Day",     head:"Happy Valentine's",    greet:'Sharing the love with you',          base:'#ff5d8f', bg:['#2a0f1c','#3a1426'], motif:'hearts',
    desc:'A warm seasonal greeting for customers, with soft hearts and your brand front and centre.' },
  { id:'holi',        m:'March',     name:'Holi',                head:'Happy Holi',           greet:'A splash of colour to your day',     base:'#e84393', bg:['#1c1330','#2d1640'], motif:'holi',
    desc:"India's festival of colour — powder splashes in vivid tones around your logo." },
  { id:'spring',      m:'April',     name:'Spring / Ugadi',      head:"Season's Greetings",   greet:'New beginnings, fresh growth',       base:'#2ecc71', bg:['#0f2418','#143020'], motif:'leaves',
    desc:'Mark the spring festivals and the new financial year with a fresh, leafy creative.' },
  { id:'summer',      m:'May',       name:'Summer Sale',         head:'Summer Specials',      greet:'Cool offers, hot season',            base:'#ff9f1c', bg:['#2a1604','#3a1f06'], motif:'sun',
    desc:'A ready-made promo creative for summer offers — sun-warm tones and bold space for your name.' },
  { id:'monsoon',     m:'June',      name:'Monsoon',             head:'Monsoon Vibes',        greet:'Rainy-day greetings from us',        base:'#48cae4', bg:['#0b1a26','#0f2435'], motif:'rain',
    desc:'Lean into the rains with a cool, fresh post your audience will recognise instantly.' },
  { id:'friendship',  m:'July',      name:'Friendship Day',      head:'Happy Friendship Day', greet:'Grateful for every one of you',      base:'#ffd166', bg:['#241a06','#332509'], motif:'rings',
    desc:'Thank your community with a friendly, warm creative built around your brand mark.' },
  { id:'independence',m:'August',    name:'Independence Day',    head:'Happy Independence Day',greet:'Proud to serve you',                base:'#138808', bg:['#0d1f10','#14130a'], motif:'tricolor',
    desc:"India's tricolour and the Ashoka Chakra framing your logo for the 15th of August." },
  { id:'ganesh',      m:'September', name:'Ganesh Chaturthi',    head:'Ganpati Bappa Morya',  greet:'Blessings to you and yours',         base:'#f4a261', bg:['#2a160a','#3a1f0d'], motif:'floral',
    desc:'A devotional floral motif (pookalam-style) surrounding your brand for the festival.' },
  { id:'navratri',    m:'October',   name:'Navratri / Dussehra', head:'Happy Navratri',       greet:'Nine nights of joy',                 base:'#e63946', bg:['#260b14','#33101b'], motif:'mandala',
    desc:'Vibrant garba energy — a layered mandala in your accent colour around your logo.' },
  { id:'diwali',      m:'November',  name:'Diwali',              head:'Happy Diwali',         greet:'Wishing you light & prosperity',     base:'#e8a13a', bg:['#1a0f1f','#2b1414'], motif:'diya',
    desc:'The big one — diyas, a mandala ring, and your brand glowing at the centre.' },
  { id:'christmas',   m:'December',  name:'Christmas',           head:'Merry Christmas',      greet:'Warm wishes this season',            base:'#e63946', bg:['#0b1a14','#0f241a'], motif:'snow',
    desc:'Round off the year with a festive, snowy creative carrying your branding.' }
];
