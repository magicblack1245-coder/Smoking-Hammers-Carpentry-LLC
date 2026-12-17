import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Facebook,
  Hammer,
  Mail,
  MapPin,
  Menu,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';

type PageKey = 'home' | 'about' | 'services' | 'projects' | 'areas' | 'contact' | 'privacy';

type ReactNode = import('react').ReactNode;
type ServiceKey = 'Decks' | 'Tile' | 'Drywall' | 'Flooring' | 'Windows & Doors' | 'Renovations';

type ImageAsset = {
  src: string;
  alt: string;
};

type Project = ImageAsset & {
  title: string;
  category: ServiceKey;
  description: string;
};

const logo = '/logo-transparent.png';
const images = {
  deck: {
    src: 'https://images.pexels.com/photos/41511180/pexels-photo-41511180.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Covered wooden porch and outdoor living area',
  },
  carpenter: {
    src: 'https://images.pexels.com/photos/17419794/pexels-photo-17419794.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Carpenter measuring a wooden surface',
  },
  tile: {
    src: 'https://images.pexels.com/photos/8583529/pexels-photo-8583529.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Clean modern bathroom with tile work',
  },
  flooring: {
    src: 'https://images.pexels.com/photos/3958953/pexels-photo-3958953.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Bright room with finished hardwood flooring',
  },
  windows: {
    src: 'https://images.pexels.com/photos/5691550/pexels-photo-5691550.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Worker fitting a window during a renovation',
  },
  renovation: {
    src: 'https://images.pexels.com/photos/41511179/pexels-photo-41511179.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Modern renovated living room with wood flooring',
  },
};

const projects: Project[] = [
  { ...images.deck, title: 'Outdoor Living', category: 'Decks', description: 'Thoughtful exterior carpentry for more time outside.' },
  { ...images.tile, title: 'Clean Tile Finishes', category: 'Tile', description: 'Practical, polished surfaces built for everyday life.' },
  { ...images.flooring, title: 'Warm Interior Floors', category: 'Flooring', description: 'A strong foundation for refreshed residential spaces.' },
  { ...images.windows, title: 'Window Improvements', category: 'Windows & Doors', description: 'Careful installation work that helps a home feel finished.' },
  { ...images.renovation, title: 'Whole-Room Refresh', category: 'Renovations', description: 'Coordinated improvements with a clear, clean result.' },
  { ...images.carpenter, title: 'Measured Details', category: 'Drywall', description: 'Preparation and finishing work where the details matter.' },
];

const serviceDetails: Record<ServiceKey, { eyebrow: string; title: string; description: string; image: ImageAsset; bullets: string[] }> = {
  Decks: {
    eyebrow: '01 / exterior carpentry',
    title: 'Build more room for living outside.',
    description: 'Create a welcoming outdoor space with deck construction and improvements shaped around your home, your routines, and the Northern New Hampshire seasons.',
    image: images.deck,
    bullets: ['Outdoor living spaces', 'Deck construction', 'Deck improvements', 'Functional residential carpentry'],
  },
  Tile: {
    eyebrow: '02 / interior surfaces',
    title: 'Tile work with a clean, lasting finish.',
    description: 'Refresh bathrooms, kitchens, and living spaces with carefully planned tile work that brings structure, texture, and a polished feel to the room.',
    image: images.tile,
    bullets: ['Floor tile', 'Bathroom tile', 'Kitchen tile', 'Clean interior finishes'],
  },
  Drywall: {
    eyebrow: '03 / walls & ceilings',
    title: 'Smooth surfaces make a room feel complete.',
    description: 'From new drywall to repairs and finishing, careful surface preparation creates the quiet foundation for a beautiful interior.',
    image: images.carpenter,
    bullets: ['Drywall installation', 'Drywall repairs', 'Surface preparation', 'Finishing work'],
  },
  Flooring: {
    eyebrow: '04 / interior improvements',
    title: 'A better floor changes the whole room.',
    description: 'Improve the way your home looks and feels with flooring work that balances practical performance and a finished appearance.',
    image: images.flooring,
    bullets: ['Flooring installation', 'Interior floor upgrades', 'Residential flooring improvements', 'Finished floor appearance'],
  },
  'Windows & Doors': {
    eyebrow: '05 / functional upgrades',
    title: 'Small openings. Big difference.',
    description: 'Make a home feel more complete with window and door installation or replacement projects that improve both function and visual character.',
    image: images.windows,
    bullets: ['Window installation', 'Door installation', 'Replacement projects', 'Interior and exterior improvements'],
  },
  Renovations: {
    eyebrow: '06 / home improvement',
    title: 'Bring the pieces of your project together.',
    description: 'Whether it is a focused room update or a broader home improvement project, we bring a practical, detail-minded approach to the work.',
    image: images.renovation,
    bullets: ['Interior improvements', 'Room renovations', 'Residential upgrades', 'Carpentry-related improvements'],
  },
};

