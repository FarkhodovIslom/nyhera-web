
import dilshod from './dilshod.jpg';

export const services = [
  {
    id: 1,
    number: '01',
    title: 'Brand Identity',
    description: 'Strategic brand development from concept to launch. We craft visual systems that communicate your values and resonate with your audience.',
    tags: ['Strategy', 'Visual Identity', 'Brand Guidelines'],
  },
  {
    id: 2,
    number: '02',
    title: 'Web Development',
    description: 'High-performance websites and web applications built with modern technologies. From landing pages to complex platforms.',
    tags: ['React', 'Next.js', 'Node.js', 'E-commerce'],
  },
  {
    id: 3,
    number: '03',
    title: 'UI/UX Design',
    description: 'User-centered design that balances aesthetics with functionality. We create interfaces that users love and businesses trust.',
    tags: ['User Research', 'Wireframing', 'Prototyping', 'Design Systems'],
  },
  {
    id: 4,
    number: '04',
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences across iOS and Android.',
    tags: ['React Native', 'Flutter', 'iOS', 'Android'],
  },
];

export const projects = [
  {
    id: 1,
    title: 'Luminary Finance',
    category: 'Brand Identity / Web',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
    color: '#6366f1',
    featured: true,
    tagline:
      'A full brand and product redesign for a next-gen investment platform — from logo system to a conversion-tuned dashboard.',
    metrics: [
      { value: '+340%', label: 'Conversion' },
      { value: '−60%', label: 'Load time' },
      { value: '4 mo', label: 'Launch to A' },
    ],
  },
  {
    id: 2,
    title: 'Esencia Studio',
    category: 'UI/UX Design',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=800&q=80',
    color: '#ec4899',
    tagline:
      'A minimal, editorial-grade portfolio for a Mexico City architecture studio. Motion-led transitions and a custom typeface pairing.',
    metrics: [
      { value: '+180%', label: 'Inbound leads' },
      { value: '4 mo', label: 'Build time' },
    ],
  },
  {
    id: 3,
    title: 'Vertex Architecture',
    category: 'Web Development',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1614851099511-773084f6911d?w=800&q=80',
    color: '#14b8a6',
    tagline:
      'A 3D-enabled web platform for an architecture firm — interactive project viewer, parametric floor plans, and a custom CMS for non-technical staff.',
    metrics: [
      { value: '−72%', label: 'Bounce rate' },
      { value: '12 wk', label: 'End-to-end' },
    ],
  },
  {
    id: 4,
    title: 'Nova Health',
    category: 'Mobile / Brand',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    color: '#f59e0b',
    tagline:
      'A telemedicine iOS app with real-time vitals, async chat with specialists, and a calm, clinical design system.',
    metrics: [
      { value: '4.8★', label: 'App Store' },
      { value: '8 wk', label: 'MVP launch' },
    ],
  },
];

export const team = [
  {
    id: 1,
    name: 'Islombek Ravshanov',
    role: 'Creative Director',
    avatar: dilshod,
    social: {
      github: '#',
      linkedin: '#',
    },
  },
  {
    id: 2,
    name: 'Dilshod Zayniddinov',
    role: 'Lead Designer',
    avatar: dilshod,
    social: {
      github: '#',
      dribbble: '#',
    },
  },
  {
    id: 3,
    name: 'Asadbek Alisherov',
    role: 'Full-Stack Developer',
    avatar: dilshod,
    social: {
      github: '#',
      linkedin: '#',
    },
  },
  {
    id: 4,
    name: 'Jaloliddin Ravshanov',
    role: 'Mobile Developer',
    avatar: dilshod,
    social: {
      twitter: '#',
      github: '#',
    },
  },
];

export const testimonials = [
  {
    id: 1,
    quote: 'Working with Nythera transformed our digital presence completely. Their attention to detail and creative vision exceeded all expectations.',
    author: 'Sarah Chen',
    role: 'CEO, Luminary Finance',
    company: 'Luminary Finance',
  },
  {
    id: 2,
    quote: 'They don\'t just build websites — they craft experiences. Our conversion rate increased by 340% after the redesign.',
    author: 'Marcus Thompson',
    role: 'Founder, Esencia Studio',
    company: 'Esencia Studio',
  },
  {
    id: 3,
    quote: 'The team brought our vision to life in ways we never imagined. Their technical expertise combined with design excellence is unmatched.',
    author: 'Elena Rodriguez',
    role: 'Director, Vertex Architecture',
    company: 'Vertex Architecture',
  },
];

export const process = [
  {
    id: 1,
    number: '01',
    title: 'Async-first',
    description:
      'A 24-hour SLA on every message. Daily async Looms, weekly live demos, decisions written down. We work across NYC, London, and Tashkent hours without burning either side out.',
  },
  {
    id: 2,
    number: '02',
    title: 'Senior-only squad',
    description:
      'No juniors, no middle management. The 4 people you meet on the discovery call are the 4 people building your product. Nothing on the invoice surprises you.',
  },
  {
    id: 3,
    number: '03',
    title: 'Sprint-delivered',
    description:
      'Fixed-price 4-week sprints. Every Friday we ship something runnable on a real URL. If a sprint misses its promise, we do not bill it.',
  },
  {
    id: 4,
    number: '04',
    title: 'Equity-friendly',
    description:
      'Open to deferred payment and equity for early-stage teams. We win when you win. Cash, equity, or a mix — we work out the structure that aligns incentives.',
  },
];

export const stats = [
  { number: '50+', label: 'Projects Delivered' },
  { number: '98%', label: 'Client Satisfaction' },
  { number: '24/7', label: 'Support Available' },
];

export const clients = [
  { name: 'Luminary', style: 'serif' },
  { name: 'ESENCIA', style: 'wide' },
  { name: 'Vertex', style: 'mono' },
  { name: 'nova/health', style: 'lower' },
  { name: 'ARKIVE', style: 'upper' },
  { name: 'Solara', style: 'italic' },
];

export const faq = [
  {
    q: 'What is your typical project timeline?',
    a: 'Most projects ship in 6–10 weeks. A focused landing page or brand sprint can land in 3–4 weeks; a full custom platform with engineering runs 10–14 weeks. We share a detailed sprint plan at kickoff with weekly milestones.',
  },
  {
    q: 'How does pricing work?',
    a: 'Projects start at $5,000 and are scoped fixed-price after a free 30-minute discovery call. We split payments 40% on kickoff, 40% at design review, 20% on launch. No hidden fees, no hourly billing.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes. We are async-first and operate across UTC+5 (Tashkent), with active clients in the US, EU, and GCC. We overlap at least 4 working hours with every timezone we serve.',
  },
  {
    q: 'What happens after launch?',
    a: 'Every project ships with 30 days of complimentary post-launch support for bug fixes and minor adjustments. We also offer monthly retainers for ongoing engineering, design iterations, and growth work.',
  },
  {
    q: 'Can we see more of your work?',
    a: 'The portfolio on this site is public-friendly. We have additional case studies under NDA that we share during discovery calls. Reach out and we will send relevant samples for your industry.',
  },
  {
    q: 'Do you sign NDAs?',
    a: 'Yes, routinely. We can countersign your standard NDA or use ours before any sensitive material is shared in the discovery phase.',
  },
];
