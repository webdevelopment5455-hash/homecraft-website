const photo = (id, width = 1400, height = 950) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=86`;

const images = {
  hero: photo('photo-1600585154340-be6161a56a0c', 2200, 1450),
  interior: photo('photo-1600607687939-ce8a6c25118c', 1400, 1000),
  living: photo('photo-1600210492486-724fe5c67fb0', 1200, 900),
  house: photo('photo-1600585154526-990dced4db0d', 1300, 950),
  kitchen: photo('photo-1600566753190-17f0baa2a6c3', 1200, 900),
  modern: photo('photo-1600607687920-4e2a09cf159d', 1400, 1000),
  exterior: photo('photo-1600596542815-ffad4c1539a9', 1400, 1000),
  room: photo('photo-1600607687939-ce8a6c25118c', 1300, 900),
  office: photo('photo-1497366754035-f200968a6e72', 1200, 900),
  bathroom: photo('photo-1600566753086-00f18fb6b3ea', 1200, 900),
  pool: photo('photo-1600607687920-4e2a09cf159d', 1400, 950),
  staircase: photo('photo-1600210491892-03d54c0aaf87', 1200, 950),
  landscape: photo('photo-1600566752355-35792bedcfea', 1200, 900),
  construction: photo('photo-1503387762-592deb58ef4e', 1300, 950),
  plan: photo('photo-1503387762-592deb58ef4e', 1000, 900),
  avatar1: photo('photo-1500648767791-00dcc994a43e', 160, 160),
  avatar2: photo('photo-1534528741775-53994a69daeb', 160, 160),
  avatar3: photo('photo-1506794778202-cad84cf45f1d', 160, 160),
  blog1: photo('photo-1600607687939-ce8a6c25118c', 1200, 800),
  blog2: photo('photo-1511818966892-d7d671e672a2', 1200, 800),
  blog3: photo('photo-1600566753190-17f0baa2a6c3', 1200, 800),
};

const services = [
  { slug: 'residential-construction', name: 'Residential Construction', short: 'Homes shaped around the way you want to live.', description: 'From the first conversation to the final handover, residential construction is a considered process. We bring planning, materials, craftsmanship, and communication together to create a home that reflects your vision.', image: images.house, category: 'RESIDENTIAL', title: 'Thoughtfully Built. Beautifully Lived.', bullets: ['Custom home planning and coordination', 'Structural and finishing works', 'Material and specification guidance', 'Clear milestones and project updates'] },
  { slug: 'commercial-construction', name: 'Commercial Construction', short: 'Professional spaces designed to move business forward.', description: 'Create a workplace that supports the people and ambitions behind your business. Our commercial construction approach balances function, flow, durability, and considered design.', image: images.office, category: 'COMMERCIAL', title: 'Spaces That Work Smarter.', bullets: ['Office and workspace construction', 'Retail and hospitality fit-outs', 'Project coordination', 'Finishes selected for everyday performance'] },
  { slug: 'renovation-remodeling', name: 'Renovation & Remodeling', short: 'Give your existing space a thoughtful new chapter.', description: 'A successful renovation respects what works and reimagines what does not. We help transform rooms, layouts, and entire properties with a careful eye for detail.', image: images.living, category: 'RENOVATION', title: 'Reimagine What Home Can Be.', bullets: ['Whole-home and room renovations', 'Kitchen and bathroom remodeling', 'Layout improvements', 'Finishing and detail upgrades'] },
  { slug: 'interior-design-build', name: 'Interior Design & Build', short: 'A cohesive vision, carried through every detail.', description: 'Bring interior design and construction together with one cohesive vision. From spatial planning to lighting, finishes, and installation, every decision is considered as part of the whole.', image: images.interior, category: 'INTERIORS', title: 'Designed With Intention.', bullets: ['Interior concept development', 'Material and finish selection', 'Lighting and joinery coordination', 'Design-to-build execution'] },
  { slug: 'luxury-home-construction', name: 'Luxury Home Construction', short: 'Distinctive architecture with a thoughtful finish.', description: 'Luxury is not simply a material or a look. It is the confidence that every proportion, surface, and transition has been considered. We help bring ambitious residential visions into reality.', image: images.exterior, category: 'LUXURY HOMES', title: 'A Higher Standard of Home.', bullets: ['Bespoke residential concepts', 'Premium material coordination', 'Architectural detailing', 'Personalized project oversight'] },
  { slug: 'outdoor-living-spaces', name: 'Outdoor Living Spaces', short: 'Extend the feeling of home beyond four walls.', description: 'Create outdoor spaces that connect naturally with the home. Thoughtful landscaping, terraces, entertaining areas, and architectural details bring more possibilities to everyday living.', image: images.pool, category: 'OUTDOOR', title: 'Live Beautifully, Outside Too.', bullets: ['Terraces and outdoor rooms', 'Poolside and entertainment areas', 'Landscape coordination', 'Exterior finishes and lighting'] },
];

const projects = [
  { slug: 'modern-lakeside-residence', title: 'Modern Lakeside Residence', category: 'Residential', location: 'Project location to be confirmed', image: images.exterior, year: 'Concept showcase', area: 'Details to be confirmed', description: 'A contemporary residence defined by generous glazing, natural materials, and a calm connection to its landscape.' },
  { slug: 'the-warm-minimalist-home', title: 'The Warm Minimalist Home', category: 'Interior', location: 'Project location to be confirmed', image: images.living, year: 'Concept showcase', area: 'Details to be confirmed', description: 'An understated interior where warm textures, thoughtful lighting, and a restrained palette create an inviting atmosphere.' },
  { slug: 'horizon-house', title: 'Horizon House', category: 'Residential', location: 'Project location to be confirmed', image: images.house, year: 'Concept showcase', area: 'Details to be confirmed', description: 'A sculptural home with a modern profile, layered outdoor spaces, and an emphasis on indoor-outdoor living.' },
  { slug: 'the-contemporary-workplace', title: 'The Contemporary Workplace', category: 'Commercial', location: 'Project location to be confirmed', image: images.office, year: 'Concept showcase', area: 'Details to be confirmed', description: 'A considered workplace concept combining collaborative zones, natural light, and durable contemporary finishes.' },
  { slug: 'crafted-kitchen', title: 'The Crafted Kitchen', category: 'Renovation', location: 'Project location to be confirmed', image: images.kitchen, year: 'Concept showcase', area: 'Details to be confirmed', description: 'A clean-lined kitchen concept built around refined cabinetry, tactile surfaces, and practical everyday flow.' },
  { slug: 'serene-retreat', title: 'The Serene Retreat', category: 'Interior', location: 'Project location to be confirmed', image: images.bathroom, year: 'Concept showcase', area: 'Details to be confirmed', description: 'A calm bathroom concept with natural textures, soft lighting, and carefully balanced proportions.' },
];

const articles = [
  { slug: 'modern-home-design-trends', title: 'Modern Home Design Trends to Consider', category: 'DESIGN', date: 'EDITORIAL FEATURE', image: images.blog1, excerpt: 'A thoughtful look at light, materials, proportions, and the details that make a home feel timeless.' },
  { slug: 'sustainable-building-a-greener-future', title: 'Sustainable Building: A Greener Future', category: 'BUILDING', date: 'EDITORIAL FEATURE', image: images.blog2, excerpt: 'Explore practical ways to make better material and design decisions for the long term.' },
  { slug: 'how-to-plan-your-dream-home', title: 'How to Plan Your Dream Home', category: 'PLANNING', date: 'EDITORIAL FEATURE', image: images.blog3, excerpt: 'A clear starting point for turning ideas, priorities, and practical needs into a project brief.' },
  { slug: 'choosing-construction-materials', title: 'Choosing the Right Construction Materials', category: 'MATERIALS', date: 'EDITORIAL FEATURE', image: images.construction, excerpt: 'Understand the role materials play in the look, performance, and longevity of a space.' },
  { slug: 'renovation-ideas-that-transform', title: 'Renovation Ideas That Transform a Space', category: 'RENOVATION', date: 'EDITORIAL FEATURE', image: images.staircase, excerpt: 'Small and large interventions that can help a home work better for the way you live.' },
  { slug: 'designing-outdoor-living-areas', title: 'Designing Beautiful Outdoor Living Areas', category: 'OUTDOOR', date: 'EDITORIAL FEATURE', image: images.landscape, excerpt: 'Bring architecture, planting, shade, and gathering spaces together into one coherent setting.' },
];

const reviews = [
  { name: 'Aarav Mehta', place: 'Sample story — replace before launch', text: 'The planning process felt clear and considered. We appreciated the attention to the small details and the way the design came together.', image: images.avatar1 },
  { name: 'Riya Kapoor', place: 'Sample story — replace before launch', text: 'A thoughtful approach from the first conversation. The team took time to understand what mattered to us and helped shape a cohesive direction.', image: images.avatar2 },
  { name: 'Kabir Shah', place: 'Sample story — replace before launch', text: 'The best part was having a clear process and a team that cared about the finish as much as the overall vision.', image: images.avatar3 },
];

const navItems = [
  ['Home', '/'], ['Services', '/services'], ['Our Work', '/projects'], ['About Us', '/about'], ['Testimonials', '/testimonials'], ['Blog', '/blog'], ['Contact', '/contact']
];

const icon = (symbol, cls = '') => `<span class="${cls}" aria-hidden="true">${symbol}</span>`;
const link = (path, label, cls = '') => `<a class="${cls}" href="${path}" data-link>${label}</a>`;
const buttonLink = (path, label, cls = 'btn btn-gold') => `<a class="${cls}" href="${path}" data-link>${label} <span aria-hidden="true">→</span></a>`;
const breadcrumb = (items) => `<div class="breadcrumb">${items.map((item, i) => i === items.length - 1 ? `<span>${item[0]}</span>` : `${link(item[1], item[0])}<b>/</b>`).join('')}</div>`;
const pageHero = (kicker, title, desc, image, crumbs) => `<section class="page-hero" style="--page-image:url('${image}')"><div class="container"><span class="eyebrow">${kicker}</span><h1>${title}</h1><p>${desc}</p>${breadcrumb(crumbs)}</div></section>`;
const cardImage = (image, alt) => `<img src="${image}" alt="${alt}" loading="lazy" />`;

function renderHeader(path) {
  const nav = navItems.map(([label, href]) => `<a class="nav-link ${path === href || (href !== '/' && path.startsWith(href)) ? 'active' : ''}" href="${href}" data-link>${label}</a>`).join('');
  return `<div class="nav-wrap">
    <a class="brand" href="/" data-link aria-label="HomeCraft home">
      <svg class="brand-mark" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 22.5 24 8l17 14.5M12 20v21h24V20M20 41V28h8v13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="m34 8 1.2-4M39 13l4-1M32 3l-1-2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18 20h12" stroke="currentColor" stroke-width="1.5" opacity=".65"/></svg>
      <span class="brand-copy"><span class="brand-name">HomeCraft</span><span class="brand-tag">Build Better. Live Better.</span></span>
    </a>
    <nav class="nav-links" aria-label="Main navigation">${nav}</nav>
    <div class="nav-actions">${buttonLink('/get-a-quote', 'Get a Quote', 'btn btn-gold nav-quote')}<button class="menu-toggle" id="menu-toggle" aria-label="Open navigation menu" aria-expanded="false"><span></span><span></span></button></div>
  </div>
  <div class="mobile-nav" id="mobile-nav" aria-hidden="true"><div class="mobile-nav-head"><a class="brand" href="/" data-link><svg class="brand-mark" viewBox="0 0 48 48" fill="none"><path d="M7 22.5 24 8l17 14.5M12 20v21h24V20M20 41V28h8v13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="brand-copy"><span class="brand-name">HomeCraft</span><span class="brand-tag">Build Better. Live Better.</span></span></a><button class="mobile-nav-close" id="mobile-close" aria-label="Close menu">×</button></div><nav class="mobile-nav-links">${navItems.map(([label, href]) => `<a href="${href}" class="${path === href ? 'active' : ''}" data-link>${label}</a>`).join('')}</nav>${buttonLink('/get-a-quote', 'Start Your Project')}</div>`;
}