const faqItems = [
  { question: 'What areas do you serve?', answer: 'Smoking Hammers Carpentry serves homeowners throughout Northern New Hampshire. Contact us with your property location and we can confirm availability.' },
  { question: 'How do I request an estimate?', answer: 'Use the estimate form on the Contact page or call +1 603-991-8225. Share a little about the project and the best way to reach you.' },
  { question: 'Can I send project photos?', answer: 'Yes. Photos can be included with your estimate request to help us understand the space before we speak.' },
  { question: 'Do you take on smaller improvements?', answer: 'Services range from focused repairs and improvements to larger residential renovation work. Tell us what you have in mind so we can discuss the best next step.' },
];

const serviceKeys = Object.keys(serviceDetails) as ServiceKey[];

function getPageFromPath(pathname: string): PageKey {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  if (cleanPath === '/') return 'home';
  if (cleanPath === '/about') return 'about';
  if (cleanPath === '/services') return 'services';
  if (cleanPath === '/projects') return 'projects';
  if (cleanPath === '/service-areas') return 'areas';
  if (cleanPath === '/contact') return 'contact';
  if (cleanPath === '/privacy-policy') return 'privacy';
  return 'home';
}

function pathForPage(page: PageKey): string {
  return page === 'home' ? '/' : `/${page === 'areas' ? 'service-areas' : page === 'privacy' ? 'privacy-policy' : page}`;
}

function useNavigate() {
  return (page: PageKey, hash?: string) => {
    const nextPath = `${pathForPage(page)}${hash ? `#${hash}` : ''}`;
    window.history.pushState({}, '', nextPath);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
}

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`brand-mark ${compact ? 'brand-mark--compact' : ''}`}>
      <img src={logo} alt="Smoking Hammers Carpentry logo" />
      {!compact && <span className="brand-text">SMOKING HAMMERS <em>CARPENTRY, LLC</em></span>}
    </div>
  );
}

function Header({ page }: { page: PageKey }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const links: { label: string; page: PageKey }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About us', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Projects', page: 'projects' },
    { label: 'Service areas', page: 'areas' },
  ];

  const go = (nextPage: PageKey) => {
    setOpen(false);
    navigate(nextPage);
  };

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container header-inner">
        <button className="brand-button" onClick={() => go('home')} aria-label="Go to homepage"><BrandMark /></button>
        <nav className={`main-nav ${open ? 'main-nav--open' : ''}`} aria-label="Main navigation">
          {links.map((link) => <button key={link.page} className={page === link.page ? 'active' : ''} onClick={() => go(link.page)}>{link.label}</button>)}
          <button className="nav-mobile-cta" onClick={() => go('contact')}>Free estimate <ArrowUpRight size={16} /></button>
        </nav>
        <button className="header-cta" onClick={() => go('contact')}>Free estimate <ArrowUpRight size={16} /></button>
        <button className="menu-toggle" onClick={() => setOpen((current) => !current)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}

