/* ─── ASTRA-11 i18n — English strings ─────────────────────────────────────
 *
 * HOW TO ADD A NEW PAGE:
 *   1. Add a new namespace object here (e.g. about: { headline: '…' })
 *   2. Mirror the same structure in es.js
 *   3. Use data-i18n="about.headline" in the HTML
 * ───────────────────────────────────────────────────────────────────────── */
window.i18nStrings = window.i18nStrings || {};
window.i18nStrings.en = {

  meta: {
    title: 'ASTRA-11 | AI Engineering and Design',
    description: 'ASTRA-11 engineers AI agents and automations, and designs the UX/UI and websites they run on, so organizations simplify complexity and make better decisions.',
  },

  skip: { link: 'Skip to content' },

  nav: {
    about:     'About',
    services:  'Services',
    whyAstra11:  'Why ASTRA-11',
    portfolio: 'Portfolio',
    clientLogin: 'Client Login',
    contact:   'Contact',
    cta:       'Book a Session',
    menuOpen:  'Open menu',
    menuClose: 'Close menu',
    lang:      'Language',
  },

  hero: {
    eyebrow:    'Connecting Intelligence',
    headline:   'Most organizations don\'t have an <span class="font-bold text-signal">AI</span> problem.<br>They have a complexity problem.',
    body:       'AI is how we turn business problems into measurable results.',
    ctaPrimary:  'Book a Discovery Session',
    ctaSecondary:'See Our Work',
  },

  credibility: {
    label:        'What we operate on, not a client roster',
    intelligence: 'Intelligence',
    engineering:  'Engineering',
    precision:    'Precision',
    trust:        'Trust',
    simplicity:   'Simplicity',
  },

  problem: {
    eyebrow: 'The Problem',
    heading: 'Somewhere in your operation, a person is the integration.',
    body:    'Your CRM doesn\'t talk to your inbox. Your forms don\'t talk to your calendar. So someone re-types the lead, chases the follow-up, and checks that nothing fell through, every day, by hand. That\'s not a staffing problem. It\'s a system that was never finished.',
    card1: { title: 'Hours, not minutes',      body: 'Manual handoffs between tools don\'t fail loudly. They quietly cost a few hours a day, every day, until it\'s a full-time job nobody budgeted for.' },
    card2: { title: 'Things slip through',      body: 'Follow-ups get missed. Records go stale. Not because anyone\'s careless, because no process is watching when people are busy.' },
    card3: { title: 'Growth means headcount',   body: 'If the only way to handle more volume is to hire another coordinator, the system is the bottleneck, not the team.' },
    closer:  'You already know where this is happening in your business.<br><span class="font-medium text-ivory">The gap isn\'t seeing it, it\'s having the time to engineer the fix.</span>',
  },

  services: {
    eyebrow: 'What We Build',
    heading: 'Purpose-built systems, not generic tools.',
    whatYouGetLabel: 'What You Get',
    whoItsForLabel:  'Who It\'s For',
    card1: {
      title: 'AI Agents',
      body:  'AI systems that handle complex tasks, make decisions, and execute workflows with minimal human intervention.',
      whatYouGet: {
        item1: 'A custom-built agent scoped to a specific business process',
        item2: 'Decision logic and guardrails documented before anything ships',
        item3: 'Human-in-the-loop checkpoints wherever judgment calls actually matter',
        item4: 'Integration into the tools you already run — CRM, inbox, calendar, internal systems',
        item5: 'Monitoring so you can see what the agent decided, and why',
      },
      whoItsFor: 'Teams where a person is currently the bottleneck on a repeatable decision — qualifying leads, triaging requests, routing work.',
    },
    card2: {
      title: 'Workflow Automation',
      body:  'End-to-end automation of repetitive, rule-based processes: connecting data sources, applications, and teams into coherent operational systems.',
      whatYouGet: {
        item1: 'Your CRM, inbox, forms, and back-office tools connected and moving data on their own',
        item2: 'Error handling and alerts, so a silent failure doesn\'t cost you a week',
        item3: 'A documented map of every workflow, so it isn\'t locked in one person\'s head',
        item4: 'Training so your team can run and adjust it without calling us',
      },
      whoItsFor: 'Operations that have outgrown copy-paste but haven\'t outgrown their tools.',
    },
    card3: {
      title: 'Knowledge Systems',
      body:  'Turn your company\'s scattered information into an intelligent system your team can actually use.',
      whatYouGet: {
        item1: 'One searchable system pulling from docs, wikis, tickets, and internal knowledge',
        item2: 'Answers grounded in your actual company information, not general AI guesses',
        item3: 'Access control, so the right people see the right information',
        item4: 'A system your team queries directly, instead of asking around',
      },
      whoItsFor: 'Teams where the same questions get asked repeatedly because the answer exists, just not somewhere findable.',
    },
    card4: {
      title: 'AI Strategy & Architecture',
      body:  'Strategic guidance for organizations navigating AI adoption: covering architecture, governance, vendor selection, team readiness, and long-term planning.',
      whatYouGet: {
        item1: 'A clear-eyed audit of where AI would and wouldn\'t help your operation',
        item2: 'Architecture and governance recommendations sized for your business, not enterprise theater',
        item3: 'Vendor and tool evaluation, so you\'re not locked into the wrong platform',
        item4: 'A prioritized roadmap your team, or ours, can execute against',
      },
      whoItsFor: 'Owners who suspect AI could help but don\'t want to gamble a full engagement finding out where.',
    },
    card5: {
      title: 'Custom AI Development',
      body:  'Purpose-built AI integrations designed around specific business problems, not pre-packaged products forced into contexts they were not designed for.',
      whatYouGet: {
        item1: 'Integrations designed for your specific workflow, not a generic product forced to fit',
        item2: 'Full ownership of what\'s built — no dependency on a subscription or vendor lock-in',
        item3: 'Code and logic your team can inspect, extend, and maintain',
        item4: 'Documentation handed over at delivery, not written after you ask for it',
      },
      whoItsFor: 'Businesses whose problem doesn\'t fit any off-the-shelf AI product.',
    },
    card6: {
      title: 'UX/UI Design',
      body:  'Interfaces people understand on the first try. We design the flows, screens, and systems behind your product so users get where they\'re going without instructions.',
      whatYouGet: {
        item1: 'User flows and wireframes, mapped before any screen is designed',
        item2: 'High-fidelity screens and a clickable prototype you can test with real users',
        item3: 'Figma files and a design system you own, so every new screen stays consistent',
        item4: 'A usability review with prioritized fixes',
      },
      whoItsFor: 'Teams with a product, portal, or internal tool that users find confusing.',
    },
    card7: {
      title: 'Web Design',
      body:  'Websites that carry your brand and turn visitors into clients. We design and build fast, responsive sites with a clear message and the automation your business needs already connected.',
      whatYouGet: {
        item1: 'Site structure and copy direction built around one goal per page',
        item2: 'Custom responsive design, previewed as an interactive prototype before it\'s built',
        item3: 'Front-end build, bilingual (EN/ES) when you need it',
        item4: 'Launch support with performance and accessibility checks',
      },
      whoItsFor: 'Businesses that need a new site, or a rebuild of one that no longer represents them.',
    },
  },

  howWeWork: {
    eyebrow: 'How We Work',
    heading: 'From problem to production.',
    intro:   'We start with the business problem, not the technology.',
    step1: {
      title: 'Discover',
      body:  'Every engagement starts with the real business problem, not the technology. We map what\'s broken before we decide what to build.',
    },
    step2: {
      title: 'Design',
      body:  'AI adapts to how your team already works. We design around existing workflows, not around the limitations of a model.',
    },
    step3: {
      title: 'Engineer',
      body:  'Every system is built for reliability, transparency, scalability, and human oversight.',
    },
    step4: {
      title: 'Refine',
      body:  'AI systems need continuous improvement. We monitor, evaluate, optimize, and adapt them as your business evolves.',
    },
  },

  founding: {
    eyebrow: 'Select Founding Partners',
    heading: 'We build AI systems that move businesses forward.',
    body:    'Technology alone doesn\'t solve problems. Well-engineered systems do. We design AI that streamlines operations, connects knowledge, and automates complex workflows with precision, working alongside your team from strategy through implementation. Every engagement gets direct senior-level attention and an uncompromising focus on quality.',
    cta:     'Start a Conversation',
  },

  statement: {
    eyebrow: 'Engineered for Production',
    body:    'We don\'t just build AI tools.<br><span class="font-medium">We engineer intelligent systems around the way your business actually works.</span>',
  },

  whyAstra11: {
    eyebrow: 'Why ASTRA-11',
    heading: 'Built for the gap others leave open.',
    body:    'Agencies move fast but leave fragile systems behind. Consultancies move carefully but never ship.<br><span class="font-medium text-ivory">ASTRA-11 — Fast enough to ship. Rigorous enough to trust.</span>',
    table: {
      col: {
        agencies:   'AI Agencies',
        consulting: 'Large Consulting',
      },
      row1: { label: 'Engineering discipline', agencies: 'Variable',          consulting: 'Layered approvals', astra11: 'Rigorous, documented'  },
      row2: { label: 'Speed to production',    agencies: 'Fast, fragile',     consulting: 'Slow, thorough',    astra11: 'Fast, reliable'        },
      row3: { label: 'Explainability',         agencies: 'Rarely prioritized',consulting: 'Rarely delivered',  astra11: 'Engineered in'         },
      row4: { label: 'Governance',             agencies: 'Absent',            consulting: 'Process-heavy',     astra11: 'Right-sized'           },
      row5: { label: 'Design quality',         agencies: 'Generic',           consulting: 'Enterprise standard',astra11: 'Premium, branded'     },
    },
    footnote: 'Our own operating standard, not a scored audit of any specific firm.',
  },

  outcomes: {
    eyebrow: 'Business Outcomes',
    heading: 'What We Help Businesses Do',
    item1: { title: 'Reduce operational costs', body: 'Automate repetitive work and eliminate unnecessary processes.' },
    item2: { title: 'Increase capacity',        body: 'Get more done without continuously adding headcount.' },
    item3: { title: 'Make better decisions',    body: 'Give your team faster access to the right information.' },
    item4: { title: 'Scale operations',         body: 'Build systems that grow with your business.' },
  },

  contact: {
    heading:     'Stop managing complexity.<br>Start operating through it.',
    body:        'Tell us about your workflows. We\'ll assess what\'s worth automating, map the highest-value opportunities, and tell you honestly whether AI is the right tool, before we build anything.',
    form: {
      name:     'Name',
      email:    'Work email',
      company:  'Company (optional)',
      message:  'What are you looking to solve?',
      submit:   'Book a Discovery Session',
      sending:  'Sending…',
      success:  'Thanks! We\'ll reply within one business day.',
      error:    'Something went wrong. Email us directly at hello@astra-11.com instead.',
      emailAlt: 'Prefer email? Write to <a href="mailto:hello@astra-11.com" class="underline hover:text-signal">hello@astra-11.com</a>',
    },
  },

  contactFaq: {
    eyebrow: 'Before You Book',
    heading: 'Questions worth asking before the call.',
    item1: { q: 'What happens on the discovery session?', a: 'You walk us through how your operation actually runs today. We identify where the manual work is costing you the most, and tell you plainly whether automating it is worth doing. No slide deck, no sales pitch.' },
    item2: { q: 'Will we need to change our tools?',        a: 'No. We build inside the CRM, calendar, and systems you already run. If something genuinely can\'t be done with your current stack, we\'ll tell you before we build anything, not after.' },
    item3: { q: 'How long before something is actually working?', a: 'Weeks, not quarters. We ship one system at a time, and each one runs in production before we start the next.' },
    item4: { q: 'Is this just a chatbot?',                   a: 'No. A chatbot answers questions. What we build acts: qualifying leads, updating records, routing work, sending the follow-up. The system does the task, not just the talking.' },
    item5: { q: 'How technical does our team need to be?',   a: 'Not very. We document everything in plain language and train your team to run it. You shouldn\'t need an engineer on staff to operate what we hand you.' },
    item6: { q: 'Who actually builds our system?',           a: 'Senior AI and full-stack engineers, on every project, not a templated tool. Tito and César stay accountable for the outcome from discovery through delivery.' },
  },

  chatbot: {
    fabLabel:         'Chat with ASTRA-11',
    panelTitle:       'ASTRA-11 Assistant',
    greeting:         'Hi! How can I help you?',
    inputPlaceholder: 'Type your message…',
    send:             'Send',
    close:            'Close chat',
    errorGeneric:     "I'm having a small connection issue on my end. Leave your email below and the ASTRA-11 team can follow up with you directly.",
    bookSession:      'Book a Discovery Session',
    leadPrompt:       'Want us to follow up? Share your details.',
    leadName:         'Name',
    leadEmail:        'Email',
    leadSubmit:       'Send',
    leadSuccess:      'Thanks — we\'ll be in touch.',
  },

  footer: {
    tagline:   'Connecting Intelligence.',
    copyright: '© 2026 ASTRA-11. All rights reserved.',
    label:     'AI Engineering & Design Agency',
    privacy:   'Privacy Policy',
  },

  about: {
    meta: {
      title:       'ASTRA-11 | About',
      description: 'An AI engineering and design partner: intelligent automation, UX/UI, and web design that help organizations operate efficiently and scale with confidence.',
    },
    hero: {
      eyebrow:  'About ASTRA-11',
      headline: 'Engineering AI. Delivering Business Results.',
      body:     'Technology alone doesn\'t transform a business. The right systems do. At ASTRA-11, we engineer AI solutions that eliminate inefficiencies, automate repetitive work, reduce costs, and help businesses operate better.',
      closer:   'We don\'t implement AI because it\'s trending.<br><span class="font-medium text-ivory">We engineer intelligent systems because they solve real business problems.</span>',
      cta:      'Let\'s Build Something Smarter',
    },
    whoWeAre: {
      eyebrow: 'Who We Are',
      heading: 'Your AI Engineering Partner',
      body1:   'ASTRA-11 is an AI engineering and design company focused on helping organizations operate more efficiently, make better decisions, and scale with confidence. We build the intelligent systems, and design the interfaces and websites people use to reach them.',
      body2:   'We understand how your business works, identify where AI can create value, and build systems around your existing operations.',
      closer:  'Because real innovation isn\'t about adding more software.<br><span class="font-medium text-ivory">It\'s about making work simpler, faster, and more valuable.</span>',
    },
    whyWeExist: {
      eyebrow:  'Why We Exist',
      heading:  'Businesses Don\'t Need More Technology.<br>They Need Better Systems.',
      problems: 'Every organization has hidden inefficiencies.<br>Too much manual work.<br>Information scattered across systems.<br>Repetitive tasks that should be automated.<br>Decisions slowed down by missing information.',
      reframe:  'These challenges aren\'t technology problems.<br><span class="font-medium text-ivory">They\'re business problems.</span>',
      body:     'Our mission is to engineer intelligent systems that remove those barriers, allowing people to focus on what they do best: creating value, serving customers, and growing the business.',
      closer:   'When technology works the way it should, it becomes nearly invisible.<br>Your teams simply work faster.<br>Your customers receive better experiences.<br>Your business becomes more efficient.',
    },
    different: {
      eyebrow: 'What Makes ASTRA-11 Different',
      heading: 'Three commitments on every engagement.',
      body:    'Simple principles. Consistently applied.',
      card1: { title: 'Practical Intelligence',            body: 'We build for the problem—not for the technology. If a system doesn\'t save time, reduce cost, improve decisions, or create value, we don\'t build it.' },
      card2: { title: 'Solutions Built Around You',        body: 'We design around your workflows, data, and team—not the other way around. Your business shouldn\'t have to change to fit the software.' },
      card3: { title: 'Partnership Beyond Deployment',     body: 'Our work doesn\'t end at launch. We monitor, improve, and support the systems we build as your business evolves.' },
    },
    founders: {
      eyebrow: 'Founders',
      heading: 'Two careers, one conclusion.',
      intro:   'ASTRA-11 wasn\'t founded by strategists guessing at technology, or engineers guessing at business. It was founded by two people who spent their careers on opposite sides of the same problem: the right decision, undone by a system nobody built to carry it.',
      tito: {
        name:  'Tito Burga',
        title: 'Co-Founder, Design & AI Engineering',
        bio1:  'Tito spent 25 years directing creative and brand strategy inside some of the largest broadcast networks in the U.S., including Telemundo, CBS, Cox Media Group, Gray Television, and Sinclair Broadcast Group. His work has earned an Emmy win, two additional Emmy nominations, an EMA award, and three NBC Ovation Awards.',
        bio2:  'In 2022, he retrained as a UX designer and front-end developer, and now builds with the same AI tools ASTRA-11 engineers for clients. Two decades of understanding how audiences and organizations actually consume information, paired with hands-on fluency in the tools reshaping how work gets built: that combination is what he brings to every engagement.',
      },
      cesar: {
        name:  'César Montoya',
        title: 'Co-Founder, Leadership & Execution Strategy',
        bio1:  'César spent 20 years inside banking, finance, and human-resources leadership, including senior roles at Banco Wiese and Banco de Comercio, before founding Centro Internacional de Competencias, where he advises boards and executive teams across Latin America.',
        bio2:  'His diagnosis, refined over two decades of watching strategy meet reality: organizations rarely fail from a bad plan. They fail because the leadership architecture responsible for executing it was never designed to hold it. One of the practices he built around that thesis applies AI directly to executive decision-making, the same discipline ASTRA-11 now builds for clients at scale.',
      },
      why: {
        eyebrow: 'Why We Built ASTRA-11',
        heading: 'Two perspectives. One problem.',
        body1:   'Tito saw technology fail because organizations couldn\'t connect systems, teams, and execution.',
        body2:   'César saw strategy fail because organizations couldn\'t connect leadership, people, and execution.',
        closer:  'ASTRA-11 brings both perspectives together.',
      },
      vision: {
        eyebrow: 'Our Shared Thesis',
        heading: 'Complexity doesn\'t disappear when you add AI.',
        body:    'It has to be engineered into a better system. That\'s what we do. That\'s enough.',
      },
      cta: {
        heading: 'This is who you\'d be working with.',
        body:    'No account managers between you and the people making the decisions. Tell us what\'s slow, manual, or inconsistent in your operation, and you\'ll be talking to one of us.',
        primary: 'Talk to a Founder',
      },
    },
    impact: {
      eyebrow: 'The Business Impact',
      heading: 'What changes when the system is right.',
      item1: { title: 'Hours back',                        body: 'Repetitive work moves from your team\'s calendar to the system\'s.' },
      item2: { title: 'Fewer errors',                       body: 'Structured logic replaces manual re-entry and guesswork.' },
      item3: { title: 'Faster decisions',                   body: 'Information reaches the right person before the moment passes.' },
      item4: { title: 'Consistent quality',                 body: 'Every output follows the same standard, every time.' },
      item5: { title: 'Lower operating cost',                body: 'Automation handles more work without adding more headcount.' },
      item6: { title: 'Scalable capacity',                  body: 'Growth doesn\'t require growing headcount at the same rate.' },
      item7: { title: 'Institutional knowledge, retained',  body: 'What one person knows becomes what the system knows.' },
      item8: { title: 'Room for judgment work',             body: 'Your team spends time on decisions, not data entry.' },
    },
    industries: {
      eyebrow: 'Industries We Help',
      heading: 'We Build for the Business, Not the Industry.',
      body:    'Every industry has inefficient processes, disconnected information, and repetitive work. We focus on understanding your operation and engineering the system it needs.',
    },
    commitment: {
      eyebrow:   'Our Commitment',
      statement: 'We commit to the outcome, not the output.',
      body:      'A system nobody uses isn\'t a success. We measure our work by what it changes in your business, not by how well it demos.',
    },
    cta: {
      heading:   'Have a business problem worth solving?',
      body:      'Tell us what\'s slow, manual, or inconsistent. We\'ll tell you honestly whether AI is the right solution—and what it would take to build it properly.',
      primary:   'Schedule a Discovery Call',
      secondary: 'Explore Our Solutions',
    },
  },

  portfolio: {
    meta: {
      title:       'ASTRA-11 | Portfolio',
      description: 'Client projects and automation systems from ASTRA-11: the Global Gate Consulting website and Trade Intelligence AI platform, brand and design systems, lead qualification, quotes and invoices, video, scripts, and booking.',
    },
    hero: {
      eyebrow:  'Our work',
      headline: 'Every project started as someone\'s problem, not a pitch.',
      body:     'Two kinds of work live here: what we\'re building for clients right now, and automation systems we built ourselves from problems we saw directly.',
    },
    labels: {
      painPoint:   'Pain Point',
      system:      'System',
      description: 'What It Does',
    },
    cardCta: 'View details',
    clients: {
      eyebrow: 'Current clients',
      heading: 'Three industries. One approach: design and AI engineering together.',
      body:    'Each client gets brand and interface design, plus the website, AI integrations, and automations built on top of it. These projects are in development, and we add results as each milestone ships.',
      jumpClients: 'Current clients',
      jumpSystems: 'Systems we\'ve built',
      newTab:  'opens in a new tab',
      status: {
        designDelivered: 'Design delivered',
        inDevelopment:   'Website and AI in development',
        websiteLive:     'Website live',
        aiDashboardDelivered: 'AI dashboard delivered',
        websiteInDevelopment: 'Website in development',
        aiDelivered:     'Trade Intelligence delivered',
      },
      links: {
        styleGuide:   'Style Guide',
        designSystem: 'Design System',
        landingPage:  'Landing Page',
        website:      'Website',
      },
      ggc: {
        industry: 'Import & export brokerage',
        what:     'Brand, design system, a bilingual website, and Trade Intelligence, an AI-powered platform for importers: tariff calculator, AI document review, expert requests, and member accounts.',
        chips: ['Member accounts', 'Card payments', 'Tariff Intelligence', 'Import Ready (AI document review)', 'Expert Connect', 'AI assistants', 'EN/ES chatbot'],
      },
      cuatro: {
        industry: 'Marketing agency',
        what:     'Brand style guide and design system, plus a private control center with an AI assistant: clients, projects, quotes and invoices, and subscriptions in one place.',
        chips: ['Clients and projects', 'Quotes and invoices', 'Subscriptions', 'AI assistant'],
      },
      valentina: {
        industry: 'Pastry chef',
        what:     'Design system and landing page, with the full website and AI automations.',
      },
    },
    systems: {
      eyebrow: 'Systems we\'ve built',
      heading: 'Built by us, from problems we saw.',
    },
    framing: {
      eyebrow: 'How to Read This',
      heading: 'Pain point. System. What it does.',
      body:    'Every automation project below follows the same structure: the problem we saw, the system we built to solve it, and what that system actually does once it\'s running.',
    },
    project1: {
      title:       'Lead Qualifier',
      painPoint:   'Law firms, real estate teams, and small businesses lose hours triaging inbound leads by hand, reading intake forms one at a time and guessing which ones are worth a callback.',
      system:      'An AI intake agent that reads the information a prospect submits, asks a clarifying question where the submission is incomplete, and scores the lead against criteria the business sets.',
      description: 'The agent qualifies each lead as it arrives, tags it ready, borderline, or not a fit, and hands the team a structured summary instead of a raw form submission.',
      modal: {
        painPoint: {
          headline: 'Qualifying leads shouldn\'t be the job that eats your day.',
          body: '<p>Law firms, real estate agents, and growing businesses all hit the same wall: leads come in fast, but figuring out which ones are worth pursuing takes time nobody has. Someone has to read every inquiry, cross-check details, weigh intent against fit, and decide who gets a callback today versus who waits, or gets missed entirely.</p><p>That manual triage becomes a bottleneck. High-value leads sit in a queue behind low-value ones. Follow-up slows down. And the busier the business gets, the worse the problem becomes.</p>',
        },
        system: {
          headline: 'An automated Lead Qualifier workflow that does the thinking for you.',
          body: '<p>Instead of a person manually sorting through every submission, the system takes the lead\'s information the moment it comes in, contact details, needs, budget, timeline, or case specifics, and runs it through a structured scoring model built around what actually makes a lead worth pursuing.</p><p>No spreadsheets. No manual review queue. No guesswork about who to call first.</p>',
        },
        description: {
          headline: 'Fill in the lead\'s information, and the workflow takes it from there.',
          body: '<p>It analyzes the details against a defined set of qualifying criteria: intent, budget, urgency, fit, and returns a clear score. High-scoring leads surface immediately as priorities. Lower-scoring ones are flagged for nurture or follow-up later.</p><p>The result: faster response times, no lead falling through the cracks, and a team that spends its time closing instead of sorting.</p>',
        },
      },
    },
    project2: {
      title:       'Quote & Invoice Generator',
      painPoint:   'Putting together a quote or invoice for every new request means re-typing the same line items, pricing, and terms by hand, and one wrong number holds up payment.',
      system:      'A workflow that takes the job details someone enters into a form and turns them into a formatted quote or invoice automatically.',
      description: 'Fill in the line items once. The workflow builds the document, applies the right pricing and terms, and sends it straight to the client.',
      modal: {
        painPoint: {
          headline: 'Getting paid should be simple. In practice, it\'s anything but.',
          body: '<p>Every business, from a solo freelancer to a growing agency, runs into the same wall at the end of a project: someone has to sit down and turn the work into a quote or an invoice. That means digging back through hours logged, calculating labor costs, double-checking the math so nothing\'s over- or under-billed, formatting it so it looks professional, and then writing an email that doesn\'t sound like it was thrown together in five minutes.</p><p>It\'s tedious. It\'s repetitive. And it happens over and over, for every client, every project. Multiply that by a busy month and you\'ve got hours of admin work that has nothing to do with the actual craft, hours that could\'ve gone toward the next project, the next client, the next win. Worse, when this process is rushed, mistakes creep in: wrong totals, missing line items, invoices that go out late, all things that can delay payment or make a business look less polished than it actually is.</p><p>The real cost isn\'t just time. It\'s momentum.</p>',
        },
        system: {
          headline: 'This is where the Quote & Invoice Generator changes the equation.',
          body: '<p>Instead of manually rebuilding a quote or invoice from scratch every time, this workflow takes the repetitive parts off your plate entirely. You provide the details once, the job, the hours, the rate, the client, and the system handles the rest: calculating totals, applying the right formatting, and packaging everything into a document that looks like it came from a professional studio, because it did.</p><p>It\'s not just about saving time, though that\'s a large part of it. It\'s about consistency. Every quote and invoice follows the same clean, branded structure. Every calculation is accurate. Every email that goes out reads like it was written by someone who has their business fully together, because now, it is.</p><p>Think of it as a behind-the-scenes assistant that never gets tired, never makes a math error, and never forgets a step.</p>',
        },
        description: {
          headline: 'The entire process, from raw job details to a client\'s inbox, happens in one smooth flow.',
          body: '<p>Fill in the essentials: hours worked, labor rate, project scope, client information, and the workflow takes over from there. It automatically calculates the total cost, factoring in every variable provided, and builds a clean, professional quote or invoice around it. No formatting from scratch. No formulas to double-check. No blank email staring back at you.</p><p>Then it goes one step further: it drafts a polished, client-ready email, attaches the finished document, and sends it, promptly and consistently, every time.</p><p>What used to take 30-45 minutes of manual work now takes a few minutes of input. What clients receive isn\'t just a document, it\'s a signal that they\'re working with someone organized and on top of their business. That\'s the shift this project delivers: from busywork to momentum, from manual to automatic, from "I\'ll get to it later" to "it\'s already done."</p>',
        },
      },
    },
    project3: {
      title:       'Real Estate Video Generator',
      painPoint:   'Listing agents either pay for a video crew on every property or skip video entirely, because coordinating a shoot for each new listing costs more time and money than most listings justify.',
      system:      'A workflow that takes the property details and photos an agent already has and assembles them into a structured walkthrough video, no camera crew or editor required.',
      description: 'The agent fills in the property details and uploads photos once. The workflow paces the shots, adds the property information, and returns a finished video ready to download.',
      modal: {
        painPoint: {
          headline: 'Every real estate agent is racing against the same clock.',
          body: '<p>The faster a property gets in front of buyers, the faster it sells. And one of the most powerful tools for doing that is video: it\'s how potential buyers fall in love with a home before they ever set foot inside.</p><p>But video is also where agents lose control of their own timeline. Instead of listing a property the moment it\'s ready, agents have to wait: on a videographer to schedule a shoot, on an editor to cut the footage, on rounds of back-and-forth before the final video is approved. What should take a day or two can stretch into a week or more. And in real estate, a week of delay can mean a missed window, a cooling market, or a buyer who found something else in the meantime.</p><p>The agent isn\'t in the driver\'s seat. Their listing timeline depends on someone else\'s schedule.</p>',
        },
        system: {
          headline: 'The Real Estate Video Generator puts that control back where it belongs: in the agent\'s hands.',
          body: '<p>Instead of coordinating a video shoot and waiting on an editor, the agent becomes the entire production team, using nothing but their phone. This workflow takes the photos they\'re already taking for the listing and transforms them into a fully edited, publish-ready video, automatically. No scheduling. No back-and-forth. No waiting on a third party to greenlight the next step.</p><p>It\'s not a stripped-down, DIY-looking video either. It\'s a professionally edited piece built for how buyers actually browse: fast, visual, and made for the web and social feeds where listings live and get shared.</p>',
        },
        description: {
          headline: 'The agent walks through the property, takes pictures with their phone, and that\'s it.',
          body: '<p>They upload the photos they\'d take anyway, fill in a few key details about the house, and their job is done.</p><p>From there, the workflow takes over. In a couple of minutes, it stitches the photos into a polished, professionally paced video, complete with smooth transitions and a structure built to hold a viewer\'s attention, ready to publish immediately to the listing site, the agency\'s website, and every social platform where buyers are scrolling.</p><p>What used to take days of coordinating with a videographer and editor now takes minutes, start to finish, with zero dependency on anyone else\'s calendar. The agent lists faster, markets faster, and sells faster, because the biggest bottleneck in the process has simply been removed.</p><p>That\'s the real win here: agents don\'t just get a video. They get their timeline back.</p>',
        },
      },
    },
    project4: {
      title:       'Script Generator',
      painPoint:   'Producing a script for TV, radio, and social media means writing the same story three separate times, in whatever format each platform expects, sometimes in two languages.',
      system:      'A generator that takes one brief and produces scripts formatted for TV, radio, or social media, in English or Spanish.',
      description: 'Enter the topic once and choose the formats needed. The workflow returns one script per format, ready to record or post.',
      modal: {
        painPoint: {
          headline: 'Every producer in TV, radio, and digital media eventually runs into the same job: write the script that sells.',
          body: '<p>Whether it\'s a motorcycle dealership, a bookstore, a restaurant, or an image campaign for a brand trying to reposition itself, someone has to turn a product or a message into words that work on air, on screen, or on a feed.</p><p>That\'s harder than it sounds. A script isn\'t just writing: it\'s writing that has to fit a format, hit a runtime, match the tone of the market it\'s airing in, and still sound like the client, not like a generic ad. Producers end up doing research on top of writing: studying the client\'s brand voice, understanding what resonates in that specific market, adjusting for language and cultural nuance, and then rewriting the same core message in multiple lengths for different platforms.</p><p>It\'s a lot of moving parts for something that, on a busy production day, might need to happen five times before lunch.</p>',
        },
        system: {
          headline: 'The Script Generator takes that entire process and compresses it into something fast, informed, and ready to use.',
          body: '<p>Instead of starting from a blank page, the producer gets a workflow that does the groundwork first: researching the market the script needs to speak to and pulling insight straight from the client\'s own website to understand their voice, tone, and brand identity. From there, it writes. Not a generic template, but a script shaped around what that specific market expects and what that specific client sounds like.</p><p>And because production doesn\'t happen in just one format, the system generates scripts built for Radio, TV, and social media, in the lengths each platform actually needs, with full support for Spanish, meeting the demands of one of the fastest-growing markets in media without adding a second workflow or a translation step.</p>',
        },
        description: {
          headline: 'The producer gives the workflow the essentials, and the system takes it from there.',
          body: '<p>It researches the client\'s website to understand their brand voice and researches the market to understand tone, language, and what actually connects with that audience. Then it writes the script, or scripts, tailored to the platform: a punchy 15-second social cut, a 30-second radio spot, a longer TV narrative, all pulling from the same brand-accurate foundation. Need it in Spanish? It\'s built in, not bolted on.</p><p>What used to take hours of research and multiple rewrites now takes minutes. The producer isn\'t starting from zero and isn\'t guessing at tone. They\'re reviewing a script that already sounds like the brand and already fits the market, ready to move straight into production.</p><p>That\'s the real value: less time writing to figure it out, more time producing something that sells.</p>',
        },
      },
    },
    project5: {
      title:       'LinkedIn Post Generator',
      painPoint:   'Posting on LinkedIn every week takes research, writing, and finding or making an image, on top of whatever else is already on the schedule.',
      system:      'A pipeline that drafts an article and a header image for a topic someone selects, then holds it for review before anything goes out.',
      description: 'Pick a topic and review the draft. Once approved, the workflow publishes the post to LinkedIn directly, no manual copy-pasting.',
      modal: {
        painPoint: {
          headline: 'For some, posting on social media is second nature: a quick thought, a quick share, done.',
          body: '<p>But for professionals, it\'s something else entirely. A LinkedIn post isn\'t just content. It\'s a reflection of expertise, credibility, and relationship-building with clients, colleagues, and community. It has to say something worth reading, look polished enough to be taken seriously, and land at the right moment.</p><p>That\'s where things get hard. Writing a post that actually resonates, not generic, not forgettable, takes time most professionals don\'t have between meetings, projects, and everything else on their plate. And a great post isn\'t just words; it needs a relevant image to stop the scroll and support the message. By the time both are ready, the moment to post has often passed, or the whole thing gets pushed to "later" and never happens.</p><p>The result: valuable insight stays in someone\'s head instead of in front of the audience that needs to see it.</p>',
        },
        system: {
          headline: 'The LinkedIn Post Generator turns that entire process into something fast, professional, and worry-free.',
          body: '<p>Instead of staring at a blank post box trying to find the right words, the workflow generates a well-crafted article-style post paired with a relevant, on-brand image, built to actually resonate with the professional\'s audience, not just fill space.</p><p>But speed doesn\'t mean losing control. Before anything goes live, the user reviews and approves it, so what gets published is always exactly what they want their network to see. It\'s professional content creation and secure, one-click publishing, working together.</p>',
        },
        description: {
          headline: 'The user simply signals what they want to post about, and the workflow takes it from there.',
          body: '<p>It writes a polished, professional article suited for LinkedIn\'s format and pairs it with a relevant image that supports the message visually.</p><p>Once it\'s ready, the user reviews it. Nothing publishes without their approval, giving them full confidence and control over what represents them publicly. Once approved, the post goes live quickly and securely: no extra apps, no manual formatting, no last-minute scrambling to find an image.</p><p>What used to take up an entire block of someone\'s afternoon: writing, editing, sourcing an image, second-guessing the wording, now takes minutes. The professional stays visible, stays consistent, and stays connected with their community and clients, without content creation becoming another job on top of their job.</p><p>That\'s the real win: showing up on LinkedIn the way top professionals do, without the time cost that usually stops them.</p>',
        },
      },
    },
    project6: {
      title:       'Consultation Booking System',
      painPoint:   'Scheduling client consultation calls by hand meant email back-and-forth, double-booking risk, and no-shows from calls nobody remembered to confirm.',
      system:      'A self-serve booking system on n8n and Google Calendar that locks each slot the instant it\'s picked, so two people can never grab the same time.',
      description: 'Clients book an open slot, get an instant confirmation and a 24-hour reminder, and can cancel or reschedule themselves, no back-and-forth required.',
      modal: {
        painPoint: {
          headline: 'Every consultation started with friction, before the client had even become a client.',
          body: '<p>Booking a call sounds simple until it has to happen by hand, over and over, for every new prospect. Someone proposes a few times, waits for a reply, adjusts around a conflict, and confirms, often across two or three emails before a time is actually locked in. Every one of those exchanges is a chance for the lead to lose momentum or go quiet.</p><p>Manual scheduling carries its own risks, too. Without a system checking for conflicts in real time, the same slot can get promised to two different people, and calls that never make it onto a calendar properly get forgotten, by the client, the business, or both. A missed consultation isn\'t just an empty half hour; it\'s a lead that walked away before the relationship even started.</p><p>None of this required bad intentions or bad service. It\'s just what happens when scheduling depends on someone remembering to check an inbox at the right moment.</p>',
        },
        system: {
          headline: 'The Consultation Booking System closes the loop with zero manual intervention.',
          body: '<p>Built on n8n and Google Calendar, the system gives clients a custom-branded booking form that only ever shows real, open availability. There\'s no proposing times or waiting on a reply: the client picks a slot and it\'s theirs.</p><p>The hard part was making that instant confirmation safe. Two people can try to claim the same slot at the exact same moment, so the system closes that race condition with a check-then-lock pattern: it reserves the slot in a lightweight data store the instant it\'s selected, before it ever touches the calendar, then double-checks against Calendar itself as a backstop. It was stress-tested with two real, simultaneous booking attempts on the same slot: exactly one succeeded, cleanly, with no double-booked call and no silent failure.</p><p>From there, the system runs itself: confirmations go out immediately, reminders fire automatically, and clients can manage their own booking without anyone on the business side lifting a finger.</p>',
        },
        description: {
          headline: 'Book, remind, manage: the whole flow runs on its own.',
          body: '<p><strong>Book</strong> — the client picks a date, sees only genuinely open slots, and confirms. Both the client and the business get an instant email the moment the booking is made.</p><p><strong>Remind</strong> — an automated check runs every 30 minutes and emails a reminder roughly 24 hours before each call, so no one shows up having forgotten it was on the calendar.</p><p><strong>Manage</strong> — a secure link in every email lets the client cancel or reschedule themselves, right up to 2 hours before the call, without a single message back to the business.</p><p>The result is a live, fully self-service scheduling flow that removed manual coordination entirely, verified end-to-end with real bookings, a real concurrency test, and full coverage of the business rules that matter: hours, lead time, blackout dates, and cancellation windows.</p>',
        },
      },
    },
    project7: {
      title:       'ASTRA-11 Dashboard',
      painPoint:   'Client details, project status, invoices, and account logins are spread across separate tools, so no one place shows how the business is doing.',
      system:      'A private control center that brings clients, projects, quotes and invoices, and subscriptions together, connected to QuickBooks and 1Password.',
      description: 'One screen for the state of the whole business, with an AI assistant that answers from the live data and asks before it changes anything.',
      modal: {
        painPoint: {
          headline: 'Running a business shouldn\'t mean checking ten different tools.',
          body: '<p>Clients live in one place, project status in another, invoices in the accounting software, and subscriptions and logins somewhere else. Each tool works on its own, but nobody sees the whole business at once. A follow-up gets missed, a renewal charge comes as a surprise, or an unpaid invoice sits unnoticed.</p><p>The cost is attention, and it goes to keeping the tools in sync when it should go to the work.</p>',
        },
        system: {
          headline: 'This is where the ASTRA-11 Dashboard changes the equation.',
          body: '<p>It\'s the main control center ASTRA-11 runs on, built in-house. Clients, projects, quotes, invoices, and recurring subscriptions sit in one interface. It connects to QuickBooks for the financial side and to 1Password for credentials, so the numbers and the logins aren\'t copied by hand from system to system.</p>',
        },
        description: {
          headline: 'One screen for the state of the whole business.',
          body: '<p>The dashboard shows active projects, what\'s due this week, what\'s late, and which clients need a follow-up or have an outstanding balance. Quick actions add a client, create a project, add a task or expense, or create a quote or invoice.</p><p>Quotes and invoices come from QuickBooks, so the books stay the source of truth. A service registry lists every subscription with its owner, cost, and renewal date, and marks the ones coming up soon. Each service points to its credential in 1Password. The dashboard holds only a reference, never the secret, and the 1Password connection is read-only and limited to one vault.</p><p>There\'s also a built-in AI assistant. Ask it about clients, projects, or subscriptions and it answers from the live data. If you ask it to add a client or create a project, it proposes the change and waits for your confirmation before anything happens.</p>',
        },
      },
    },
    cta: {
      eyebrow: 'Have a Similar Problem?',
      heading: 'If one of these looks like your problem, let\'s talk about building yours.',
      body:    'Every system on this page started the same way this conversation would: a specific process that was costing time or money. Tell us what\'s slow, manual, or inconsistent in your operation, and we\'ll tell you honestly whether an automated system is the right fix.',
      button:  'Start a Conversation',
    },
  },

  privacyPolicy: {
    meta: {
      title:       'ASTRA-11 | Privacy Policy',
      description: 'How ASTRA-11 collects, uses, and protects information submitted through astra-11.com, including the contact form and the chat assistant.',
    },
    eyebrow:        'Legal',
    heading:        'Privacy Policy',
    effectiveDate:  'Effective date: August 17, 2026',
    intro:          'ASTRA-11 ("we", "us") operates astra-11.com. This policy explains what information we collect when you use this site — including the contact form and the on-site chat assistant — why we collect it, and how you can control it.',
    collect: {
      heading: 'What We Collect',
      item1:   'Contact form: your name, work email, company (optional), and message — submitted via our form provider, FormSubmit.co, when you request a Discovery Session.',
      item2:   'Chat assistant: the text of your conversation with the on-site assistant, and — only if you choose to share it — your name and email address.',
      item3:   'Language preference: stored only in your browser\'s local storage, never sent to a server.',
      item4:   'Chat session ID: a random identifier stored only in your browser\'s session storage, used solely to give the assistant short-term memory of your current conversation. It clears automatically when you close the tab.',
    },
    why: {
      heading: 'Why We Collect It',
      item1:   'To respond to inquiries submitted through the contact form.',
      item2:   'To answer questions about ASTRA-11\'s services through the chat assistant.',
      item3:   'To follow up with you if you ask us to, or if the assistant determines a Discovery Session would be the right next step.',
      item4:   'We do not use this information for advertising, and we do not build marketing profiles from it.',
    },
    thirdParties: {
      heading: 'Who Processes This Information',
      item1:   '<strong>FormSubmit.co</strong> — delivers contact-form submissions to our inbox. See <a href="https://formsubmit.co/privacy" target="_blank" rel="noopener">FormSubmit\'s privacy policy</a>.',
      item2:   '<strong>Anthropic</strong> — the chat assistant\'s replies are generated using Anthropic\'s Claude models; your conversation text is sent to Anthropic to produce a response. See <a href="https://www.anthropic.com/legal/privacy" target="_blank" rel="noopener">Anthropic\'s privacy policy</a>.',
      item3:   'n8n — the automation workflow that connects the chat assistant to Claude and to Google Sheets runs on our own self-hosted n8n instance; it is not a third-party SaaS reading your data beyond what\'s described here.',
      item4:   '<strong>Google Sheets</strong> — when you (or the assistant, on your behalf) share your name or email for a follow-up, that information is stored in a Google Sheet accessible only to the ASTRA-11 team. See <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google\'s privacy policy</a>.',
    },
    retention: {
      heading: 'Retention',
      item1:   'Lead records (name, email, and what you were interested in) are kept until you ask us to delete them.',
      item2:   'Chat conversation memory is short-lived and used only to keep context within a single session; it is not retained as a permanent transcript.',
      item3:   'Contact-form submissions are retained in our email inbox as part of our normal business records.',
    },
    rights: {
      heading: 'Your Rights',
      body:    'You can ask us to access, correct, or delete any personal information we hold about you at any time by writing to <a href="mailto:hello@astra-11.com">hello@astra-11.com</a>. We\'ll respond within a reasonable time.',
    },
    noSale: {
      heading: 'We Don\'t Sell Your Data',
      body:    'ASTRA-11 does not sell, rent, or trade your personal information to third parties.',
    },
    cookies: {
      heading: 'Cookies & Local Storage',
      body:    'This site does not use advertising or tracking cookies. It uses your browser\'s local storage to remember your language preference and session storage to give the chat assistant short-term memory — both stay on your device and are never used to track you across other sites.',
    },
    updates: {
      heading: 'Changes to This Policy',
      body:    'We may update this policy as the site evolves. Material changes will be posted here with a new effective date.',
    },
    contact: {
      heading: 'Contact',
      body:    'Questions about this policy? Write to <a href="mailto:hello@astra-11.com">hello@astra-11.com</a>.',
    },
  },

  portal: {
    meta: {
      title:       'ASTRA-11 | Client Portal',
      description: 'Private project portal for ASTRA-11 clients: follow progress, download deliverables, and upload files.',
    },
    eyebrow:  'Client portal',
    signOut:  'Sign out',
    gate: {
      heading:     'Open your project portal',
      body:        'Use the private link we sent you, or paste your access code below.',
      label:       'Access code',
      placeholder: 'Paste your access code',
      submit:      'Open portal',
      invalid:     'That code wasn\'t recognized. Check it and try again, or write to hello@astra-11.com.',
    },
    welcome: {
      heading: 'Welcome, {name}',
      body:    'Follow progress, download what we\'ve delivered, and send us files.',
    },
    projects: {
      heading: 'Projects',
      empty:   'No projects here yet. Your project will appear once ASTRA-11 sets up the first milestone.',
      progress: 'Progress',
      updated:  'Updated {date}',
    },
    stages: {
      kickoff:   'Kickoff',
      design:    'Design',
      build:     'Build',
      review:    'Review',
      delivered: 'Delivered',
    },
    milestones: {
      heading:  'Milestones',
      empty:    'Milestones will appear here as the project is planned.',
      done:     'Done',
      active:   'In progress',
      upcoming: 'Upcoming',
    },
    calendar: {
      heading:  'Calendar',
      upcoming: 'Upcoming',
      past:     'Past',
      none:     'Nothing scheduled right now.',
      meeting:  'Meeting',
      deadline: 'Deadline',
      join:     'Join meeting',
      allDay:   'All day',
    },
    reviews: {
      heading:         'For your review',
      status: {
        pending:           'Awaiting your review',
        approved:          'Approved',
        changes_requested: 'Changes requested',
      },
      round:           'Round {n}',
      requested:       'Requested {date}',
      astra:           'ASTRA-11',
      kind: {
        approved:          'Approved',
        changes_requested: 'Requested changes',
      },
      noComments:      'No comments yet.',
      openLink:        'Open link',
      commentLabel:    'Your comment',
      commentPlaceholder: 'Add a comment, or describe the changes you need',
      nameLabel:       'Your name',
      namePlaceholder: 'So we know who replied',
      send:            'Send comment',
      requestChanges:  'Request changes',
      approve:         'Approve',
      confirmApprove:  'Confirm approval',
      approveHint:     'Approving closes this round for {title}. Select Confirm approval to continue.',
      sending:         'Sending…',
      needName:        'Enter your name so we know who replied.',
      needComment:     'Write a comment first.',
      needChanges:     'Describe the changes you need so we can act on them.',
      decidedApproved: 'Approved by {name} on {date}.',
      decidedChanges:  'Changes requested by {name} on {date}. We\'ll share a revised file for the next round.',
      toastComment:    'Comment sent.',
      toastApproved:   'Approved. Thank you.',
      toastChanges:    'Changes requested. We\'ll be in touch.',
      closed:          'This review was already closed. Refreshing.',
      failed:          'Couldn\'t send. Check your connection and try again.',
    },
    files: {
      heading:         'Files',
      deliveredHeading: 'From ASTRA-11',
      deliveredEmpty:  'Nothing delivered yet. Files we share with you will appear here.',
      uploadsHeading:  'From you',
      uploadsEmpty:    'No uploads yet. Drop a file above to send it to us.',
      dropTitle:       'Drop files here',
      dropOr:          'or',
      browse:          'choose files',
      dropHint:        'Documents, images, logos, graphics and MP4 video, up to 150 MB each.',
      download:        'Download',
      preparing:       'Preparing…',
      view:            'View',
      close:           'Close',
      uploading:       'Uploading {name}',
      uploaded:        '{name} uploaded. Thanks.',
    },
    errors: {
      typeNotAllowed: 'That file type isn\'t supported. Send a PDF, Office document, image, graphic file or MP4.',
      tooLarge:       '{name} is over the 150 MB limit. Send a share link to hello@astra-11.com instead.',
      uploadFailed:   'Upload failed. Check your connection and try again.',
      downloadFailed: 'Download failed. Try again in a moment.',
      viewFailed:     'This file can\'t be previewed. Download it instead.',
      loadHeading:    'The portal is unavailable right now',
      loadBody:       'We couldn\'t load your project. Try again, or write to hello@astra-11.com.',
      retry:          'Try again',
    },
  },

};