function renderFooter() {
  return `<div class="container footer-main">
    <div class="footer-brand"><a class="brand" href="/" data-link><svg class="brand-mark" viewBox="0 0 48 48" fill="none"><path d="M7 22.5 24 8l17 14.5M12 20v21h24V20M20 41V28h8v13" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="brand-copy"><span class="brand-name">HomeCraft</span><span class="brand-tag">Build Better. Live Better.</span></span></a><p>Thoughtful construction, considered design, and a better building experience from first conversation to final detail.</p><div class="footer-social" aria-label="Social platforms to configure"><span aria-label="Instagram">ig</span><span aria-label="Facebook">f</span><span aria-label="YouTube">▶</span><span aria-label="LinkedIn">in</span></div></div>
    <div class="footer-col"><h4>Explore</h4>${navItems.map(([label, href]) => link(href, label)).join('')}</div>
    <div class="footer-col"><h4>What We Do</h4>${services.slice(0,4).map(s => link(`/services/${s.slug}`, s.name)).join('')}</div>
    <div class="footer-col"><h4>Get In Touch</h4><span>Business address to be added</span><span>Phone number to be added</span><span>Email address to be added</span><span>Business hours to be added</span>${buttonLink('/contact', 'Contact the Team', 'text-link')}</div>
  </div><div class="container footer-bottom"><span>© ${new Date().getFullYear()} HomeCraft. All rights reserved. <span style="color:var(--gold)">Demo content — replace with verified company details.</span></span><div class="footer-bottom-links">${link('/privacy-policy','Privacy Policy')}${link('/terms-of-service','Terms of Service')}<a href="/sitemap.xml">Sitemap</a></div></div>`;
}

