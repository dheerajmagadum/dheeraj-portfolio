export const PLACEHOLDER = "PLACEHOLDER";

export const site = {
  name: "Dheeraj Magadum",
  fullName: "Dheeraj Ashok Magadum",
  wordmark: "DHEERAJ",
  footerName: "DHEERAJ MAGADUM",
  tagline: "Think. Build. Innovate.",
  location: "India",
  status: "Open to internships and opportunities (software or embedded systems)",
  email: "magadumdheeraj1421@gmail.com",
  phone: "+91 8147221411",
  linkedin: "https://linkedin.com/in/dheeraj-magadum",
  github: {
    value: "https://github.com/YOUR-GITHUB-USERNAME",
    isPlaceholder: true,
  },
  resume: "/resume/DHEERAJ_ASHOK_MAGADUM_Resume.pdf",
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  badge: "OPEN TO INTERNSHIPS & OPPORTUNITIES",
  eyebrow: "PORTFOLIO / 2028",
  headlineLead: "Building ideas into ",
  headlineHighlight: "intelligent solutions.",
  greeting: "Hi, I'm Dheeraj Magadum.",
  description:
    "I'm an aspiring software developer and AI/ML enthusiast who enjoys exploring emerging technologies, building innovative projects, and turning complex ideas into practical solutions.",
  identities: ["Software Developer", "AI/ML Enthusiast", "Problem Solver"],
  primaryCta: { label: "Explore My Work", href: "#projects" },
  secondaryCta: {
    label: "Download Resume",
    href: site.resume,
    download: true,
  },
  orbitCoreLabel: "Think.",
  orbitLabels: ["AI / ML", "DATASCIENCE", "DEVELOPMENT", "INNOVATION"],
  socials: [
    {
      label: "GitHub",
      icon: "github",
      href: site.github.value,
      isPlaceholder: site.github.isPlaceholder,
    },
    {
      label: "LinkedIn",
      icon: "linkedin",
      href: site.linkedin,
      isPlaceholder: false,
    },
    {
      label: "Email",
      icon: "mail",
      href: `mailto:${site.email}`,
      isPlaceholder: false,
    },
  ],
};

export const about = {
  eyebrow: "ABOUT",
  heading: "Beyond the Code.",
  subtitle: "A little about the person behind the projects.",
  paragraphs: [
    "I'm Dheeraj Magadum, a technology enthusiast who enjoys transforming ideas into working solutions.",
    "My interests revolve around software development, artificial intelligence, machine learning, and emerging technologies.",
    "I enjoy experimenting with new tools, exploring challenging problems, participating in technical activities, and continuously improving my skills.",
    "For me, technology is more than writing code. It's about creating things that solve meaningful problems.",
  ],
  info: [
    { label: "Name", value: site.name },
    { label: "Focus", value: "Software Development & AI/ML" },
    { label: "Interests", value: "Building, Learning, Experimenting" },
    { label: "Location", value: site.location },
  ],
  exploringLabel: "Currently Exploring",
};

export const projects = {
  eyebrow: "SELECTED WORK",
  heading: "Things I've Built.",
  subtitle: "Experiments, ideas, and solutions brought to life through code.",
  items: [
    {
      id: "evidence-calibrated-code-review",
      name: "Evidence-Calibrated Code Review",
      featured: true,
      status: "Featured",
      icon: "code",
      image: "",
      imageIsPlaceholder: true,
      date: "Date TBA",
      description:
        "An intelligent code review project designed to make code analysis more evidence-based, structured, and useful.",
      details: [
        "Stack and live links are PLACEHOLDER values. Add them in src/data/config.js.",
      ],
      stack: ["Stack"],
      stackIsPlaceholder: true,
      github: "",
      live: "",
    },
    {
      id: "vacansee-smart-parking-lot",
      name: "VacanSee: Smart Parking Lot",
      featured: false,
      status: "",
      icon: "parking",
      image: "",
      imageIsPlaceholder: true,
      date: "Date TBA",
      description:
        "Sensor-based vehicle detection, slot status monitoring, and automated gate control.",
      details: [
        "Raspberry Pi 5 with ultrasonic and IR sensors.",
        "Servo motor for automated gate control.",
        "Real-time terminal display for slot status.",
      ],
      stack: ["Raspberry Pi 5", "Ultrasonic sensors", "IR sensors", "Servo motor"],
      stackIsPlaceholder: false,
      github: "",
      live: "",
    },
    {
      id: "iot-smart-sewage-monitoring",
      name: "IoT Smart Sewage Monitoring",
      featured: false,
      status: "",
      icon: "waves",
      image: "",
      imageIsPlaceholder: true,
      date: "Date TBA",
      description:
        "Monitors sewage systems for potential blockages and harmful or flammable gases.",
      details: [
        "Ultrasonic sensor support for blockage detection.",
        "Gas sensor support for harmful and flammable gas detection.",
      ],
      stack: ["IoT platform", "Ultrasonic sensor", "Gas sensor"],
      stackIsPlaceholder: false,
      github: "",
      live: "",
    },
    {
      id: "e-billing-and-store-management",
      name: "E-Billing and Store Management",
      featured: false,
      status: "",
      icon: "receipt",
      image: "",
      imageIsPlaceholder: true,
      date: "Date TBA",
      description:
        "Automated invoices, item management, discounts, and digital billing.",
      details: [
        "Planned: UPI integration, sales analytics, mobile app, cloud storage, and multi-store support.",
      ],
      stack: ["HTML", "CSS", "JavaScript", "SQL"],
      stackIsPlaceholder: false,
      github: "",
      live: "",
    },
    {
      id: "athlix-sports-performance",
      name: "Athlix: AI-Powered Sports Performance App",
      featured: false,
      status: "In progress",
      icon: "activity",
      image: "",
      imageIsPlaceholder: true,
      date: "Date TBA",
      description:
        "Training, goal, and session tracking with AI-based performance tracking.",
      details: [
        "Athlete dashboard for training, goals, and sessions.",
        "AI-based performance tracking.",
      ],
      stack: ["AI-powered tracking", "Athlete dashboard"],
      stackIsPlaceholder: false,
      github: "",
      live: "",
    },
  ],
};

