/* ==========================================================================
   SPADE SOLUTION — Structured Content, Services, Work & Analytics Data
   ========================================================================== */

window.Spade = window.Spade || {};

window.Spade.DATA = {
  brand: {
    name: 'Spade Solution',
    tagline: 'Find Problems. Build Solutions.',
    email: 'sales@spadesolution.com',
    phone: '+1 (555) 842-9310',
    hours: 'Global coverage · Mon–Sat, 24h reply SLA',
    location: 'Operating Worldwide — Remote-First Studio & Consultancy'
  },

  hero: {
    eyebrow: 'Global Problem-Solving Studio & Consultancy',
    headlineStart: 'We find what slows growth. Then we',
    headlineHighlight: 'engineer',
    headlineEnd: 'the solution.',
    copy: 'Spade Solution partners with real estate agencies, growing brands, and enterprises across every industry—delivering high-retention video editing for all types of businesses, SEO & script writing, analytical tools, custom websites, and sales consultancy in one smooth engine.',
    primaryCta: 'Start a Project With Sales',
    secondaryCta: 'Explore All Services'
  },

  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'work', label: 'Work' },
    { id: 'consultancy', label: 'Analytics & Advisory' },
    { id: 'contact', label: 'Contact Sales' }
  ],

  marqueeItems: [
    'Real Estate Video Editing',
    'Video Editing for All Businesses',
    'Global Post-Production',
    'SEO & Script Writing',
    'Enterprise Analytics Tools',
    'Custom Website Creation',
    'Sales & Forum Consultancy'
  ],

  services: [
    {
      id: 'video-realestate',
      category: 'video',
      title: 'Real Estate Video Editing',
      badge: 'Flagship Studio',
      accent: 'default',
      image: 'assets/service-realestate.jpg',
      summary: 'Cinematic listing films, drone speed-ramps, twilight color grading, and vertical reels engineered to convert property views into private tours.',
      features: [
        '4K drone & walkthrough storytelling',
        'High-retention Instagram / TikTok / YouTube Shorts',
        'Agent voiceover pacing & animated callouts',
        '48-hour rapid listing turnaround worldwide'
      ],
      metric: '3.4× faster inquiries'
    },
    {
      id: 'video-all-business',
      category: 'video',
      title: 'Video Editing for All Businesses',
      badge: 'All Industries',
      accent: 'default',
      image: 'assets/service-video-editing.jpg',
      summary: 'High-retention commercial films, product demos, founder thought leadership, social reels, and paid ad creatives tailored for every type of business worldwide.',
      features: [
        'E-commerce, SaaS, hospitality, local & B2B brand edits',
        'High-retention Reels, Shorts, TikTok & YouTube videos',
        'Clean color grading, motion graphics & sound design',
        'Consistent brand identity across every campaign'
      ],
      metric: '+62% avg engagement'
    },
    {
      id: 'video-global',
      category: 'video',
      title: 'Global Video Production & Retainers',
      badge: 'Worldwide Delivery',
      accent: 'yellow',
      image: null,
      summary: 'Dedicated editing pods serving companies across North America, Europe, the Middle East, and APAC with predictable quality and time-zone handoffs.',
      features: [
        'Brand films, SaaS demos & founder thought leadership',
        'Sound design, motion graphics & subtitles',
        'Scalable monthly editing credits'
      ],
      metric: '18+ countries served'
    },
    {
      id: 'seo-scripts',
      category: 'growth',
      title: 'SEO & Script Writing',
      badge: 'Organic Engine',
      accent: 'cream',
      image: null,
      summary: 'Every frame and landing page backed by search demand. We write scroll-stopping video scripts and maintain full technical and content SEO.',
      features: [
        'Hook-engineered video & ad scripts',
        'Keyword clustering & on-page SEO upkeep',
        'YouTube SEO titles, chapters & metadata',
        'Monthly ranking & organic traffic sprints'
      ],
      metric: '+148% organic reach'
    },
    {
      id: 'analytics-enterprise',
      category: 'tech',
      title: 'Enterprise Analytical Tools',
      badge: 'Data & BI',
      accent: 'orange',
      image: 'assets/service-enterprise.jpg',
      summary: 'Custom analytics dashboards and executive reporting tools that unify sales, content ROI, pipeline velocity, and operational bottlenecks in one clear view.',
      features: [
        'Tailored KPI dashboards for leadership teams',
        'Lead-to-revenue attribution & funnel diagnostics',
        'Automated weekly Slack/email executive digests',
        'Real-time alerts when conversion dips'
      ],
      metric: '100% pipeline clarity'
    },
    {
      id: 'web-creation',
      category: 'tech',
      title: 'Custom Website Creation',
      badge: 'High-Converting Web',
      accent: 'cream',
      image: null,
      summary: 'Fast, aesthetic, conversion-focused websites engineered with smooth tile transitions, mobile precision, accessible UI, and SEO built in from day one.',
      features: [
        'Landing pages & multi-page brand flagships',
        'Fluid transitions & interactive storytelling',
        'Speed-optimized, responsive across all screens',
        'Lead capture forms wired directly to sales'
      ],
      metric: '2.8× lead conversion'
    },
    {
      id: 'business-consultancy',
      category: 'advisory',
      title: 'Business & Sales Consultancy',
      badge: 'Strategic Advisory',
      accent: 'yellow',
      image: null,
      summary: 'Hands-on problem finding and resolution. We strengthen business forums and communities, refine sales playbooks, and remove friction stalling revenue.',
      features: [
        'Deep business problem & bottleneck audits',
        'Business forum & community growth strategy',
        'Sales script, pipeline & closing optimization',
        'Executive roadmap sessions with action owners'
      ],
      metric: '+41% average sales lift'
    }
  ],

  problemSolutions: [
    {
      id: 'realestate',
      num: '01',
      label: 'Real Estate Agencies',
      sub: 'Properties sit too long despite great photos',
      problem: 'Listings blend together online, drone footage stays unedited, and agents lack consistent short-form video + local SEO to capture serious buyers first.',
      solution: 'Spade Solution turns raw walkthroughs into high-retention listing films, writes compelling agent scripts, optimizes YouTube & local search, and drives traffic to a dedicated inquiry page.',
      impact: '3.4× more qualified tour requests in 60 days',
      services: ['Real Estate Editing', 'Script Writing', 'Local SEO', 'Lead Landing Page']
    },
    {
      id: 'brands',
      num: '02',
      label: 'All Growing Businesses',
      sub: 'Inconsistent video presence stalls buyer trust',
      problem: 'Brands, agencies, and local businesses struggle to stand out online when raw footage sits unedited and content looks generic across social and ad channels.',
      solution: 'We craft scroll-stopping commercial edits, product stories, founder reels, SEO-optimized scripts, and crisp landing pages tailored to any industry worldwide.',
      impact: '+62% engagement & inbound lead lift',
      services: ['Business Video Editing', 'SEO Maintenance', 'Conversion Web Design']
    },
    {
      id: 'enterprise',
      num: '03',
      label: 'Growing Enterprises',
      sub: 'Disconnected data and invisible bottlenecks',
      problem: 'Teams run marketing, video, and sales across spreadsheets with zero unified visibility into which channels actually close revenue.',
      solution: 'We build bespoke enterprise analytics dashboards that connect campaign performance, content engagement, and CRM pipeline health so leaders act on live truth.',
      impact: '11 hours saved weekly per leadership team',
      services: ['Enterprise Analytics', 'Custom Web Portals', 'Sales Consultancy']
    },
    {
      id: 'forums',
      num: '04',
      label: 'Business Forums & Sales Teams',
      sub: 'Stalled engagement & inconsistent closing rates',
      problem: 'Founders and sales leaders host forums, webinars, and discovery calls that generate conversation—but fail to turn engagement into compounding revenue.',
      solution: 'Our consultancy maps every drop-off point, redesigns the forum engagement loop, tightens sales messaging, and installs repeatable follow-up content systems.',
      impact: '+41% uplift in sales conversion velocity',
      services: ['Business Consultancy', 'Forum Optimization', 'Script Playbooks']
    }
  ],

  caseStudies: [
    {
      id: 'cs-aurum-estates',
      category: 'video',
      title: 'Aurum Coastal Estates',
      client: 'Luxury Real Estate Brokerage · Dubai & Miami',
      image: 'assets/service-realestate.jpg',
      stat: '3.8× Tour Bookings',
      summary: 'Replaced static listing galleries with cinematic golden-hour property films, hook-led scripts, and SEO-ranked neighborhood guides.',
      challenge: 'High-ticket villas were averaging 78 days on market because international buyers could not feel the architectural flow remotely.',
      solution: 'Built a 48-hour video editing pipeline with drone speed-ramps, tailored agent scripts, YouTube SEO optimization, and a smooth inquiry landing funnel.',
      results: [
        { label: 'Tour Requests', value: '3.8×' },
        { label: 'Avg Days on Market', value: '-41%' },
        { label: 'Organic Views', value: '1.4M' }
      ],
      tags: ['Real Estate Video', 'Script Writing', 'SEO']
    },
    {
      id: 'cs-lumina-commerce',
      category: 'video',
      title: 'Lumina Commerce Group',
      client: 'Multi-Brand Retail & B2B · UK & Canada',
      image: 'assets/service-video-editing.jpg',
      stat: '+64% Conversions',
      summary: 'Unified commercial video editing, product story reels, and high-converting landing pages across 9 global business lines.',
      challenge: 'Rising ad costs and flat product videos led to low watch retention and weak lead-to-sale conversion across key markets.',
      solution: 'Produced polished brand walkthrough films, short-form social edits, hook-led scripts, and mobile-first conversion pages for every product line.',
      results: [
        { label: 'New Inquiries', value: '+64%' },
        { label: 'Cost Per Lead', value: '-38%' },
        { label: 'Watch Retention', value: '74%' }
      ],
      tags: ['Business Video', 'Web Creation', 'SEO']
    },
    {
      id: 'cs-vortex-analytics',
      category: 'tech',
      title: 'Vortex Industrial Cloud',
      client: 'Global B2B Enterprise · Singapore & Germany',
      image: 'assets/service-enterprise.jpg',
      stat: '+$2.4M Pipeline',
      summary: 'Engineered an executive analytics platform alongside a full website relaunch and sales enablement consultancy.',
      challenge: 'Regional sales leaders could not trace which enterprise content, forums, or landing pages drove qualified seven-figure deals.',
      solution: 'Delivered custom analytical dashboards, unified CRM reporting, a streamlined lead-capture site, and quarterly sales forum advisory.',
      results: [
        { label: 'Attributed Pipeline', value: '$2.4M' },
        { label: 'Reporting Time', value: '-82%' },
        { label: 'Close Rate', value: '+29%' }
      ],
      tags: ['Enterprise Analytics', 'Website', 'Consultancy']
    },
    {
      id: 'cs-meridian-forum',
      category: 'advisory',
      title: 'Meridian Founders Forum',
      client: 'Executive Business Community · Worldwide',
      image: 'assets/hero-studio.jpg',
      stat: '+52% Member Sales',
      summary: 'Redesigned forum programming, repurposed keynote clips globally, and built an end-to-end member growth engine.',
      challenge: 'Active discussion threads were flatlining and sponsors struggled to measure tangible sales lift from community participation.',
      solution: 'Executed a problem-first consultancy audit, introduced structured sales roundtables, scripted viral recap reels, and tracked ROI inside a custom portal.',
      results: [
        { label: 'Sponsor Renewal', value: '96%' },
        { label: 'Forum Engagement', value: '+3.1×' },
        { label: 'Sales Lift', value: '+52%' }
      ],
      tags: ['Consultancy', 'Business Forum', 'Video Editing']
    },
    {
      id: 'cs-solaris-saas',
      category: 'growth',
      title: 'Solaris Workflow Suite',
      client: 'Remote SaaS Company · Global',
      image: 'assets/service-enterprise.jpg',
      stat: '+185% Organic',
      summary: 'Full SEO architecture, high-converting product video scripts, and a blazing-fast tile-transition marketing site.',
      challenge: 'Heavy reliance on paid search with declining margins and confusing product messaging across landing pages.',
      solution: 'Rewrote positioning scripts, rebuilt organic SEO clusters, delivered weekly explainer videos, and launched a crisp conversion website.',
      results: [
        { label: 'Organic Traffic', value: '+185%' },
        { label: 'Demo Conversion', value: '2.9×' },
        { label: 'Paid Ad Dependency', value: '-33%' }
      ],
      tags: ['SEO & Scripts', 'Web Creation', 'Global Video']
    },
    {
      id: 'cs-haven-residences',
      category: 'growth',
      title: 'Haven Architectural Homes',
      client: 'Boutique Developer · Australia',
      image: 'assets/service-realestate.jpg',
      stat: '100% Pre-Sold',
      summary: 'Combined architectural film production, SEO storytelling, and sales landing page automation to sell out Phase II ahead of launch.',
      challenge: 'Needed strong buyer confidence before physical construction completed, targeting both domestic and overseas investors.',
      solution: 'Scripted vision-led development documentaries, edited localized ad cuts, and built an interactive inquiry hub synced straight to sales.',
      results: [
        { label: 'Phase II Inventory', value: '100%' },
        { label: 'Overseas Inquiries', value: '+4.2×' },
        { label: 'Lead Response', value: '<10m' }
      ],
      tags: ['Real Estate Video', 'Landing Page', 'SEO']
    }
  ],

  processSteps: [
    {
      num: '01',
      title: 'Diagnose the Problem',
      desc: 'We audit your content, website, SEO, analytics, and sales funnel to pinpoint the exact bottlenecks leaking growth.'
    },
    {
      num: '02',
      title: 'Architect the Solution',
      desc: 'You get a tailored blueprint combining creative production, script & SEO engines, web UX, or enterprise data tooling.'
    },
    {
      num: '03',
      title: 'Craft & Launch Smoothly',
      desc: 'Senior editors, writers, designers, and analysts execute in fast transparent sprints with zero agency bloat.'
    },
    {
      num: '04',
      title: 'Measure & Scale Sales',
      desc: 'Live dashboards and consultancy check-ins track leads, retention, and sales lift—compounding results month after month.'
    }
  ],

  analyticsDatasets: {
    enterprise: {
      label: 'Enterprise & B2B',
      kpis: [
        { label: 'Attributed Pipeline', value: '$1.84M', delta: '+42% QoQ' },
        { label: 'Video Retention', value: '76.4%', delta: '+19% lift' },
        { label: 'Organic SEO Leads', value: '2,940', delta: '+148% YoY' },
        { label: 'Sales Close Rate', value: '28.6%', delta: '+7.4 pts' }
      ],
      months: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      revenue: [185, 220, 268, 315, 392, 460],
      leads: [290, 345, 420, 510, 625, 750],
      breakdown: [
        { name: 'Video & Script Funnel', share: 38, color: '#F97316' },
        { name: 'SEO Organic Capture', share: 27, color: '#FACC15' },
        { name: 'Website Landing Pages', share: 21, color: '#EA580C' },
        { name: 'Consultancy & Forums', share: 14, color: '#FDE047' }
      ]
    },
    realestate: {
      label: 'Real Estate',
      kpis: [
        { label: 'Qualified Tour Leads', value: '482', delta: '3.4× avg' },
        { label: 'Reel Completion', value: '81.2%', delta: '+28% lift' },
        { label: 'Avg Days to Offer', value: '29 Days', delta: '-41% faster' },
        { label: 'Listing Film ROI', value: '6.8×', delta: '+2.1× YoY' }
      ],
      months: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      revenue: [92, 118, 155, 198, 240, 285],
      leads: [48, 62, 74, 88, 98, 112],
      breakdown: [
        { name: 'Drone & Listing Films', share: 46, color: '#F97316' },
        { name: 'Short-Form Reels', share: 26, color: '#FACC15' },
        { name: 'YouTube & Local SEO', share: 17, color: '#EA580C' },
        { name: 'Buyer Landing Pages', share: 11, color: '#FDE047' }
      ]
    },
    brands: {
      label: 'Commercial & Brands',
      kpis: [
        { label: 'Inbound Inquiries', value: '634', delta: '+62% lift' },
        { label: 'Brand Trust Score', value: '94/100', delta: '+18 pts' },
        { label: 'Search Rankings', value: 'Top 3', delta: '9 markets' },
        { label: 'Cost Per Lead', value: '-38%', delta: 'vs baseline' }
      ],
      months: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      revenue: [110, 134, 162, 195, 224, 260],
      leads: [74, 86, 98, 114, 125, 137],
      breakdown: [
        { name: 'Social & Brand Reels', share: 39, color: '#F97316' },
        { name: 'Commercial Video Edits', share: 28, color: '#FACC15' },
        { name: 'SEO Maintenance', share: 20, color: '#EA580C' },
        { name: 'Sales Landing Pages', share: 13, color: '#FDE047' }
      ]
    }
  },

  testimonials: [
    {
      initials: 'MR',
      name: 'Marcus Reid',
      role: 'Managing Partner · Aurum Coastal Estates',
      quote: 'Spade Solution diagnosed why our luxury listings stalled online within the first call. Their editing, scripting, and landing page flow turned views into booked private tours almost overnight.'
    },
    {
      initials: 'PN',
      name: 'Priya Nair',
      role: 'Operations Director · Lumina Commerce Group',
      quote: 'Finally a team that understands business storytelling across every channel. Sharp editing, smart scripts, clean SEO maintenance, and a website that feels effortless on mobile—conversions jumped 64% across our brands.'
    },
    {
      initials: 'DK',
      name: 'Daniel Kowalski',
      role: 'VP Strategy · Vortex Industrial Cloud',
      quote: 'They are rare: equally sharp at building enterprise analytical tools and advising our sales forum leadership. Zero fluff, ultra-smooth execution, and clear revenue impact.'
    }
  ],

  faqs: [
    {
      q: 'What makes Spade Solution different from a typical freelance editor or agency?',
      a: 'Most vendors only wait for tasks. We start by finding the real business problem—whether it is low video retention, weak SEO, scattered analytics, an outdated website, or stalled sales conversion—and deliver an integrated solution under one roof.'
    },
    {
      q: 'What types of businesses do you provide video editing for?',
      a: 'We edit videos for all types of businesses worldwide—including real estate, e-commerce, SaaS, hospitality, B2B enterprises, agencies, and local brands—with consistent quality and smooth time-zone handoffs.'
    },
    {
      q: 'Can we bundle video editing with script writing, SEO, and website creation?',
      a: 'Absolutely. Most clients combine our services into one compounding growth engine so scripts match search intent, edited videos drive traffic, and custom landing pages convert leads directly to sales.'
    },
    {
      q: 'How do your enterprise analytics tools and business consultancy work?',
      a: 'We audit your existing pipeline and KPIs, build tailored dashboards so leadership sees live bottlenecks, and provide ongoing consultancy to improve business forums, sales playbooks, and closing rates.'
    },
    {
      q: 'How quickly will the sales team respond after I submit my details?',
      a: 'Every inquiry submitted through our landing page goes straight to our sales desk with a 24-hour response guarantee (often within a few business hours), including a short diagnostic snapshot tailored to your industry.'
    }
  ],

  serviceOptions: [
    'Real Estate Video Editing',
    'Video Editing for All Businesses',
    'Global Video Retainer',
    'SEO & Script Writing',
    'Enterprise Analytical Tools',
    'Website Creation',
    'Sales & Forum Consultancy'
  ]
};