function renderHome() {
  return `<section class="hero" style="--hero-image:url('${images.hero}')">
    <div class="hero-content"><span class="eyebrow hero-kicker">Premium Home Contractors</span><h1 class="hero-title">Building Dreams.<span>Crafting Reality.</span></h1><p class="hero-copy">From concept to completion, we build considered spaces with unmatched care, thoughtful planning, and a commitment to quality.</p><div class="hero-actions">${buttonLink('/get-a-quote','Start Your Project')}<a href="#featured-projects" class="play-link"><span class="play-ring">▶</span> Explore Our Work</a></div></div>
    <a href="/projects/modern-lakeside-residence" data-link class="hero-floating"><img src="${images.exterior}" alt="Contemporary residence" /><span class="hero-floating-copy"><strong>Modern Villa Concept</strong><span>Architecture · Timeless Living</span></span><span class="arrow">↗</span></a>
    <div class="trust-bar"><div class="trust-item"><span class="trust-icon">♧</span><span>Clear Scope<br>& Planning</span></div><div class="trust-item"><span class="trust-icon">◇</span><span>Thoughtful<br>Craftsmanship</span></div><div class="trust-item"><span class="trust-icon">◷</span><span>Clear Project<br>Milestones</span></div><div class="trust-item"><span class="trust-icon">⌂</span><span>Dedicated<br>Communication</span></div></div>
  </section>
  <section class="split-section paper" id="services-overview"><div class="split-copy"><span class="eyebrow">Our Services</span><h2 class="section-title">Comprehensive <em>Construction</em> Services</h2><p class="section-intro">End-to-end contracting solutions shaped around your vision, your property, and the way you want to live or work.</p><ul class="service-bullets">${services.slice(0,4).map(s => `<li>${s.name}</li>`).join('')}</ul>${link('/services','Explore All Services','text-link')}</div><div class="split-media">${cardImage(images.interior,'Warm contemporary living room')}<button class="image-play" id="show-film" aria-label="View project film">▶</button><div class="media-small">${cardImage(images.kitchen,'Refined kitchen interior')}<span>Details make the difference</span></div></div></section>
  <section class="section dark feature-dark"><div class="container"><div class="section-head"><div><span class="eyebrow">Why Choose Us</span><h2 class="section-title">The HomeCraft <em>Difference</em></h2><p class="section-intro">A considered process, a collaborative mindset, and care for the details that make a space feel complete.</p></div>${link('/about','Discover Our Approach','text-link')}</div><div class="feature-grid">${[['♧','Uncompromising Quality','Thoughtful specifications and a careful eye for every finish.'],['✧','Expert Craftsmanship','A commitment to details, proportion, and lasting performance.'],['▤','Transparent Planning','Clear conversations, defined milestones, and considered decisions.'],['◷','Project Coordination','A structured approach that keeps the process moving forward.']].map(([i,t,d])=>`<article class="feature-card reveal"><span class="feature-icon">${i}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></div></section>
  <section class="section dark" id="featured-projects"><div class="container"><div class="section-head"><div><span class="eyebrow">Selected Work</span><h2 class="section-title">Projects That <em>Inspire</em></h2><p class="section-intro">Explore a selection of architectural and interior concepts that reflect the HomeCraft design direction.</p></div>${link('/projects','View All Projects','text-link')}</div><div class="project-grid">${projects.slice(0,5).map((p,i)=>`<a class="project-card reveal" href="/projects/${p.slug}" data-link>${cardImage(p.image,p.title)}<div class="project-meta"><div><span>${p.category} · Concept showcase</span><h3>${p.title}</h3></div><span class="arrow">↗</span></div></a>`).join('')}</div><div class="project-index"><span>Curated concepts · Sample portfolio imagery</span><span>01 — 05</span></div></div></section>
  <section class="testimonial-cta"><div class="testimonial-image">${cardImage(images.staircase,'Sculptural interior staircase')}</div><div class="testimonial-panel"><span class="eyebrow">Client Stories</span><div class="quote-mark">“</div><p class="testimonial-quote" id="home-quote">The planning process felt clear and considered. We appreciated the attention to detail and the way the overall vision came together.</p><div class="client-row"><img class="client-avatar" id="home-avatar" src="${reviews[0].image}" alt="Client portrait"/><div class="client-info"><strong id="home-client">Aarav Mehta</strong><span id="home-location">Client story — location to be confirmed</span></div><div class="stars">★★★★★</div></div><div style="display:flex;gap:10px;margin-top:25px"><button class="arrow" id="review-prev" aria-label="Previous testimonial">←</button><button class="arrow" id="review-next" aria-label="Next testimonial">→</button>${link('/testimonials','All Stories','text-link')}</div></div></section>
  <section class="cta-band"><div><h2>Let's Build Something Great Together.</h2><p>Start with a conversation about the space you imagine.</p></div>${buttonLink('/get-a-quote','Get a Quote')}</section>`;
}

function renderServices() {
  return `${pageHero('What We Do','Comprehensive <em>Construction</em> Services','From initial concepts to the final details, we bring exceptional spaces to life through considered planning and craftsmanship.',images.house,[['Home','/'],['Services','/services']])}
  <section class="section paper"><div class="container"><div class="section-head"><div><span class="eyebrow">Our Expertise</span><h2 class="section-title">Services Designed Around <em>Your Vision</em></h2><p class="section-intro">Explore the ways we can help shape, improve, and bring your space to life.</p></div></div><div class="service-grid">${services.map((s,i)=>`<a class="service-card reveal" href="/services/${s.slug}" data-link>${cardImage(s.image,s.name)}<div class="service-card-content"><small>0${i+1} · ${s.category}</small><h3>${s.name}</h3><p>${s.short}</p><span class="arrow">↗</span></div></a>`).join('')}</div></div></section>
  <section class="section dark"><div class="container"><span class="eyebrow">Our Process</span><h2 class="section-title">A Better Building Experience, <em>Step by Step</em></h2><div class="process-grid">${[['01','Consultation & Discovery','We listen, understand your priorities, and shape a clear project brief.'],['02','Planning & Design','We align the scope, design direction, specifications, and next steps.'],['03','Construction & Execution','The work is coordinated with care, communication, and attention to detail.'],['04','Final Review & Handover','We review the completed work and bring the project to a considered close.']].map(([n,t,d])=>`<div class="process-step reveal"><span class="num">${n}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
  <section class="cta-band"><div><h2>Have a project in mind?</h2><p>Let's explore what is possible for your space.</p></div>${buttonLink('/get-a-quote','Start Your Project')}</section>`;
}

function renderServiceDetail(slug) {
  const s = services.find(x=>x.slug===slug);
  if (!s) return renderNotFound();
  return `${pageHero(s.category,s.title, s.description, s.image,[['Home','/'],['Services','/services'],[s.name,`/services/${slug}`]])}
  <section class="section dark"><div class="container detail-intro"><div class="detail-copy"><span class="eyebrow">The HomeCraft Approach</span><h2>${s.name}, <em style="color:var(--gold-light)">considered from every angle.</em></h2><p>${s.description} We believe good outcomes begin with clear communication, realistic expectations, and a shared understanding of what matters most.</p><ul class="values-list">${s.bullets.map(b=>`<li>${b}</li>`).join('')}</ul><div style="margin-top:28px">${buttonLink('/get-a-quote','Discuss Your Project')}</div></div><div class="detail-image">${cardImage(s.image,s.name)}</div></div></section>
  <section class="section paper"><div class="container"><div class="section-head"><div><span class="eyebrow">How We Work</span><h2 class="section-title">A clear path from <em>idea to detail</em></h2><p class="section-intro">Every project has its own requirements. We build a process around the scope, the people involved, and the decisions ahead.</p></div></div><div class="process-grid">${[['01','Understand','We clarify goals, practical needs, and the scope of work.'],['02','Coordinate','We align design, specifications, and delivery expectations.'],['03','Create','We bring the plan to life with focus on craft and communication.'],['04','Review','We review the details and agree on the next steps for handover.']].map(([n,t,d])=>`<div class="process-step reveal" style="border-color:var(--line-light)"><span class="num" style="color:var(--gold-deep)">${n}</span><h3>${t}</h3><p style="color:#746b5f">${d}</p></div>`).join('')}</div></div></section>
  <section class="section dark"><div class="container"><div class="section-head"><div><span class="eyebrow">Related Work</span><h2 class="section-title">Explore More <em>Possibilities</em></h2></div>${link('/projects','View Our Work','text-link')}</div><div class="project-grid">${projects.slice(0,3).map(p=>`<a class="project-card reveal" href="/projects/${p.slug}" data-link>${cardImage(p.image,p.title)}<div class="project-meta"><div><span>${p.category}</span><h3>${p.title}</h3></div><span class="arrow">↗</span></div></a>`).join('')}</div></div></section>
  ${renderFaq()}<section class="cta-band"><div><h2>Let's talk about your ${s.name.toLowerCase()} project.</h2><p>Tell us what you have in mind and we can take it from there.</p></div>${buttonLink('/get-a-quote','Get a Quote')}</section>`;
}