function Footer({ navigate }: { navigate: (page: PageKey) => void }) {
  return (
    <footer className="site-footer">
      <div className="footer-glow" />
      <div className="container footer-top">
        <div className="footer-intro">
          <BrandMark compact />
          <p>Thoughtful carpentry and home improvement for the places you call home.</p>
          <a className="social-link" href="https://www.facebook.com/share/1CZEL6ygvz/" target="_blank" rel="noreferrer"><Facebook size={16} /> Follow along on Facebook <ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-col"><h3>Explore</h3><button onClick={() => navigate('about')}>About us</button><button onClick={() => navigate('services')}>Services</button><button onClick={() => navigate('projects')}>Projects</button><button onClick={() => navigate('areas')}>Service areas</button></div>
        <div className="footer-col"><h3>Services</h3>{serviceKeys.slice(0, 4).map((service) => <button key={service} onClick={() => navigate('services')}>{service}</button>)}</div>
        <div className="footer-col footer-contact"><h3>Contact</h3><a href="tel:+16039918225"><Phone size={15} /> +1 603-991-8225</a><a href="mailto:cverret09@gmail.com"><Mail size={15} /> cverret09@gmail.com</a><span><MapPin size={15} /> Cottage Street, 03561, NH</span></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Smoking Hammers Carpentry, LLC</span><button onClick={() => navigate('privacy')}>Privacy policy</button><a className="vizentra-credit" href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions</a></div>
    </footer>
  );
}

function Loader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 100 : 1900);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;
  return <div className="page-loader" role="status" aria-label="Loading Smoking Hammers Carpentry"><div className="loader-emblem"><div className="loader-ring" /><Hammer size={30} strokeWidth={1.5} /></div><div className="loader-name">SMOKING HAMMERS <span>CARPENTRY, LLC</span></div><div className="loader-rule"><span /></div><p>CRAFTED WITH CARE IN NEW HAMPSHIRE</p></div>;
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 550);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return show ? <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUpRight size={18} /></button> : null;
}

function ScrollRevealLayer() {
  useEffect(() => {
    const selector = 'main > section:not(.hero-section), .service-detail-row, .gallery-card, .expect-grid > div, .approach-list article, .values-row > div, .contact-links a, .location-details > div, .site-footer';
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (!elements.length) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      element.style.setProperty('--reveal-delay', `${Math.min((index % 4) * 70, 210)}ms`);
    });
    if (reducedMotion) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px' });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  return null;
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const updateProgress = () => {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);
  return <div className="scroll-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>;
}

