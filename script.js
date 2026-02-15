// === NexaByte — Digital Agency JavaScript ===

// === DATA ===
const servicesData = [
    {
        id: 'web', icon: '💻', title: 'Web Design & Development', desc: 'Stunning, high-performance websites that convert visitors into customers.', features: ['Custom Design', 'Responsive', 'Fast Loading'],
        full: 'We craft beautiful, conversion-focused websites using modern technologies. Every site is SEO-optimized, mobile-friendly, and built for speed.',
        deliverables: ['Custom UI/UX Design', 'Frontend & Backend Development', 'CMS Integration', 'SEO Optimization', 'Performance Tuning'],
        timeline: '4-8 weeks', tiers: [{ name: 'Starter', price: '$1,500', d: 'Landing page' }, { name: 'Business', price: '$4,500', d: 'Multi-page site' }, { name: 'Enterprise', price: '$12,000+', d: 'Full platform' }]
    },
    {
        id: 'app', icon: '📱', title: 'Mobile App Development', desc: 'Native and cross-platform apps for iOS and Android.', features: ['iOS & Android', 'Cross-Platform', 'Scalable'],
        full: 'From concept to App Store — we build performant mobile apps with React Native, Flutter, or native Swift/Kotlin.',
        deliverables: ['UX Research & Wireframes', 'UI Design', 'App Development', 'API Integration', 'App Store Submission'],
        timeline: '8-16 weeks', tiers: [{ name: 'MVP', price: '$5,000', d: 'Core features' }, { name: 'Standard', price: '$15,000', d: 'Full app' }, { name: 'Enterprise', price: '$30,000+', d: 'Complex platform' }]
    },
    {
        id: 'brand', icon: '🎨', title: 'Graphic Design & Branding', desc: 'Memorable brand identities that tell your story.', features: ['Logo Design', 'Brand Kit', 'Print Ready'],
        full: 'We create cohesive brand identities — from logo to full visual system — that make lasting impressions.',
        deliverables: ['Logo Design', 'Brand Guidelines', 'Business Cards', 'Social Media Kit', 'Marketing Collateral'],
        timeline: '2-4 weeks', tiers: [{ name: 'Starter', price: '$800', d: 'Logo + basics' }, { name: 'Pro', price: '$2,500', d: 'Full brand kit' }, { name: 'Premium', price: '$6,000+', d: 'Complete identity' }]
    },
    {
        id: 'seo', icon: '🔍', title: 'Digital Marketing & SEO', desc: 'Data-driven strategies that bring the right audience to you.', features: ['SEO Audit', 'PPC Ads', 'Analytics'],
        full: 'We grow your online visibility through SEO, Google Ads, email marketing, and conversion optimization.',
        deliverables: ['SEO Audit & Strategy', 'Keyword Research', 'On-page/Off-page SEO', 'PPC Campaign Setup', 'Monthly Reporting'],
        timeline: 'Ongoing (3+ months)', tiers: [{ name: 'Starter', price: '$500/mo', d: 'SEO basics' }, { name: 'Growth', price: '$1,500/mo', d: 'Full SEO + PPC' }, { name: 'Scale', price: '$3,500+/mo', d: 'Complete strategy' }]
    },
    {
        id: 'social', icon: '📢', title: 'Social Media Management', desc: 'Strategic content and community management for growth.', features: ['Content Plan', 'Scheduling', 'Growth'],
        full: 'We manage your social presence end-to-end — strategy, content creation, posting, and community engagement.',
        deliverables: ['Social Strategy', 'Content Calendar', 'Post Design & Copy', 'Community Management', 'Analytics Reports'],
        timeline: 'Ongoing monthly', tiers: [{ name: 'Basic', price: '$400/mo', d: '2 platforms' }, { name: 'Pro', price: '$1,000/mo', d: '4 platforms' }, { name: 'Agency', price: '$2,500+/mo', d: 'Full management' }]
    },
    {
        id: 'video', icon: '🎬', title: 'Video Editing & Motion', desc: 'Professional video and motion graphics that captivate.', features: ['Editing', 'Animation', 'Reels/Shorts'],
        full: 'From promotional videos to social reels and animated explainers — we bring your vision to life.',
        deliverables: ['Video Editing', 'Motion Graphics', 'Animated Logos', 'Social Media Reels', 'Explainer Videos'],
        timeline: '1-3 weeks per project', tiers: [{ name: 'Basic', price: '$300', d: 'Short edit' }, { name: 'Pro', price: '$1,200', d: 'Full production' }, { name: 'Premium', price: '$3,000+', d: 'Animation + VFX' }]
    },
    {
        id: 'uiux', icon: '✏️', title: 'UI/UX Design', desc: 'User-centered interfaces that are beautiful and intuitive.', features: ['Wireframes', 'Prototypes', 'User Testing'],
        full: 'We design digital experiences people love — research-backed, tested, and optimized for engagement.',
        deliverables: ['User Research', 'Wireframes', 'High-fidelity Mockups', 'Interactive Prototypes', 'Usability Testing'],
        timeline: '3-6 weeks', tiers: [{ name: 'Basic', price: '$1,200', d: 'Key screens' }, { name: 'Standard', price: '$3,500', d: 'Full app design' }, { name: 'Enterprise', price: '$8,000+', d: 'Design system' }]
    },
    {
        id: 'content', icon: '📝', title: 'Content Writing & Copy', desc: 'Persuasive, SEO-optimized content that drives action.', features: ['Blog Posts', 'Web Copy', 'Email'],
        full: 'Words that convert. We write compelling website copy, blog content, emails, and ad copy tailored to your brand voice.',
        deliverables: ['Website Copywriting', 'Blog Articles', 'Email Sequences', 'Ad Copy', 'Content Strategy'],
        timeline: '1-2 weeks per deliverable', tiers: [{ name: 'Basic', price: '$200', d: 'Per article' }, { name: 'Monthly', price: '$800/mo', d: '4 articles' }, { name: 'Full Service', price: '$2,000+/mo', d: 'Complete content' }]
    },
    {
        id: 'ai', icon: '🤖', title: 'AI & Automation Solutions', desc: 'Leverage cutting-edge AI to streamline and scale.', features: ['AI Chatbots', 'Automation', 'Custom Tools'], featured: true,
        full: 'We integrate AI chatbots, workflow automation, and custom tools that save time, cut costs, and scale your operations.',
        deliverables: ['AI Chatbot Setup', 'Workflow Automation', 'Custom AI Tools', 'CRM Integration', 'Training & Support'],
        timeline: '2-6 weeks', tiers: [{ name: 'Starter', price: '$1,500', d: 'Basic automation' }, { name: 'Pro', price: '$5,000', d: 'Full AI setup' }, { name: 'Enterprise', price: '$15,000+', d: 'Custom solutions' }]
    }
];