function renderFaq() {
  const faqs = [
    ['How does the first consultation work?','The first conversation is a chance to understand your goals, property, timing, and the kind of support you are looking for. Project-specific next steps can be discussed once the scope is clearer.'],
    ['Can the scope be adjusted as the project develops?','Any scope changes should be reviewed, documented, and agreed before work proceeds. The process and implications depend on the project and the final agreement.'],
    ['How are timelines and costs determined?','Timelines and costs depend on location, scope, design, approvals, material choices, and site conditions. A project-specific proposal is needed before making commitments.'],
    ['Can I bring my own architect or designer?','That can be discussed during the consultation. The right collaboration model depends on the project requirements and the professionals involved.']
  ];
  return `<section class="section dark compact"><div class="container" style="max-width:900px"><span class="eyebrow">Questions</span><h2 class="section-title">A Few Things You <em>May Be Wondering</em></h2><div class="faq-list">${faqs.map(([q,a])=>`<div class="faq-item"><button class="faq-question"><span>${q}</span><span>+</span></button><div class="faq-answer">${a}</div></div>`).join('')}</div></div></section>`;
}

function renderAbout() {
  return `${pageHero('About HomeCraft','Building a <em>Better Tomorrow</em>','We believe in more than buildings. We believe in creating thoughtful spaces where everyday life can happen beautifully.',images.hero,[['Home','/'],['About Us','/about']])}
  <section class="section paper"><div class="container about-grid"><div class="reveal"><span class="eyebrow">Our Story</span><h2 class="section-title">Crafting Excellence <em>Through Every Detail</em></h2><p class="section-intro">HomeCraft is a brand concept built around a simple belief: a better building experience starts with listening, thoughtful planning, and respect for the details.</p><p style="color:#756c60;font-size:11px;line-height:1.9">From the initial brief to the finished space, our approach is collaborative and considered. We bring design intent, practical decisions, and craftsmanship into one clear conversation — with the goal of creating spaces that feel right for the people who use them.</p>${buttonLink('/services','Explore Our Services','btn btn-dark')}</div><div class="about-image reveal delay-1">${cardImage(images.living,'Warm modern living room')}<div class="floating-stat"><strong>01</strong><span>One thoughtful process</span></div></div></div></section>
  <section class="stats-strip"><div class="container" style="display:contents"><div class="stat-item"><strong>01</strong><span>Clear Shared Vision</span></div><div class="stat-item"><strong>360°</strong><span>Considered Thinking</span></div><div class="stat-item"><strong>100%</strong><span>Attention to Detail</span></div><div class="stat-item"><strong>∞</strong><span>Possibilities</span></div></div></section>
  <section class="section dark"><div class="container about-grid"><div class="detail-image reveal">${cardImage(images.construction,'Architectural design and construction detail')}</div><div class="reveal delay-1"><span class="eyebrow">Our Values</span><h2 class="section-title">Built on Trust, <em>Driven by Quality</em></h2><p class="section-intro">The HomeCraft philosophy is based on doing the important things well: being clear, being thoughtful, and caring about the final result.</p><ul class="values-list"><li>Integrity and transparent conversations</li><li>Superior craftsmanship and material care</li><li>Innovation with a practical purpose</li><li>A client-centred approach to every decision</li></ul></div></div></section>
  <section class="section paper"><div class="container"><div class="section-head"><div><span class="eyebrow">Our Principles</span><h2 class="section-title">A Stronger Experience, <em>By Design</em></h2></div></div><div class="feature-grid">${[['01','Listen First','Understand what matters to the people who will live or work in the space.'],['02','Plan Thoughtfully','Make informed decisions before they become expensive changes.'],['03','Care About Craft','Respect the details, finishes, and quality of execution.'],['04','Communicate Clearly','Keep expectations and next steps visible throughout the process.']].map(([n,t,d])=>`<article class="feature-card reveal" style="color:#201b14;background:#fffaf2;border-color:var(--line-light)"><span class="feature-icon" style="color:var(--gold-deep);border-color:var(--gold-deep)">${n}</span><h3>${t}</h3><p style="color:#756c60">${d}</p></article>`).join('')}</div></div></section>
  <section class="cta-band"><div><h2>Good spaces begin with good conversations.</h2><p>Let's start shaping what comes next.</p></div>${buttonLink('/get-a-quote','Start a Conversation')}</section>`;
}

function renderPricing() {
  const plans = [
    { name:'Essential', desc:'For smaller scopes and focused improvements.', price:'Custom', note:'Project-specific quote', features:['Initial project discussion','Scope and requirements review','Planning recommendations','Defined work proposal'] },
    { name:'Complete', desc:'For more involved residential and renovation projects.', price:'Custom', note:'Most requested scope', features:['Everything in Essential','Expanded project coordination','Specification guidance','Milestone-based communication'], popular:true },
    { name:'Bespoke', desc:'For complex, high-detail, or custom projects.', price:'Custom', note:'Tailored engagement', features:['Everything in Complete','Dedicated project planning','Premium finish coordination','Detailed project review'] }
  ];
  return `${pageHero('Investment & Planning','Transparent Planning. <em>Exceptional Quality.</em>','Every project is different. We take time to understand the scope, specifications, and priorities before preparing a considered proposal.',images.kitchen,[['Home','/'],['Pricing','/pricing']])}
  <section class="section dark"><div class="container"><div class="section-head"><div><span class="eyebrow">Ways to Work Together</span><h2 class="section-title">A Scope That Fits <em>Your Project</em></h2><p class="section-intro">Rather than publish generic construction rates, we begin with a conversation and a project-specific understanding of the work.</p></div></div><div class="pricing-grid">${plans.map(p=>`<article class="price-card ${p.popular?'popular':''} reveal">${p.popular?'<span class="popular-label">Most Considered</span>':''}<h3>${p.name}</h3><p>${p.desc}</p><div class="price">${p.price}</div><div class="price-caption">${p.note}</div><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>${buttonLink('/get-a-quote','Discuss This Scope',p.popular?'btn btn-dark':'btn btn-outline')}</article>`).join('')}</div><p class="price-note">All packages are illustrative service structures, not fixed offers. Final scope, fees, taxes, materials, and timelines must be confirmed in a written proposal.</p></div></section>
  <section class="section paper"><div class="container detail-intro"><div class="detail-copy"><span class="eyebrow">Project Planning</span><h2>Let's understand the <em>investment</em> behind your vision.</h2><p>Share a few details about the project and we can identify the information needed for a meaningful estimate. A final quote requires site, scope, specification, and location details.</p>${buttonLink('/get-a-quote','Start the Quote Process','btn btn-dark')}</div><div class="detail-image">${cardImage(images.plan,'Architectural plans and planning desk')}</div></div></section>
  ${renderFaq()}`;
}

function renderProjects() {
  return `${pageHero('Selected Work','A Showcase of <em>Our Work</em>','Explore architectural and interior concepts that reflect our approach to considered spaces and thoughtful details.',images.exterior,[['Home','/'],['Our Work','/projects']])}
  <section class="section dark"><div class="container"><div class="section-head"><div><span class="eyebrow">The Portfolio</span><h2 class="section-title">Spaces With a <em>Point of View</em></h2><p class="section-intro">A curated visual direction for the kinds of residential, commercial, and interior projects HomeCraft is designed to represent.</p></div></div><div class="filter-row" id="project-filters">${['All','Residential','Commercial','Renovation','Interior'].map((f,i)=>`<button class="filter-btn ${i===0?'active':''}" data-filter="${f}">${f}</button>`).join('')}</div><div class="gallery-grid" id="project-gallery">${projects.map(p=>`<a class="project-card reveal" data-category="${p.category}" href="/projects/${p.slug}" data-link>${cardImage(p.image,p.title)}<div class="project-meta"><div><span>${p.category} · Concept showcase</span><h3>${p.title}</h3></div><span class="arrow">↗</span></div></a>`).join('')}</div><p class="price-note">Portfolio imagery and project descriptions are concept placeholders. Replace them with verified HomeCraft projects before publishing.</p></div></section>
  <section class="cta-band"><div><h2>Your project could be the next story.</h2><p>Tell us about the space you want to create.</p></div>${buttonLink('/get-a-quote','Start Your Project')}</section>`;
}

