export const nav = [["Home", "/"], ["Services", "/services"], ["About", "/about"], ["Contact", "/contact"]];


export const services = [
  {
    slug: "website-development",
    title: "Website Development",
    desc: "We build modern, responsive, and high-performance websites that strengthen your online presence and drive business growth.",
    icon: "web",
    span: 4,
    tags: ["React JS", "Django", "Python"]
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    desc: "We develop intuitive, high-performance Android and iOS applications for seamless user experiences.",
    icon: "mobile",
    span: 2,
    tags: ["Flutter", "React Native", "Cross-platform"]
  },
  {
    slug: "crm-erp-development",
    title: "CRM & ERP Software",
    desc: "We develop customized CRM and ERP systems to manage customers, employees, inventory, finance, and business operations efficiently.",
    icon: "software",
    span: 2,
    tags: ["CRM", "ERP", "Business Management"]
  },
  {
    slug: "social-media-automation",
    title: "Social Media Automation",
    desc: "We automate social media workflows, content scheduling, customer engagement, and lead management to strengthen your digital presence.",
    icon: "automation",
    span: 2,
    tags: ["AI Automation", "Content Scheduling", "Lead Generation"]
  },
  {
    slug: "voice-call-automation",
    title: "AI Voice Call Bots",
    desc: "We build intelligent voice call bots that handle customer inquiries, automate outbound calls, manage appointments, and improve customer support.",
    icon: "voice",
    span: 2,
    tags: ["AI Voice Agents", "Call Automation", "Customer Support"]
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    desc: "We design intuitive, engaging, and user-focused interfaces that enhance usability and user satisfaction.",
    icon: "design",
    span: 2,
    tags: ["Research", "Prototypes", "Design Systems"]
  },
  {
    slug: "seo-digital-optimization",
    title: "SEO & Digital Optimization",
    desc: "We improve search visibility, website performance, and organic reach through data-driven optimization.",
    icon: "seo",
    span: 3,
    tags: ["Technical SEO", "Web Vitals", "Analytics"]
  },
  {
    slug: "cloud-hosting-deployment",
    title: "Cloud Hosting & Deployment",
    desc: "We deliver secure, scalable cloud infrastructure and streamlined deployment for reliable application performance.",
    icon: "cloud",
    span: 2,
    tags: ["Google Cloud", "AWS", "Docker", "CI/CD"]
  },
  {
    slug: "system-optimization",
    title: "System Optimization",
    desc: "We enhance application speed, efficiency, and scalability through performance and infrastructure optimization.",
    icon: "perf",
    span: 2,
    tags: ["Profiling", "Caching", "Scaling"]
  },
  {
    slug: "maintenance-technical-support",
    title: "Maintenance & Technical Support",
    desc: "We ensure long-term system reliability through proactive monitoring, regular updates, and dependable technical support.",
    icon: "support",
    span: 2,
    tags: ["Monitoring", "Updates", "SLA Support"]
  },
];

// Full class names so Tailwind can detect them
export const spans = { 2: "lg:col-span-2", 3: "lg:col-span-3", 4: "lg:col-span-4", 6: "lg:col-span-6" };

export const steps = [
  { title: "Discovery & Planning", desc: "We learn your business, users and goals, then shape a clear scope and roadmap.", items: ["Stakeholder workshops", "Requirements & scope", "Timeline and estimate"], time: "1–2 weeks" },
  { title: "UI/UX Design", desc: "Wireframes become polished, tested interfaces your users will enjoy.", items: ["User flows & wireframes", "Visual design system", "Clickable prototype"], time: "1 week" },
  { title: "Development", desc: "Clean, well-tested code built in short sprints with regular demos.", items: ["Sprint-based delivery", "Code reviews", "Weekly progress demos"], time: "2–8 weeks" },
  { title: "Testing & Optimization", desc: "We test, measure and tune for speed, security and reliability.", items: ["Functional & device testing", "Performance tuning", "Security checks"], time: "1 week" },
  { title: "Deployment", desc: "A smooth, monitored launch on secure, scalable infrastructure.", items: ["CI/CD pipeline", "Production rollout", "Launch monitoring"], time: "2–3 days" },
  { title: "Maintenance & Support", desc: "We stay with you after launch with updates, fixes and improvements.", items: ["Monitoring & backups", "Feature iterations", "Priority support"], time: "Ongoing" },
];

export const reviews = [
  {type: "Fintech Web Application", review: "The team delivered a reliable and user-friendly fintech platform with excellent performance. Their technical expertise, attention to detail, and commitment to quality made the entire development process smooth.", company: "Fintpro Pvt Ltd"},
  {type: "Education Management Platform", review: "We appreciate the team's dedication in developing an efficient education management platform. The solution has streamlined our academic operations and made managing institutional activities much easier.", company: "Educational Institute"},
  {type: "Surveillance & Networking Solutions", review: "Their team provided a dependable and well-integrated surveillance and networking solution. The implementation was professional, and their technical support and responsiveness were impressive.", company: "Sri Ram Enterprises Pvt Ltd"},
]
export const projects = [
  { title: "Fintech Dashboard", cat: "Web", stack: "React · TypeScript · PostgreSQL", img: "p1" },
  { title: "Fitness Companion", cat: "Mobile", stack: "React Native · Supabase", img: "p2" },
  { title: "Retail Platform", cat: "E-commerce", stack: "Next.js · Django · AWS", img: "p3" },
  { title: "Clinic Scheduler", cat: "Software", stack: "Django · PostgreSQL · Docker", img: "p4" },
  { title: "Travel Booking App", cat: "Mobile", stack: "Flutter · Node · AWS", img: "p5" },
  { title: "Agency Website", cat: "Web", stack: "Next.js · Tailwind CSS", img: "p6" },
];

export const tech = [["Python", "python"], ["Django", "django"], ["React", "react"], ["Flutter", "flutter"], ["JavaScript", "javascript"], ["TypeScript", "typescript"], ["Tailwind CSS", "tailwind"], ["PostgreSQL", "postgresql"], ["Supabase", "supabase"], ["Firebase", "firebase"], ["AWS", "aws"], ["Docker", "docker"], ["Git", "git"]];

export const why = [
  ["Business-focused approach", "We understand your business goals and build solutions aligned with your objectives, priorities, and growth plans."],
  ["Modern technology expertise", "We leverage proven technologies and modern development practices to build secure, efficient, and future-ready solutions."],
  ["Built for scalability", "Our solutions are designed to adapt to changing requirements, growing users, and evolving business demands."],
  ["Reliable ongoing support", "We provide responsive technical assistance, regular maintenance, and continuous improvements to keep your systems running smoothly."],
  ["Performance and quality driven", "We prioritize speed, security, usability, and code quality throughout every stage of development."],
  ["Transparent pricing and communication", "Clear project scopes, honest pricing, and consistent communication ensure you always know what to expect."],
];


export const faqs = [
  [
    "How long does a typical project take?",
    "Most websites take 4–8 weeks, while larger applications and custom software depend on project complexity and requirements."
  ],
  [
    "Do you offer support after launch?",
    "Yes. We provide ongoing maintenance, security updates, performance monitoring, backups, and technical support."
  ],
  [
    "How is project pricing determined?",
    "Pricing depends on project scope, complexity, and timeline. We offer transparent fixed-price and flexible monthly engagement models."
  ],
  [
    "Can you work with our existing systems?",
    "Absolutely. We can audit, upgrade, integrate, and optimize your existing applications and infrastructure."
  ],
];