const portfolioData = [
    { title: 'TechWave Platform Redesign', cat: 'web', tag: 'Web Design', desc: '+340% traffic increase', color: 'linear-gradient(135deg,#6366f1,#8b5cf6)' },
    { title: 'BloomCo Mobile App', cat: 'app', tag: 'Mobile App', desc: '50K+ downloads in 3 months', color: 'linear-gradient(135deg,#ec4899,#f43f5e)' },
    { title: 'Artistry Brand Identity', cat: 'brand', tag: 'Branding', desc: 'Complete visual overhaul', color: 'linear-gradient(135deg,#f59e0b,#f97316)' },
    { title: 'ScaleUp SEO Campaign', cat: 'marketing', tag: 'Marketing', desc: '#1 Google ranking in 90 days', color: 'linear-gradient(135deg,#14b8a6,#06b6d4)' },
    { title: 'LaunchPad E-commerce', cat: 'web', tag: 'Web Development', desc: '$2M+ revenue in year one', color: 'linear-gradient(135deg,#8b5cf6,#6366f1)' },
    { title: 'FitLife Fitness App', cat: 'app', tag: 'Mobile App', desc: '4.9★ App Store rating', color: 'linear-gradient(135deg,#22c55e,#14b8a6)' }
];

const testimonialsData = [
    { text: '"NexaByte completely transformed our online presence. Traffic grew 340% in 6 months."', name: 'James Martinez', role: 'CEO, TechWave', color: 'linear-gradient(135deg,#6366f1,#8b5cf6)', initials: 'JM' },
    { text: '"From branding to our mobile app — NexaByte handled everything flawlessly."', name: 'Sarah Patel', role: 'Founder, BloomCo', color: 'linear-gradient(135deg,#ec4899,#f43f5e)', initials: 'SP' },
    { text: '"They delivered our entire platform in 8 weeks — on time and under budget."', name: 'Alex Kim', role: 'CTO, ScaleUp', color: 'linear-gradient(135deg,#14b8a6,#06b6d4)', initials: 'AK' }
];

const blogData = [
    { title: '10 Website Mistakes Costing You Customers', cat: 'Strategy', date: 'Feb 12, 2026', desc: 'Your website might be driving visitors away. Here\'s a checklist of common conversion killers.', color: 'linear-gradient(135deg,#6366f1,#8b5cf6)' },
    { title: 'How AI Chatbots Are Revolutionizing Customer Service', cat: 'AI & Automation', date: 'Feb 8, 2026', desc: 'Explore AI-powered chat solutions that handle 80% of queries instantly.', color: 'linear-gradient(135deg,#ec4899,#f43f5e)' },
    { title: 'The Ultimate Guide to Brand Identity for Startups', cat: 'Design', date: 'Feb 3, 2026', desc: 'Everything you need to create a memorable brand identity from scratch.', color: 'linear-gradient(135deg,#14b8a6,#06b6d4)' }
];

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => document.getElementById('preloader').classList.add('hide'), 800);
    renderServices();
    renderPortfolio('all');
    renderTestimonials();
    renderBlog();
    setupNav();
    setupFilters();
    setupForm();
    setupScrollEffects();
    animateStats();
});