function renderProjectDetail(slug) {
  const p = projects.find(x=>x.slug===slug);
  if (!p) return renderNotFound();
  return `${pageHero(p.category,`${p.title.split(' ').slice(0,2).join(' ')} <em>${p.title.split(' ').slice(2).join(' ')}</em>`,p.description,p.image,[['Home','/'],['Our Work','/projects'],[p.title,`/projects/${slug}`]])}
  <section class="section dark"><div class="container"><div class="detail-intro"><div class="detail-copy"><span class="eyebrow">Project Overview</span><h2>A considered approach to <em style="color:var(--gold-light)">space and detail.</em></h2><p>${p.description} This page is a project-detail template showing how a finished case study can present the design intent, scope, constraints, and final outcome.</p><p>Replace this concept description with the verified project story, materials, client brief, and delivery details before publication.</p></div><div class="detail-image">${cardImage(p.image,p.title)}</div></div><div class="specs"><div><strong>${p.category}</strong><span>Project Type</span></div><div><strong>—</strong><span>Project Area</span></div><div><strong>—</strong><span>Duration</span></div><div><strong>—</strong><span>Completion</span></div></div></div></section>
  <section class="section paper"><div class="container"><div class="section-head"><div><span class="eyebrow">Visual Story</span><h2 class="section-title">A closer look at <em>the details</em></h2></div></div><div class="project-grid">${[p.image,images.interior,images.kitchen,images.landscape,images.bathroom].map((im,i)=>`<div class="project-card ${i===0?'':''} reveal" style="${i===0?'grid-row:span 2':''}">${cardImage(im,`${p.title} detail ${i+1}`)}</div>`).join('')}</div></div></section>
  <section class="section dark"><div class="container"><div class="section-head"><div><span class="eyebrow">Continue Exploring</span><h2 class="section-title">Related <em>Projects</em></h2></div>${link('/projects','All Projects','text-link')}</div><div class="project-grid">${projects.filter(x=>x.slug!==slug).slice(0,3).map(x=>`<a class="project-card reveal" href="/projects/${x.slug}" data-link>${cardImage(x.image,x.title)}<div class="project-meta"><div><span>${x.category}</span><h3>${x.title}</h3></div><span class="arrow">↗</span></div></a>`).join('')}</div></div></section>
  <section class="cta-band"><div><h2>Have a vision like this?</h2><p>Let's explore what your project could become.</p></div>${buttonLink('/get-a-quote','Get a Quote')}</section>`;
}

function renderTestimonials() {
  return `${pageHero('Client Stories','What Our Clients <em>Say</em>','Real stories, thoughtful collaboration, and the feeling of seeing a vision come together.',images.staircase,[['Home','/'],['Testimonials','/testimonials']])}
  <section class="section paper"><div class="container"><div class="section-head"><div><span class="eyebrow">Shared Experiences</span><h2 class="section-title">The Value of a <em>Good Process</em></h2><p class="section-intro">These sample testimonial layouts show how verified customer stories can be presented. Replace all sample names and statements with approved real feedback before launch.</p></div></div><div class="review-grid">${reviews.map((r,i)=>`<article class="review-card ${i===1?'featured':''} reveal"><div class="review-stars">★★★★★</div><blockquote>“${r.text}”</blockquote><div class="review-user"><img src="${r.image}" alt="Portrait placeholder"/><div><strong>${r.name}</strong><small>${r.place}</small></div></div></article>`).join('')}</div></div></section>
  <section class="section dark"><div class="container" style="max-width:880px;text-align:center"><span class="eyebrow">Your Experience</span><h2 class="section-title" style="margin-inline:auto">Let's create a story <em>worth sharing.</em></h2><p class="section-intro" style="margin:0 auto 25px">Start with a clear conversation about what matters to you and the space you want to create.</p>${buttonLink('/get-a-quote','Start Your Project')}</div></section>`;
}

function renderBlog() {
  const featured = articles[0];
  return `${pageHero('The HomeCraft Journal','Insights & <em>Inspiration</em>','Ideas, perspectives, and practical guidance for creating spaces that feel considered and work beautifully.',images.blog2,[['Home','/'],['Blog','/blog']])}
  <section class="section dark"><div class="container"><div class="section-head"><div><span class="eyebrow">Featured Article</span><h2 class="section-title">Thoughtful ideas for <em>better spaces</em></h2></div><label class="blog-search"><input type="search" id="blog-search" placeholder="Search the journal..." aria-label="Search articles"/><button id="blog-search-clear" aria-label="Clear search">⌕</button></label></div><a class="blog-feature reveal" href="/blog/${featured.slug}" data-link><div class="blog-feature-image">${cardImage(featured.image,featured.title)}</div><div class="blog-feature-copy"><div class="blog-meta"><span>${featured.category}</span><span>${featured.date}</span></div><h2>${featured.title}</h2><p>${featured.excerpt}</p><span class="text-link">Read the Article →</span></div></a><div class="filter-row" id="blog-filters">${['All','Design','Building','Planning','Materials','Renovation','Outdoor'].map((f,i)=>`<button class="filter-btn ${i===0?'active':''}" data-blog-filter="${f}">${f}</button>`).join('')}</div><div class="blog-grid" id="blog-grid">${articles.slice(1).map(a=>`<a class="blog-card reveal" data-category="${a.category.charAt(0)+a.category.slice(1).toLowerCase()}" data-search="${a.title.toLowerCase()} ${a.excerpt.toLowerCase()}" href="/blog/${a.slug}" data-link><div class="blog-card-image">${cardImage(a.image,a.title)}</div><div class="blog-card-copy"><div class="blog-meta"><span>${a.category}</span><span>${a.date}</span></div><h3>${a.title}</h3><p>${a.excerpt}</p><span class="text-link">Read More →</span></div></a>`).join('')}</div><p id="blog-empty" class="price-note" style="display:none">No articles match this search.</p><p class="price-note">Editorial article examples are demonstration content. Review and replace with approved business content before launch.</p></div></section>`;
}

function renderArticle(slug) {
  const a = articles.find(x=>x.slug===slug);
  if (!a) return renderNotFound();
  return `${pageHero(a.category,`${a.title.split(' ').slice(0,3).join(' ')} <em>${a.title.split(' ').slice(3).join(' ')}</em>`,a.excerpt,a.image,[['Home','/'],['Blog','/blog'],[a.title,`/blog/${slug}`]])}
  <section class="section dark"><article class="container article-wrap"><span class="eyebrow">${a.category} · ${a.date}</span><p class="article-lead">A well-considered space begins long before the first material arrives. It starts with the questions we ask, the needs we understand, and the decisions we make together.</p>${cardImage(a.image,a.title).replace('<img','<img class="article-image"')}
  <p>${a.excerpt} In this editorial example, we explore how a clear point of view can help bring a project into focus. The strongest outcomes usually come from balancing aspiration with everyday requirements, and allowing each decision to support the whole.</p><h2>Begin with the way you live</h2><p>Before selecting finishes or settling on a visual style, consider how the space will be used. Think about movement, natural light, storage, privacy, maintenance, and the moments that matter most. A clear brief helps make later choices more coherent.</p><h2>Make material choices with purpose</h2><p>Materials influence atmosphere, durability, and the way a room feels over time. Compare samples in the actual light of the space, understand their care requirements, and consider how they work alongside other surfaces and details.</p><h2>Bring the details together</h2><p>Good design is not a collection of isolated features. Proportion, lighting, transitions, hardware, and finish quality work together. Taking time to review these relationships can make the final result feel calm, balanced, and complete.</p><p><strong>Editorial note:</strong> This is sample blog copy created to demonstrate the article layout. Replace it with approved, fact-checked HomeCraft content before publishing.</p><div style="margin-top:35px">${link('/blog','← Back to Journal','text-link')}</div></article></section>
  <section class="section paper"><div class="container"><div class="section-head"><div><span class="eyebrow">Keep Exploring</span><h2 class="section-title">More from <em>the Journal</em></h2></div></div><div class="blog-grid">${articles.filter(x=>x.slug!==slug).slice(0,3).map(x=>`<a class="blog-card" href="/blog/${x.slug}" data-link><div class="blog-card-image">${cardImage(x.image,x.title)}</div><div class="blog-card-copy"><div class="blog-meta">${x.category}</div><h3>${x.title}</h3><span class="text-link">Read More →</span></div></a>`).join('')}</div></div></section>`;
}