function SectionHeading({ eyebrow, title, text, light = false }: { eyebrow: string; title: ReactNode; text?: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'section-heading--light' : ''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function Button({ children, onClick, secondary = false }: { children: ReactNode; onClick: () => void; secondary?: boolean }) {
  return <button className={`button ${secondary ? 'button--secondary' : ''}`} onClick={onClick}>{children}<ArrowUpRight size={16} /></button>;
}

function PageIntro({ eyebrow, title, text, image }: { eyebrow: string; title: string; text: string; image: ImageAsset }) {
  return <section className="page-intro"><div className="container page-intro-inner"><div className="page-intro-copy"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{text}</p></div><div className="page-intro-image"><img src={image.src} alt={image.alt} /><div className="intro-stamp"><Hammer size={17} /><span>Since every detail<br />matters.</span></div></div></div></section>;
}

function CtaBand({ navigate }: { navigate: (page: PageKey) => void }) {
  return <section className="cta-band"><div className="container cta-band-inner"><div><span className="eyebrow">Start with a conversation</span><h2>Let’s build something<br /><em>great</em> together.</h2></div><div className="cta-actions"><p>Tell us what you’re imagining for your home.</p><Button onClick={() => navigate('contact')}>Request an estimate</Button></div></div></section>;
}

function Faq({ items = faqItems }: { items?: { question: string; answer: string }[] }) {
  const [active, setActive] = useState<number | null>(0);
  return <section className="faq-section"><div className="container faq-layout"><SectionHeading eyebrow="Good to know" title="Questions, answered." text="A few helpful details before we get started." /><div className="faq-list">{items.map((item, index) => <div className={`faq-item ${active === index ? 'faq-item--active' : ''}`} key={item.question}><button onClick={() => setActive(active === index ? null : index)} aria-expanded={active === index}><span>{item.question}</span><ChevronDown size={18} /></button>{active === index && <p>{item.answer}</p>}</div>)}</div></div></section>;
}

function Home({ navigate }: { navigate: (page: PageKey) => void }) {
  const [activeProject, setActiveProject] = useState(0);
  const heroProject = projects[activeProject];
  return <>
    <main>
      <section className="hero-section">
        <div className="hero-grain" /><div className="hero-orbit hero-orbit--one" /><div className="hero-orbit hero-orbit--two" />
        <div className="container hero-grid"><div className="hero-copy"><span className="eyebrow eyebrow--light">Northern New Hampshire / Residential craft</span><h1>Built for the way <em>you live.</em></h1><p>Decks, tile, drywall, flooring, windows, doors, and renovations — thoughtful improvements made around your home.</p><div className="hero-actions"><Button onClick={() => navigate('contact')}>Request a free estimate</Button><Button secondary onClick={() => navigate('services')}>Explore services</Button></div><a className="hero-phone" href="tel:+16039918225"><span className="phone-icon"><Phone size={17} /></span><span><small>Talk through your project</small>+1 603-991-8225</span></a></div><div className="hero-visual"><div className="hero-image-frame"><img src={images.deck.src} alt={images.deck.alt} /><div className="hero-image-label"><span>01</span><span>Outdoor living<br />crafted well.</span></div></div><div className="hero-floating-card"><Ruler size={19} /><span>Measured<br /><strong>with care</strong></span></div><div className="hero-coordinate">44° 16' N<br /><span>New Hampshire</span></div></div></div>
        <div className="hero-bottom"><span>Scroll to explore</span><div className="hero-line" /><span>01 — 06</span></div>
      </section>
      <section className="intro-section"><div className="container intro-grid"><div className="intro-number">01 <span>/ 06</span></div><div><SectionHeading eyebrow="A better kind of building" title={<>The work is in<br /><em>the details.</em></>} text="Your home should feel considered from every angle. We bring a practical, detail-minded approach to residential carpentry and home improvement throughout Northern New Hampshire." /><Button onClick={() => navigate('about')} secondary>Meet the approach</Button></div><div className="intro-aside"><div className="line-mark" /><p>Honest work.<br /><strong>Clear communication.</strong><br />A finish that feels like you.</p></div></div></section>
      <section className="services-preview"><div className="container"><SectionHeading eyebrow="What we do" title="Room to make<br /><em>life better.</em>" text="Focused improvements or a bigger vision — start where your home needs it most." /><div className="service-cards">{serviceKeys.map((service, index) => <button className="service-card" key={service} onClick={() => navigate('services')}><span className="service-number">0{index + 1}</span><img src={serviceDetails[service].image.src} alt={serviceDetails[service].image.alt} loading="lazy" /><div className="service-card-overlay" /><div className="service-card-content"><h3>{service}</h3><span>Explore <ArrowUpRight size={16} /></span></div></button>)}</div></div></section>
      <section className="feature-section"><div className="container feature-grid"><div className="feature-image-wrap"><img src={images.carpenter.src} alt={images.carpenter.alt} loading="lazy" /><div className="feature-image-note">Craft is<br /><strong>care in action.</strong></div></div><div className="feature-copy"><SectionHeading eyebrow="Why Smoking Hammers" title="A steady hand for the big picture." text="From the first conversation to the final detail, we keep the work thoughtful, practical, and centered around your home." /><ul className="check-list"><li><Check size={16} /> Quality workmanship</li><li><Check size={16} /> Attention to detail</li><li><Check size={16} /> Residential improvement solutions</li><li><Check size={16} /> A professional project approach</li></ul><Button onClick={() => navigate('about')}>Why choose us</Button></div></div></section>
      <section className="project-preview"><div className="container"><div className="project-preview-head"><SectionHeading eyebrow="Selected work / visual reference" title="Made to feel like home." text="A glimpse at the kinds of spaces we help shape. Replaceable project imagery keeps the focus on your future project." /><Button onClick={() => navigate('projects')} secondary>View all projects</Button></div><div className="project-showcase"><div className="project-showcase-image"><img src={heroProject.src} alt={heroProject.alt} /><div className="project-showcase-caption"><span>0{activeProject + 1} / 06</span><strong>{heroProject.title}</strong><small>{heroProject.category}</small></div></div><div className="project-selector">{projects.map((project, index) => <button className={activeProject === index ? 'selected' : ''} key={project.title} onClick={() => setActiveProject(index)}><span>0{index + 1}</span>{project.title}<ArrowRight size={15} /></button>)}</div></div></div></section>
      <section className="service-area-strip"><div className="container service-area-inner"><div><span className="eyebrow">Rooted here</span><h2>Proudly serving<br /><em>Northern New Hampshire.</em></h2></div><div><p>From Cottage Street to the surrounding region, we help homeowners make their spaces work better and feel more like their own.</p><Button onClick={() => navigate('areas')} secondary>See our service area</Button></div></div></section>
      <section className="expect-section"><div className="container"><SectionHeading eyebrow="A note from us" title="No shortcuts. No guesswork." text="Just clear conversations, careful work, and a result you can feel good about coming home to." /><div className="expect-grid"><div><Sparkles size={22} /><h3>Thoughtful</h3><p>Every project starts with understanding how your home needs to work.</p></div><div><ShieldCheck size={22} /><h3>Reliable</h3><p>We keep communication straightforward from first call to final walkthrough.</p></div><div><Hammer size={22} /><h3>Crafted</h3><p>Details are not decoration — they are what make a space feel finished.</p></div></div></div></section>
      <Faq />
      <CtaBand navigate={navigate} />
    </main>
  </>;
}

function About({ navigate }: { navigate: (page: PageKey) => void }) {
  return <main><PageIntro eyebrow="About the work" title="Craftsmanship that makes a difference." text="Smoking Hammers Carpentry, LLC provides carpentry and home improvement services throughout Northern New Hampshire. We focus on quality workmanship, clear communication, and helping homeowners improve the spaces they live in." image={images.carpenter} /><section className="about-story"><div className="container about-story-grid"><div className="about-story-image"><img src={images.renovation.src} alt={images.renovation.alt} /><span>Built around<br /><em>your home.</em></span></div><div className="about-story-copy"><SectionHeading eyebrow="Our approach" title="The right work starts with listening." text="A good project is not just about what changes. It is about understanding what matters to you, making practical decisions, and leaving the space better than we found it." /><div className="approach-list"><article><span>01</span><div><h3>Quality workmanship</h3><p>Careful work, clean finishes, and attention to the details that make a project hold together.</p></div></article><article><span>02</span><div><h3>Practical solutions</h3><p>Improvements shaped around real routines, real homes, and the way you want to use your space.</p></div></article><article><span>03</span><div><h3>Customer-focused service</h3><p>Clear communication and a shared understanding of what success looks like for your home.</p></div></article></div><Button onClick={() => navigate('services')}>Explore our services</Button></div></div></section><section className="about-values"><div className="container about-values-inner"><SectionHeading eyebrow="What guides us" title="Built with intention." light /><div className="values-row"><div><span>01</span><h3>Respect the space</h3><p>Your home is personal. The work should reflect that.</p></div><div><span>02</span><h3>Stay curious</h3><p>Every project brings a new detail worth solving well.</p></div><div><span>03</span><h3>Leave it better</h3><p>Good craftsmanship should be felt long after the work is done.</p></div></div></div></section><Faq items={faqItems.slice(0, 3)} /><CtaBand navigate={navigate} /></main>;
}

function Services({ navigate }: { navigate: (page: PageKey) => void }) {
  return <main><PageIntro eyebrow="Services / six ways to improve home" title="Make room for better living." text="From the first surface to the final detail, we bring a calm, considered approach to residential carpentry and home improvement." image={images.tile} /><section className="services-detail"><div className="container">{serviceKeys.map((service, index) => { const item = serviceDetails[service]; const reversed = index % 2 === 1; return <article className={`service-detail-row ${reversed ? 'service-detail-row--reverse' : ''}`} id={service.toLowerCase().replace(/ /g, '-')} key={service}><div className="service-detail-image"><img src={item.image.src} alt={item.image.alt} loading="lazy" /><span>0{index + 1}</span></div><div className="service-detail-copy"><span className="eyebrow">{item.eyebrow}</span><h2>{item.title}</h2><p>{item.description}</p><ul className="detail-bullets">{item.bullets.map((bullet) => <li key={bullet}><Check size={15} />{bullet}</li>)}</ul><button className="text-link" onClick={() => navigate('contact')}>Request a project estimate <ArrowUpRight size={16} /></button></div></article>; })}</div></section><CtaBand navigate={navigate} /></main>;
}

function Projects({ navigate }: { navigate: (page: PageKey) => void }) {
  const [filter, setFilter] = useState<'All' | ServiceKey>('All');
  const [selected, setSelected] = useState<Project | null>(null);
  const categories: ('All' | ServiceKey)[] = ['All', ...serviceKeys];
  const visibleProjects = useMemo(() => filter === 'All' ? projects : projects.filter((project) => project.category === filter), [filter]);
  return <main><PageIntro eyebrow="Projects / visual reference" title="Our work. Your inspiration." text="Explore the kinds of craftsmanship, details, and home improvements that can bring residential spaces to life." image={images.flooring} /><section className="gallery-section"><div className="container"><div className="gallery-toolbar"><div><span className="eyebrow">A considered collection</span><p>Project imagery is a visual starting point and can be replaced with your completed work.</p></div><div className="filter-list">{categories.map((category) => <button className={filter === category ? 'selected' : ''} onClick={() => setFilter(category)} key={category}>{category}</button>)}</div></div><div className="gallery-grid">{visibleProjects.map((project, index) => <button className={`gallery-card gallery-card--${index % 3}`} key={project.title} onClick={() => setSelected(project)}><img src={project.src} alt={project.alt} loading="lazy" /><div className="gallery-card-overlay"><span>{project.category}</span><strong>{project.title}</strong><small>{project.description}</small></div></button>)}</div></div></section><section className="gallery-note"><div className="container gallery-note-inner"><div className="gallery-note-icon"><Hammer size={26} /></div><div><span className="eyebrow">Your project belongs here</span><h2>Have a space in mind?</h2><p>Start a conversation and tell us what you are hoping to improve.</p></div><Button onClick={() => navigate('contact')}>Start your estimate</Button></div></section>{selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}><div className="lightbox-card" onClick={(event) => event.stopPropagation()}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close project preview"><X size={20} /></button><img src={selected.src} alt={selected.alt} /><div><span className="eyebrow">{selected.category}</span><h2>{selected.title}</h2><p>{selected.description}</p></div></div></div>}</main>;
}

function Areas({ navigate }: { navigate: (page: PageKey) => void }) {
  return <main><PageIntro eyebrow="Service areas / Northern New Hampshire" title="Good work, close to home." text="Smoking Hammers Carpentry, LLC serves homeowners throughout Northern New Hampshire with carpentry, flooring, tile, drywall, window and door, and renovation services." image={images.deck} /><section className="area-detail"><div className="container area-detail-grid"><div className="map-card"><div className="map-grid" /><div className="map-pin"><MapPin size={25} /></div><div className="map-label"><strong>Northern New Hampshire</strong><span>Service area</span></div><div className="map-coordinates">44° 16' N<br />71° 41' W</div></div><div className="area-copy"><SectionHeading eyebrow="Where we work" title="Rooted in the North Country." text="We are based at Cottage Street, 03561, New Hampshire, and serve homeowners throughout Northern New Hampshire. Not sure if your property is within our service area? Contact us to confirm availability." /><div className="location-details"><div><MapPin size={18} /><span><strong>Location</strong>Cottage Street<br />03561, New Hampshire</span></div><div><Phone size={18} /><span><strong>Call to confirm</strong><a href="tel:+16039918225">+1 603-991-8225</a></span></div></div><Button onClick={() => navigate('contact')}>Ask about your project</Button></div></div></section><section className="area-strip"><div className="container area-strip-inner"><div><span className="eyebrow">A local conversation</span><h2>Not sure if we serve<br /><em>your address?</em></h2></div><div><p>Share your property location with us and we’ll confirm availability before you get started.</p><a className="text-link" href="mailto:cverret09@gmail.com">Email the team <ArrowUpRight size={16} /></a></div></div></section><Faq items={faqItems.slice(0, 2)} /><CtaBand navigate={navigate} /></main>;
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); const data = new FormData(event.currentTarget); const body = ['Name: ' + data.get('name'), 'Phone: ' + data.get('phone'), 'Email: ' + data.get('email'), 'Property location / ZIP: ' + data.get('location'), 'Service: ' + data.get('service'), 'Preferred contact: ' + data.get('contactMethod'), '', 'Project description:', data.get('description')].join('\\n'); window.location.href = `mailto:cverret09@gmail.com?subject=${encodeURIComponent('Estimate request from ' + data.get('name'))}&body=${encodeURIComponent(body)}`; setSubmitted(true); };
  return <main><PageIntro eyebrow="Contact / request an estimate" title="Ready to start your next project?" text="Whether you’re planning a new deck, updating your flooring, installing tile, or renovating your home, let’s talk about what you have in mind." image={images.renovation} /><section className="contact-section"><div className="container contact-grid"><div className="contact-info"><SectionHeading eyebrow="Let’s talk" title="A good project starts with a good conversation." text="Share the essentials and we’ll use your note as a starting point for the next step." /><div className="contact-links"><a href="tel:+16039918225"><span><Phone size={18} /></span><div><small>Phone</small>+1 603-991-8225</div><ArrowUpRight size={16} /></a><a href="mailto:cverret09@gmail.com"><span><Mail size={18} /></span><div><small>Email</small>cverret09@gmail.com</div><ArrowUpRight size={16} /></a><a href="https://www.facebook.com/share/1CZEL6ygvz/" target="_blank" rel="noreferrer"><span><Facebook size={18} /></span><div><small>Social</small>Follow on Facebook</div><ArrowUpRight size={16} /></a></div><div className="contact-location"><MapPin size={18} /><span><small>Based at</small>Cottage Street, 03561, New Hampshire</span></div></div><div className="estimate-form-wrap">{submitted ? <div className="form-success"><div className="success-icon"><Check size={24} /></div><span className="eyebrow">Message ready</span><h2>Thanks for reaching out.</h2><p>Your email app should open with the project details ready to send. Add any photos there, then send it to the Smoking Hammers team.</p><div className="success-links"><a href="mailto:cverret09@gmail.com">Email cverret09@gmail.com <ArrowUpRight size={15} /></a><a href="tel:+16039918225">Call +1 603-991-8225 <ArrowUpRight size={15} /></a></div><button className="text-link" onClick={() => setSubmitted(false)}>Send another request</button></div> : <form className="estimate-form" onSubmit={submit}><div className="form-header"><span className="eyebrow">Free estimate</span><h2>Tell us about the project.</h2></div><div className="form-row"><label>Full name<input name="name" required placeholder="Your name" /></label><label>Phone number<input name="phone" type="tel" required placeholder="(603) 000-0000" /></label></div><div className="form-row"><label>Email address<input name="email" type="email" required placeholder="you@email.com" /></label><label>Property location / ZIP<input name="location" required placeholder="03561" /></label></div><label>Service required<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{serviceKeys.map((service) => <option value={service} key={service}>{service}</option>)}<option>Multiple Services</option></select></label><label>Project description<textarea name="description" required rows={5} placeholder="What are you hoping to improve?" /></label><label>Preferred contact method<select name="contactMethod" defaultValue="Phone"><option>Phone</option><option>Email</option></select></label><label className="file-field">Project photos <span>Optional · attach when your email client opens</span><input name="photos" type="file" accept="image/*" multiple /></label><button className="button form-submit" type="submit">Request my estimate <ArrowUpRight size={16} /></button><p className="form-note">By submitting, you’re starting a conversation. For guaranteed delivery, you may also call or email us directly.</p></form>}</div></div></section><section className="contact-map-section"><div className="container contact-map-inner"><div><span className="eyebrow">Find us in the North Country</span><h2>Close to home.<br /><em>Ready to help.</em></h2></div><div className="map-card map-card--small"><div className="map-grid" /><div className="map-pin"><MapPin size={25} /></div><div className="map-label"><strong>Cottage Street</strong><span>03561, New Hampshire</span></div></div></div></section><Faq items={faqItems.slice(1)} /></main>;
}