export const skills = {
  eyebrow: "CAPABILITIES",
  heading: "My Technical Arsenal.",
  subtitle: "Tools and technologies I use to turn ideas into reality.",
  categories: [
    {
      title: "Programming",
      icon: "code",
      items: [
        { name: "Python", icon: "code" },
        { name: "C++", icon: "code" },
        { name: "JavaScript", icon: "code" },
        { name: "Java (basics)", icon: "code" },
        { name: "SQL", icon: "database" },
      ],
    },
    {
      title: "AI & ML",
      icon: "brain",
      items: [
        { name: "Machine Learning", icon: "brain" },
        { name: "Deep Learning", icon: "brain", isPlaceholder: true },
        { name: "Neural Networks", icon: "brain", isPlaceholder: true },
        { name: "Data Analysis", icon: "database", isPlaceholder: true },
        { name: "Model integration", icon: "layers" },
      ],
    },
    {
      title: "Web",
      icon: "globe",
      items: [
        { name: "HTML", icon: "code" },
        { name: "CSS", icon: "code" },
        { name: "JavaScript", icon: "code" },
        { name: "SQL", icon: "database" },
      ],
    },
    {
      title: "Tools & Hardware",
      icon: "cpu",
      items: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "VS Code", icon: "terminal", isPlaceholder: true },
        { name: "Raspberry Pi 5", icon: "cpu" },
        { name: "Ultrasonic and IR sensors", icon: "sensor" },
        { name: "Gas sensors", icon: "sensor" },
        { name: "Servo motors", icon: "cpu" },
      ],
    },
  ],
};

export const journey = {
  eyebrow: "TIMELINE",
  heading: "The Journey So Far.",
  categories: [
    "Education",
    "Projects",
    "Technical events",
    "Certifications",
  ],
  items: [
    {
      date: "Expected 2028",
      category: "Education",
      title: "B.E. Information Science",
      description: "BNM Institute of Technology · Currently in 5th semester",
      icon: "education",
      isEmpty: false,
    },
    {
      date: "Date TBA",
      category: "Projects",
      title: "Building across software, AI/ML, and IoT",
      description:
        "Evidence-Calibrated Code Review, VacanSee, IoT Smart Sewage Monitoring, E-Billing, and Athlix.",
      icon: "projects",
      isEmpty: false,
    },
    {
      date: "Date TBA",
      category: "Technical events",
      title: "FKCCI Manthan Competition",
      description: "Participant.",
      icon: "events",
      isEmpty: false,
    },
    {
      date: "Date TBA",
      category: "Certifications",
      title: "Samsung Innovation Campus",
      description: "Artificial Intelligence domain.",
      icon: "certifications",
      isEmpty: false,
    },
  ],
};

export const exploring = {
  eyebrow: "CURRENTLY EXPLORING",
  heading: "Always Learning. Always Building.",
  tags: [
    "Artificial Intelligence",
    "Machine Learning",
    "Neural Networks",
    "Software Engineering",
    "Problem Solving",
    "Emerging Technologies",
  ],
};

export const contact = {
  eyebrow: "CONTACT",
  heading: "Have an idea? Let's build something.",
  description:
    "I'm always interested in connecting with developers, exploring opportunities, collaborating on interesting projects, and learning from people who love technology.",
  primaryCta: { label: "Let's Talk →", href: `mailto:${site.email}` },
  secondaryCta: {
    label: "Download Resume",
    href: site.resume,
    download: true,
  },
  tiles: [
    {
      label: "Email",
      value: site.email,
      icon: "mail",
      href: `mailto:${site.email}`,
      isPlaceholder: false,
    },
    {
      label: "LinkedIn",
      value: "Connect on LinkedIn",
      icon: "linkedin",
      href: site.linkedin,
      isPlaceholder: false,
    },
    {
      label: `GitHub (${PLACEHOLDER})`,
      value: "Add your GitHub URL in src/data/config.js",
      icon: "github",
      href: "",
      isPlaceholder: true,
    },
  ],
};

export const footer = {
  tagline: "Designed with curiosity. Built with code.",
  backToTop: "Back to top",
  links: [
    {
      label: "GitHub",
      href: site.github.value,
      isPlaceholder: site.github.isPlaceholder,
    },
    { label: "LinkedIn", href: site.linkedin, isPlaceholder: false },
    { label: "Email", href: `mailto:${site.email}`, isPlaceholder: false },
  ],
};