function renderContact() {
  return `${pageHero('Get in Touch','Let’s Build Something <em>Great Together</em>','Have a question or a project in mind? Tell us a little about it and start a conversation with HomeCraft.',images.interior,[['Home','/'],['Contact','/contact']])}
  <section class="section dark"><div class="container contact-layout"><div><span class="eyebrow">Contact Details</span><h2 class="section-title">We'd love to hear <em>what you're imagining.</em></h2><p class="section-intro">Share a few details about your project. The contact information below is intentionally left editable until the business details are confirmed.</p><div class="contact-info-list"><div class="contact-info"><span class="contact-info-icon">⌖</span><div><strong>Our Location</strong><span>Business address to be added</span></div></div><div class="contact-info"><span class="contact-info-icon">↗</span><div><strong>Call Us</strong><span>Business phone number to be added</span></div></div><div class="contact-info"><span class="contact-info-icon">✉</span><div><strong>Email Us</strong><span>Business email address to be added</span></div></div><div class="contact-info"><span class="contact-info-icon">◷</span><div><strong>Business Hours</strong><span>Hours to be confirmed</span></div></div></div></div>
  <form class="form-panel" id="contact-form"><h2>Send an Enquiry</h2><p>Tell us what you have in mind and we'll understand the next best step.</p><div class="form-grid"><div class="form-field"><label for="full-name">Full Name *</label><input id="full-name" name="name" placeholder="Your name" required /></div><div class="form-field"><label for="email">Email Address *</label><input id="email" name="email" type="email" placeholder="you@example.com" required /></div><div class="form-field"><label for="phone">Phone Number</label><input id="phone" name="phone" type="tel" placeholder="Your contact number" /></div><div class="form-field"><label for="service">Select Service</label><select id="service" name="service"><option value="">Choose a service</option>${services.map(s=>`<option>${s.name}</option>`).join('')}</select></div><div class="form-field full"><label for="location">Project Location</label><input id="location" name="location" placeholder="City or project location" /></div><div class="form-field full"><label for="message">Your Message *</label><textarea id="message" name="message" placeholder="Tell us about your project..." required></textarea></div></div><div class="form-foot"><span class="form-note">Demo form: submissions are validated in this prototype but are not sent to a server. Connect an email or CRM endpoint before launch.</span><button class="btn btn-dark" type="submit">Send Enquiry →</button></div><div class="form-status" role="status"></div></form></div></section>
  <section class="section paper compact"><div class="container" style="text-align:center"><span class="eyebrow">Find HomeCraft</span><h2 class="section-title" style="margin-inline:auto">A location map can live <em>right here.</em></h2><p class="section-intro" style="margin:0 auto">Add the verified business address and map embed once the company location is confirmed.</p><div style="margin:28px auto 0;max-width:900px;height:230px;display:grid;place-items:center;background:linear-gradient(135deg,#e9dfd2,#f7f0e7);border:1px solid var(--line-light);color:#6e6251"><div><span style="font-size:28px;color:var(--gold-deep)">⌖</span><div style="font-family:var(--serif);font-size:22px">Location details to be added</div><small>Map integration placeholder</small></div></div></div></section>`;
}

function renderQuote() {
  return `${pageHero('Project Enquiry','Let’s Bring Your <em>Vision to Life</em>','A few thoughtful details will help us understand your project and prepare for a useful first conversation.',images.hero,[['Home','/'],['Get a Quote','/get-a-quote']])}
  <section class="section dark"><div class="container quote-layout"><aside class="quote-side"><span class="eyebrow">Start a Project</span><h2 class="section-title">A clearer brief. <em>A better beginning.</em></h2><p class="section-intro">This short enquiry helps organize the information needed for an initial discussion. You can review your details before finishing.</p><div class="quote-progress" id="quote-progress"><span class="active"><b>01</b> Project Type</span><span><b>02</b> Project Details</span><span><b>03</b> Budget & Timing</span><span><b>04</b> Your Contact</span></div></aside>
  <form class="form-panel" id="quote-form"><div class="quote-step active" data-step="0"><span class="eyebrow">Step 01 / 04</span><h2>What kind of project are you planning?</h2><p>Choose the option that best describes what you have in mind.</p><div class="choice-grid">${['Residential Construction','Commercial Construction','Renovation & Remodeling','Interior Design & Build','Luxury Home Construction','Outdoor Living Spaces'].map((x,i)=>`<label class="choice"><input type="radio" name="projectType" value="${x}" ${i===0?'required':''}/><span>${x}<small>${['A new home or residential build','A workplace, retail, or commercial space','Updating or reworking an existing property','A cohesive interior design and build scope','A custom, high-detail residential project','Terraces, landscaping, and exterior living'][i]}</small></span></label>`).join('')}</div></div>
  <div class="quote-step" data-step="1"><span class="eyebrow">Step 02 / 04</span><h2>Tell us a little more.</h2><p>Share the details that will help define the scope.</p><div class="form-grid"><div class="form-field full"><label for="q-location">Project Location *</label><input id="q-location" name="projectLocation" placeholder="City / area" required /></div><div class="form-field"><label for="q-size">Approx. Property Size</label><input id="q-size" name="size" placeholder="e.g. 2,000 sq ft" /></div><div class="form-field"><label for="q-status">Current Stage</label><select name="stage" id="q-status"><option>Exploring ideas</option><option>Planning / design</option><option>Ready to begin</option><option>Work already underway</option></select></div><div class="form-field full"><label for="q-scope">What work are you considering? *</label><textarea id="q-scope" name="scope" placeholder="Describe the project, spaces, requirements, or priorities..." required></textarea></div></div></div>
  <div class="quote-step" data-step="2"><span class="eyebrow">Step 03 / 04</span><h2>What are your budget and timing preferences?</h2><p>These details help shape an appropriate next conversation.</p><div class="form-grid"><div class="form-field"><label for="q-budget">Preferred Budget Range</label><select id="q-budget" name="budget"><option value="">Select a range</option><option>To be discussed</option><option>Under 25,000</option><option>25,000–75,000</option><option>75,000–150,000</option><option>150,000+</option></select></div><div class="form-field"><label for="q-timeline">Preferred Start</label><select id="q-timeline" name="timeline"><option>Flexible</option><option>As soon as practical</option><option>Within 1–3 months</option><option>Within 3–6 months</option><option>More than 6 months</option></select></div><div class="form-field full"><label for="q-notes">Anything else we should know?</label><textarea id="q-notes" name="notes" placeholder="Any preferences, constraints, or inspiration... "></textarea></div></div></div>
  <div class="quote-step" data-step="3"><span class="eyebrow">Step 04 / 04</span><h2>How can we reach you?</h2><p>Add your contact details. Review your enquiry before submitting.</p><div class="form-grid"><div class="form-field"><label for="q-name">Full Name *</label><input id="q-name" name="name" required placeholder="Your name" /></div><div class="form-field"><label for="q-email">Email Address *</label><input id="q-email" name="email" type="email" required placeholder="you@example.com" /></div><div class="form-field full"><label for="q-phone">Phone Number</label><input id="q-phone" name="phone" type="tel" placeholder="Your contact number" /></div></div><p class="price-note" style="color:#776d60">Prototype only: your details are not transmitted or stored. Connect a secure enquiry endpoint before accepting real submissions.</p></div>
  <div class="quote-nav"><button type="button" class="btn btn-outline" id="quote-back" disabled style="color:#211d17;border-color:#c7b99f">← Back</button><button type="button" class="btn btn-dark" id="quote-next">Continue →</button><button type="submit" class="btn btn-dark" id="quote-submit" style="display:none">Review & Finish →</button></div><div class="form-status" id="quote-status" role="status"></div></form></div></section>`;
}