function Privacy() {
  return <main><section className="legal-page"><div className="container legal-inner"><span className="eyebrow">Privacy policy</span><h1>Your privacy matters.</h1><p className="legal-lead">This simple policy explains how Smoking Hammers Carpentry, LLC handles information shared through this website.</p><div className="legal-copy"><h2>Information you choose to share</h2><p>When you call, email, or submit a project request, you may share details such as your name, contact information, property location, and project description. We use that information only to respond to your inquiry and discuss your project.</p><h2>Photos and project details</h2><p>Any photos or project information you provide are treated as private correspondence and are not published without your permission.</p><h2>Third-party links</h2><p>This site includes links to Facebook and a website credit. Those destinations have their own privacy practices, which may differ from ours.</p><h2>Questions</h2><p>For privacy questions, contact <a href="mailto:cverret09@gmail.com">cverret09@gmail.com</a>.</p></div></div></section></main>;
}

function App() {
  const [page, setPage] = useState<PageKey>(() => getPageFromPath(window.location.pathname));
  const navigate = useNavigate();
  useEffect(() => { const onPopState = () => setPage(getPageFromPath(window.location.pathname)); window.addEventListener('popstate', onPopState); return () => window.removeEventListener('popstate', onPopState); }, []);
  useEffect(() => { const title = page === 'home' ? 'Smoking Hammers Carpentry, LLC | Northern New Hampshire' : `${page === 'areas' ? 'Service Areas' : page === 'privacy' ? 'Privacy Policy' : page[0].toUpperCase() + page.slice(1)} | Smoking Hammers Carpentry`; const description = 'Quality carpentry and home improvement services for Northern New Hampshire — decks, tile, drywall, flooring, windows, doors, and renovations.'; document.title = title; let meta = document.querySelector('meta[name="description"]'); if (!meta) { meta = document.createElement('meta'); meta.setAttribute('name', 'description'); document.head.appendChild(meta); } meta.setAttribute('content', description); }, [page]);
  useEffect(() => { window.scrollTo(0, 0); }, [page]);
  let content: ReactNode = <Home navigate={navigate} />;
  if (page === 'about') content = <About navigate={navigate} />;
  if (page === 'services') content = <Services navigate={navigate} />;
  if (page === 'projects') content = <Projects navigate={navigate} />;
  if (page === 'areas') content = <Areas navigate={navigate} />;
  if (page === 'contact') content = <Contact />;
  if (page === 'privacy') content = <Privacy />;
  return <><Loader /><ScrollProgress /><ScrollRevealLayer key={page} /><Header page={page} /><div className="page-transition" key={page}>{content}</div><Footer navigate={navigate} /><BackToTop /></>;
}

export default App;
