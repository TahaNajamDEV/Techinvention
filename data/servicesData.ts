export interface ServiceItem {
  slug: string;
  title: string;
  shortDesc: string;
  price: string;
  tags: string[];
  image: { src: string; alt: string };
  insightIntro: string;
  deliverables: string[];
  blog: {
    slug: string;
    title: string;
    date: string;
    readTime: string;
    summary: string;
    paragraphs: string[];
  };
}

export const servicesData: ServiceItem[] = [
  {
    slug: "custom-web-development",
    title: "Custom Web Development",
    shortDesc:
      "High-speed custom websites & web apps engineered with Next.js, React, and TypeScript. Zero template bloat, sub-second load times, and clean semantic HTML built to rank on Google.",
    price: "Starting at $499",
    tags: ["Next.js & React", "TypeScript", "Custom Web Apps", "API Integrations", "100/100 Speed"],
    image: { src: "/services/customwebServ.jpg", alt: "Custom Web Development" },
    insightIntro:
      "Off-the-shelf themes slow down growth and hurt search rankings. We engineer bespoke web applications using modern React and Next.js architecture that load instantly and scale effortlessly.",
    deliverables: [
      "Server-Side & Static HTML Rendering for Instant Google Indexing",
      "95+ Google PageSpeed & Core Web Vitals Score",
      "Custom REST / GraphQL API & Database Integration",
      "Mobile-First Responsive Architecture",
      "Zero Plugin Bloat & Enterprise Security",
    ],
    blog: {
      slug: "why-custom-web-development-beats-templates-for-seo",
      title: "Why Custom Web Development Beats Templates for Google Indexing & Speed",
      date: "December 2, 2026",
      readTime: "4 min read",
      summary:
        "Learn how clean custom code eliminates render-blocking scripts and accelerates Google crawling.",
      paragraphs: [
        "Search engines reward websites that deliver fast, clean HTML directly to crawlers. Heavy page builders often inject thousands of lines of unused CSS and JavaScript that delay rendering.",
        "By building custom platforms with Next.js and TypeScript, every route compiles into lightweight, structured HTML. Visitors experience instant transitions while Googlebot indexes pages without crawl budget waste.",
      ],
    },
  },
  {
    slug: "wordpress-elementor-pro",
    title: "WordPress & Elementor Pro",
    shortDesc:
      "Clean, licensed & security-hardened WordPress websites built with genuine Elementor Pro. Optimized DOM output, Wordfence firewall protection, and easy content management without malware risks.",
    price: "Starting at $299",
    tags: ["Genuine Elementor Pro", "Wordfence Security", "Speed Optimization", "Custom Themes", "Malware Cleanup"],
    image: { src: "/services/wordpressServ.png", alt: "WordPress & Elementor Pro" },
    insightIntro:
      "WordPress powers over 40% of the web, but nulled plugins and bloated layouts cause hacks and slow speeds. We build clean, genuine Elementor Pro sites with strict security hardening.",
    deliverables: [
      "100% Genuine & Updated Elementor Pro Setup",
      "Wordfence Firewall & Malware Protection Hardening",
      "LiteSpeed / Server-Level Caching & DOM Optimization",
      "RankMath / Yoast Technical SEO Configuration",
      "Easy Drag-and-Drop Dashboard Training",
    ],
    blog: {
      slug: "how-to-keep-wordpress-elementor-fast-and-secure",
      title: "How to Keep WordPress & Elementor Pro Fast, Secure, and Malware-Free",
      date: "December 2, 2026",
      readTime: "5 min read",
      summary:
        "Essential steps to eliminate nulled plugin risks, harden WordPress security, and pass Core Web Vitals.",
      paragraphs: [
        "Cracked or nulled plugins are the number one cause of WordPress backdoors and Google search blacklisting. Replacing them with genuine, updated licenses immediately closes critical vulnerabilities.",
        "Combining clean Elementor Flexbox containers with server caching and a configured firewall keeps load times under two seconds while safeguarding your domain authority.",
      ],
    },
  },
  {
    slug: "ai-agents-automation",
    title: "AI Agents & Automation",
    shortDesc:
      "Autonomous AI agents & n8n workflows that automate customer support, WhatsApp/CRM lead qualification, and repetitive daily operations 24/7 using OpenAI and Claude models.",
    price: "Starting at $599",
    tags: ["Custom AI Agents", "n8n & Make Workflows", "WhatsApp AI Bots", "CRM Automation", "Knowledge Base AI"],
    image: { src: "/heroBanner/aiSearch.png", alt: "AI Agents & Automation" },
    insightIntro:
      "Stop losing leads to slow manual replies. We build intelligent AI agents connected to your website, WhatsApp, and CRM to qualify prospects and automate workflows around the clock.",
    deliverables: [
      "Custom Trained AI Support & Sales Agents",
      "n8n & Make Automated Business Pipelines",
      "WhatsApp, Website Chat & Email Auto-Qualification",
      "Automated Appointment Booking & CRM Sync",
      "Secure API Setup with OpenAI / Anthropic Models",
    ],
    blog: {
      slug: "automating-business-workflows-with-custom-ai-agents",
      title: "How Custom AI Agents & Automation Cut Operational Costs by 60%",
      date: "December 2, 2026",
      readTime: "4 min read",
      summary:
        "A practical guide to deploying autonomous AI agents for 24/7 lead capture and workflow automation.",
      paragraphs: [
        "Modern businesses are moving beyond static contact forms to autonomous AI agents. When a visitor asks a question, an AI agent trained on your exact services answers instantly and books a call.",
        "By connecting n8n workflows to your CRM and messaging channels, repetitive follow-ups and data entry run automatically without human bottlenecks.",
      ],
    },
  },
  {
    slug: "shopify-ecommerce",
    title: "Shopify & E-Commerce",
    shortDesc:
      "Stores engineered to convert visitors into buyers. We build fast, mobile-first Shopify and WooCommerce stores with seamless checkout, payment gateways, and high-converting product pages.",
    price: "Starting at $399",
    tags: ["Shopify Stores", "WooCommerce", "Payment Gateways", "Conversion Optimization", "Custom Liquid"],
    image: { src: "/services/shopifyServ.jpg", alt: "Shopify & E-Commerce" },
    insightIntro:
      "An online store needs speed, trust, and frictionless mobile checkout to maximize sales. We design and develop conversion-focused Shopify and WooCommerce stores tailored to your brand.",
    deliverables: [
      "Custom Shopify Theme & Product Page Design",
      "Mobile-First Cart & One-Page Checkout Optimization",
      "Local & International Payment Gateway Integration",
      "Product Schema & E-Commerce SEO Setup",
      "High-Speed Image Compression & App Cleanup",
    ],
    blog: {
      slug: "ecommerce-conversion-optimization-tips-for-shopify",
      title: "7 Proven Shopify & E-Commerce Design Tweaks That Double Conversions",
      date: "December 2, 2026",
      readTime: "5 min read",
      summary:
        "From mobile sticky carts to sub-second product pages, optimize your e-commerce store for higher revenue.",
      paragraphs: [
        "Over 75% of e-commerce traffic arrives on mobile phones. If product pages take more than three seconds to load or hide shipping details, shoppers abandon their carts immediately.",
        "Adding clear trust signals, streamlined navigation, fast image delivery, and simplified checkout flows directly lifts conversion rates and average order value.",
      ],
    },
  },
  {
    slug: "ui-ux-figma-design",
    title: "UI/UX Figma Design",
    shortDesc:
      "Interfaces people love to use. We craft modern, conversion-focused wireframes, design systems, and interactive Figma prototypes ready for pixel-perfect development.",
    price: "Starting at $249",
    tags: ["UI Design", "UX Research", "Wireframes", "Interactive Prototypes", "Design Systems"],
    image: { src: "/services/ecommerceSol.png", alt: "UI/UX Figma Design" },
    insightIntro:
      "Great digital products begin with clear visual hierarchy and intuitive user journeys. We design complete Figma UI/UX systems that turn complex ideas into effortless interfaces.",
    deliverables: [
      "User Flow Mapping & Low-Fidelity Wireframes",
      "High-Fidelity Desktop & Mobile UI Screens",
      "Clickable Interactive Figma Prototypes",
      "Reusable Component Library & Style Guide",
      "Developer-Ready Figma Handoff",
    ],
    blog: {
      slug: "why-ui-ux-design-in-figma-saves-development-costs",
      title: "Why Prototyping in Figma Before Coding Saves 40% in Development Costs",
      date: "December 2, 2026",
      readTime: "3 min read",
      summary:
        "See how interactive wireframing prevents expensive mid-project revisions and aligns user flows.",
      paragraphs: [
        "Writing production code before validating layout and user journeys often leads to costly redesigns halfway through a project.",
        "Prototyping in Figma lets stakeholders test every screen, refine typography, and finalize user actions early—making development faster and cleaner.",
      ],
    },
  },
  {
    slug: "technical-seo-speed",
    title: "Technical SEO & Speed",
    shortDesc:
      "Rank higher on Google & AI Search (GEO/AEO). We fix indexing bottlenecks, Core Web Vitals, Schema markup, sitemaps, and llms.txt so search engines and AI models recommend your business.",
    price: "Starting at $199",
    tags: ["Google Search Console", "Core Web Vitals", "GEO & AEO (llms.txt)", "Schema Markup", "90+ Speed Score"],
    image: { src: "/services/googlesc.jpg", alt: "Technical SEO & Speed" },
    insightIntro:
      "Even the best website cannot generate leads if Google cannot crawl or index it properly. We fix technical errors, boost PageSpeed scores, and optimize your site for AI search engines.",
    deliverables: [
      "Google Search Console Indexing & Sitemap Fixes",
      "robots.txt, llms.txt & .htaccess Server Configuration",
      "JSON-LD Organization & Service Schema Markup",
      "Core Web Vitals (LCP, CLS, INP) Optimization",
      "301 Redirect Mapping for Domain Migrations",
    ],
    blog: {
      slug: "technical-seo-and-llms-txt-guide-for-ai-search",
      title: "Technical SEO & llms.txt: How to Rank on Google and AI Search Engines",
      date: "December 2, 2026",
      readTime: "5 min read",
      summary:
        "Discover how clean sitemaps, structured data, and llms.txt help Google and AI assistants cite your brand.",
      paragraphs: [
        "Modern discovery happens across both traditional Google search and AI platforms like ChatGPT, Gemini, and Perplexity. Both rely on fast, structured, easily crawlable text.",
        "Pairing clean XML sitemaps and JSON-LD schema with a dedicated llms.txt file gives search crawlers and AI models an authoritative summary of your services.",
      ],
    },
  },
];