function renderPolicy(kind) {
  const privacy = kind === 'privacy-policy';
  const title = privacy ? 'Privacy <em>Policy</em>' : 'Terms of <em>Service</em>';
  const intro = privacy ? 'A clear explanation of how personal information may be handled when you contact HomeCraft.' : 'The general terms that may apply when using this website and enquiring about HomeCraft services.';
  const sections = privacy ? [
    ['Information You Provide','If you submit an enquiry, the business may receive details such as your name, email address, phone number, project location, and message. The actual collection and handling process must be configured by the site owner.'],
    ['How Information May Be Used','Enquiry information may be used to respond to your request, discuss project requirements, and provide relevant follow-up. Do not use this prototype to collect real personal information until a secure form endpoint and retention policy are configured.'],
    ['Cookies and Analytics','No analytics or advertising trackers are configured in this prototype. Add a clear disclosure and consent mechanism if analytics or marketing tools are introduced.'],
    ['Contact','Add the verified business contact details and a privacy contact before publishing this policy.']
  ] : [
    ['Website Content','The website is a design prototype. Portfolio images, sample descriptions, and sample text should be replaced or verified before being presented as factual company information.'],
    ['Project Enquiries','Submitting an enquiry on a live site does not itself create a construction contract. Any project scope, price, timeline, responsibilities, and terms should be set out in a separate written agreement.'],
    ['Third-Party Services','The site may use external image, font, hosting, or form providers. Their terms and privacy practices should be reviewed before the production website is launched.'],
    ['Contact','Add verified legal entity information and business contact details before publishing these terms.']
  ];
  return `${pageHero('Website Information',title,intro,images.interior,[['Home','/'],[privacy?'Privacy Policy':'Terms of Service',`/${kind}`]])}<section class="section dark"><article class="container article-wrap">${sections.map(([h,p])=>`<h2>${h}</h2><p>${p}</p>`).join('')}<p><strong>Important:</strong> This is a starter policy layout, not legal advice. Have the final wording reviewed for the business's jurisdiction and actual data practices.</p></article></section>`;
}

function renderNotFound() {
  return `<section class="hero" style="--hero-image:url('${images.hero}');min-height:100vh;height:auto"><div class="hero-content" style="text-align:center;padding:130px 0 100px"><span class="eyebrow">A Small Detour</span><h1 class="hero-title" style="font-size:clamp(90px,16vw,180px);max-width:none">404<span style="font-size:.48em;line-height:1.2">Page Not Found.</span></h1><p class="hero-copy" style="margin-inline:auto">The page you're looking for may have moved, or the link may be out of date.</p>${buttonLink('/','Back to Home')}</div></section>`;
}

function currentPath() {
  return decodeURIComponent(window.location.pathname.replace(/\/+$/, '') || '/');
}

function render() {
  const path = currentPath();
  const app = document.getElementById('app');
  let content;
  if (path === '/') content = renderHome();
  else if (path === '/services') content = renderServices();
  else if (path.startsWith('/services/')) content = renderServiceDetail(path.split('/')[2]);
  else if (path === '/about') content = renderAbout();
  else if (path === '/pricing') content = renderPricing();
  else if (path === '/projects') content = renderProjects();
  else if (path.startsWith('/projects/')) content = renderProjectDetail(path.split('/')[2]);
  else if (path === '/testimonials') content = renderTestimonials();
  else if (path === '/blog') content = renderBlog();
  else if (path.startsWith('/blog/')) content = renderArticle(path.split('/')[2]);
  else if (path === '/contact') content = renderContact();
  else if (path === '/get-a-quote') content = renderQuote();
  else if (path === '/privacy-policy' || path === '/terms-of-service') content = renderPolicy(path.slice(1));
  else content = renderNotFound();

  document.getElementById('site-header').innerHTML = renderHeader(path);
  document.getElementById('site-footer').innerHTML = renderFooter();
  app.innerHTML = content;
  app.classList.remove('page-enter');
  void app.offsetWidth;
  app.classList.add('page-enter');
  document.title = `${pageTitle(path)} | HomeCraft`;
  document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription(path));
  if (lenisInstance) lenisInstance.scrollTo(0, { immediate: true }); else window.scrollTo({ top: 0, behavior: 'auto' });
  initPageInteractions();
  observeReveals();
  initLenis();
  closeMobileMenu(false);
}

function pageTitle(path) {
  if (path === '/') return 'Build Better. Live Better.';
  if (path.startsWith('/services/')) return services.find(s=>s.slug===path.split('/')[2])?.name || 'Service Details';
  if (path.startsWith('/projects/')) return projects.find(p=>p.slug===path.split('/')[2])?.title || 'Project Details';
  if (path.startsWith('/blog/')) return articles.find(a=>a.slug===path.split('/')[2])?.title || 'Journal';
  return ({'/services':'Services','/about':'About Us','/pricing':'Pricing','/projects':'Our Work','/testimonials':'Testimonials','/blog':'Journal','/contact':'Contact','/get-a-quote':'Get a Quote','/privacy-policy':'Privacy Policy','/terms-of-service':'Terms of Service'})[path] || 'Page Not Found';
}
function pageDescription(path) {
  if (path === '/') return 'HomeCraft — thoughtful construction, exceptional craftsmanship, and spaces made to live better.';
  return `${pageTitle(path)} at HomeCraft. Thoughtful construction, considered design, and a better building experience.`;
}
function prefersReducedMotion() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

let lenisInstance = null;
let lenisLoaded = false;
async function initLenis() {
  if (prefersReducedMotion()) return;
  if (!lenisLoaded) {
    lenisLoaded = true;
    try {
      const module = await import('https://cdn.jsdelivr.net/npm/lenis@1.1.20/+esm');
      const Lenis = module.default;
      if (!lenisInstance) {
        lenisInstance = new Lenis({ duration: 1.05, smoothWheel: true, wheelMultiplier: .9, touchMultiplier: 1.05, anchors: { offset: -80 } });
        const raf = (time) => { lenisInstance?.raf(time); requestAnimationFrame(raf); };
        requestAnimationFrame(raf);
        window.__homecraftLenis = lenisInstance;
      }
    } catch (e) {
      // Native smooth scrolling remains available if the optional CDN cannot load.
      document.documentElement.style.scrollBehavior = 'smooth';
    }
  }
}

function navigate(path) {
  if (!path || path === '#') return;
  if (path.startsWith('#')) {
    document.querySelector(path)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    return;
  }
  if (path === currentPath()) return;
  const update = () => {
    history.pushState({}, '', path);
    render();
  };
  if (document.startViewTransition && !prefersReducedMotion()) document.startViewTransition(update);
  else update();
}