// === RENDER FUNCTIONS ===
function renderServices() {
    const grid = document.getElementById('servicesGrid');
    grid.innerHTML = servicesData.map(s => `
    <div class="service-card ${s.featured ? 'featured' : ''}" data-service="${s.id}">
      <div class="service-icon"><span style="font-size:1.8rem">${s.icon}</span></div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <ul class="service-features">${s.features.map(f => `<li>${f}</li>`).join('')}</ul>
      <button class="service-link" onclick="openServiceModal('${s.id}')">Learn More →</button>
    </div>
  `).join('');
}

function renderPortfolio(filter) {
    const grid = document.getElementById('portfolioGrid');
    const items = filter === 'all' ? portfolioData : portfolioData.filter(p => p.cat === filter);
    grid.innerHTML = items.map(p => `
    <div class="pf-card">
      <div class="pf-img" style="background:${p.color}"></div>
      <div class="pf-overlay">
        <span class="pf-tag">${p.tag}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </div>
    </div>
  `).join('');
}

function renderTestimonials() {
    const track = document.getElementById('testimonialTrack');
    track.innerHTML = testimonialsData.map(t => `
    <div class="testimonial-card">
      <div class="t-stars">★★★★★</div>
      <p>${t.text}</p>
      <div class="t-author">
        <div class="t-avatar" style="background:${t.color}">${t.initials}</div>
        <div><strong>${t.name}</strong><span>${t.role}</span></div>
      </div>
    </div>
  `).join('');
}

function renderBlog() {
    const grid = document.getElementById('blogGrid');
    grid.innerHTML = blogData.map(b => `
    <article class="blog-card">
      <div class="blog-img" style="background:${b.color}"><span class="blog-cat">${b.cat}</span></div>
      <div class="blog-body">
        <time>${b.date}</time>
        <h3>${b.title}</h3>
        <p>${b.desc}</p>
        <a href="#" class="read-more">Read Article →</a>
      </div>
    </article>
  `).join('');
}

// === SERVICE MODAL ===
function openServiceModal(serviceId) {
    const s = servicesData.find(x => x.id === serviceId);
    if (!s) return;
    const body = document.getElementById('serviceModalBody');
    body.innerHTML = `
    <h2>${s.icon} ${s.title}</h2>
    <p>${s.full}</p>
    <h4>What You Get</h4>
    <ul>${s.deliverables.map(d => `<li>${d}</li>`).join('')}</ul>
    <h4>Timeline</h4>
    <p>${s.timeline}</p>
    <h4>Pricing</h4>
    <div class="pricing-tiers">
      ${s.tiers.map(t => `<div class="tier"><div class="tier-name">${t.name}</div><div class="tier-price">${t.price}</div><div class="tier-desc">${t.d}</div></div>`).join('')}
    </div>
    <a href="#contact" class="btn btn-primary btn-full" onclick="closeServiceModal()" style="margin-top:20px">Request a Quote</a>
  `;
    document.getElementById('serviceModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeServiceModal() {
    document.getElementById('serviceModal').classList.remove('active');
    document.body.style.overflow = '';
}

// === PORTFOLIO FILTERS ===
function setupFilters() {
    document.querySelectorAll('.pf-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.pf-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderPortfolio(btn.dataset.filter);
        });
    });
}

// === NAV ===
function setupNav() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.getElementById('navbar');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    });

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        updateActiveNav();
    });

    // Close modal on overlay click
    document.getElementById('serviceModal').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) closeServiceModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { closeServiceModal(); closeSuccess(); }
    });
}

function updateActiveNav() {
    const sections = ['home', 'services', 'portfolio', 'about', 'blog', 'contact'];
    let current = 'home';
    sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 150) current = id;
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
}

// === FORM ===
function setupForm() {
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        document.getElementById('successModal').classList.add('active');
        document.body.style.overflow = 'hidden';
        e.target.reset();
    });
}

function closeSuccess() {
    document.getElementById('successModal').classList.remove('active');
    document.body.style.overflow = '';
}

// === STATS ANIMATION ===
function animateStats() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                document.querySelectorAll('.stat-number').forEach(num => {
                    const target = parseInt(num.dataset.target);
                    let current = 0;
                    const step = Math.max(1, Math.floor(target / 60));
                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) { current = target; clearInterval(timer); }
                        num.textContent = current;
                    }, 25);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    const statsEl = document.querySelector('.stats-section');
    if (statsEl) observer.observe(statsEl);
}

// === SCROLL REVEAL ===
function setupScrollEffects() {
    const revealEls = document.querySelectorAll('.service-card,.why-card,.pf-card,.testimonial-card,.blog-card');
    revealEls.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    revealEls.forEach(el => observer.observe(el));
}