document.addEventListener('click', (event) => {
  const anchor = event.target.closest('a[data-link]');
  if (!anchor) return;
  const href = anchor.getAttribute('href');
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || anchor.target === '_blank') return;
  event.preventDefault();
  navigate(href);
});
window.addEventListener('popstate', render);
window.addEventListener('scroll', () => {
  document.getElementById('site-header')?.classList.toggle('scrolled', window.scrollY > 42);
}, { passive: true });

function openMobileMenu() {
  const nav = document.getElementById('mobile-nav');
  const toggle = document.getElementById('menu-toggle');
  if (!nav) return;
  nav.classList.add('open'); nav.setAttribute('aria-hidden','false');
  toggle?.setAttribute('aria-expanded','true'); document.body.classList.add('menu-open');
}
function closeMobileMenu(focusToggle = true) {
  const nav = document.getElementById('mobile-nav');
  const toggle = document.getElementById('menu-toggle');
  nav?.classList.remove('open'); nav?.setAttribute('aria-hidden','true');
  toggle?.setAttribute('aria-expanded','false'); document.body.classList.remove('menu-open');
  if (focusToggle) toggle?.focus();
}
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message; toast.classList.add('show');
  clearTimeout(showToast.timer); showToast.timer = setTimeout(()=>toast.classList.remove('show'), 3600);
}
function observeReveals() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || prefersReducedMotion()) { items.forEach(x=>x.classList.add('visible')); return; }
  const observer = new IntersectionObserver((entries, obs) => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); } }), { threshold: .12, rootMargin: '0px 0px -35px 0px' });
  items.forEach(item => observer.observe(item));
}
function initPageInteractions() {
  document.getElementById('menu-toggle')?.addEventListener('click', openMobileMenu);
  document.getElementById('mobile-close')?.addEventListener('click', ()=>closeMobileMenu());
  document.querySelectorAll('.mobile-nav a[data-link]').forEach(a=>a.addEventListener('click',()=>closeMobileMenu(false)));

  document.querySelectorAll('.faq-question').forEach(btn => btn.addEventListener('click',()=>btn.closest('.faq-item').classList.toggle('open')));

  document.getElementById('show-film')?.addEventListener('click',()=>openModal(images.interior,'HomeCraft visual showcase — add a real project film URL to enable video playback.'));

  let reviewIndex = 0;
  const updateReview = () => {
    const r = reviews[reviewIndex];
    const quote = document.getElementById('home-quote');
    if (!quote) return;
    quote.style.opacity = 0;
    setTimeout(()=>{
      quote.textContent = r.text;
      document.getElementById('home-client').textContent = r.name;
      document.getElementById('home-location').textContent = r.place;
      document.getElementById('home-avatar').src = r.image;
      quote.style.opacity = 1;
    },180);
  };
  document.getElementById('review-prev')?.addEventListener('click',()=>{reviewIndex=(reviewIndex+reviews.length-1)%reviews.length;updateReview();});
  document.getElementById('review-next')?.addEventListener('click',()=>{reviewIndex=(reviewIndex+1)%reviews.length;updateReview();});

  document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active')); btn.classList.add('active');
    const value=btn.dataset.filter;
    document.querySelectorAll('#project-gallery .project-card').forEach(card=>{card.classList.toggle('hidden', value!=='All' && card.dataset.category!==value);});
  }));

  let activeBlogCategory = 'All';
  const blogSearch = document.getElementById('blog-search');
  const filterBlog = () => {
    const q=(blogSearch?.value||'').toLowerCase().trim();
    let visible=0;
    document.querySelectorAll('#blog-grid .blog-card').forEach(card=>{
      const cat=card.dataset.category;
      const matchCategory=activeBlogCategory==='All'||cat===activeBlogCategory;
      const matchSearch=!q||card.dataset.search.includes(q);
      const show=matchCategory&&matchSearch; card.style.display=show?'block':'none'; if(show)visible++;
    });
    const empty=document.getElementById('blog-empty'); if(empty)empty.style.display=visible?'none':'block';
  };
  blogSearch?.addEventListener('input',filterBlog);
  document.getElementById('blog-search-clear')?.addEventListener('click',()=>{if(blogSearch){blogSearch.value='';filterBlog();}});
  document.querySelectorAll('[data-blog-filter]').forEach(btn=>btn.addEventListener('click',()=>{
    document.querySelectorAll('[data-blog-filter]').forEach(x=>x.classList.remove('active'));btn.classList.add('active');activeBlogCategory=btn.dataset.blogFilter;filterBlog();
  }));

  const contactForm=document.getElementById('contact-form');
  contactForm?.addEventListener('submit',e=>{
    e.preventDefault();
    if(!contactForm.reportValidity())return;
    const status=contactForm.querySelector('.form-status');
    status.textContent='Your enquiry passed the form checks. This prototype is not connected to an inbox yet — connect a backend endpoint before launch.';
    status.classList.add('show'); contactForm.reset();
  });

  initQuoteWizard();
}

function openModal(image, caption) {
  const modal=document.createElement('div'); modal.className='modal-backdrop'; modal.innerHTML=`<div class="modal" role="dialog" aria-modal="true"><button class="modal-close" aria-label="Close">×</button><img src="${image}" alt="HomeCraft visual"/><div class="modal-caption">${caption}</div></div>`;
  document.body.appendChild(modal);
  const close=()=>modal.remove(); modal.querySelector('.modal-close').addEventListener('click',close); modal.addEventListener('click',e=>{if(e.target===modal)close();});
  document.addEventListener('keydown',function esc(e){if(e.key==='Escape'){close();document.removeEventListener('keydown',esc);}});
}

function initQuoteWizard() {
  const form=document.getElementById('quote-form');
  if(!form)return;
  let step=0;
  const steps=[...form.querySelectorAll('.quote-step')];
  const progress=[...document.querySelectorAll('#quote-progress span')];
  const back=document.getElementById('quote-back'), next=document.getElementById('quote-next'), submit=document.getElementById('quote-submit');
  const status=document.getElementById('quote-status');
  const show=()=>{
    steps.forEach((el,i)=>el.classList.toggle('active',i===step));
    progress.forEach((el,i)=>el.classList.toggle('active',i<=step));
    back.disabled=step===0; back.style.opacity=step===0?'.4':'1';
    next.style.display=step===steps.length-1?'none':'inline-flex'; submit.style.display=step===steps.length-1?'inline-flex':'none';
    status.classList.remove('show');
  };
  const valid=()=>{
    const fields=[...steps[step].querySelectorAll('input[required],textarea[required],select[required]')];
    for(const field of fields){
      if(field.type==='radio'){
        if(!steps[step].querySelector(`input[name="${field.name}"]:checked`)){field.setCustomValidity('Please select a project type.');field.reportValidity();field.setCustomValidity('');return false;}
      } else if(!field.checkValidity()){field.reportValidity();return false;}
    }
    return true;
  };
  next.addEventListener('click',()=>{if(!valid())return;step=Math.min(step+1,steps.length-1);show();});
  back.addEventListener('click',()=>{step=Math.max(0,step-1);show();});
  form.addEventListener('submit',e=>{
    e.preventDefault(); if(!valid())return;
    const selected=form.querySelector('input[name="projectType"]:checked')?.value||'Project enquiry';
    status.textContent=`Your ${selected.toLowerCase()} enquiry is complete in this demo. No details have been transmitted; connect a secure form endpoint before accepting live enquiries.`;
    status.classList.add('show');
    form.querySelectorAll('input,textarea,select,button').forEach(el=>{if(el.type!=='button')el.disabled=true;});
    submit.textContent='Enquiry Prepared ✓';
  });
}

render();
