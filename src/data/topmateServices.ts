// Topmate services configuration for booking flow
export type TopmateService = {
  id: string;
  title: string;
  description: string;
  type: string;
  duration?: string;
  price: number;
  discountPrice?: number;
  badge?: string;
  link?: string; // omitted = handled through the inquiry form
  packageDetails?: Array<{
    title: string;
    duration: string;
    price: number;
  }>;
};

// Developer-focused sessions shown on the Services page.
export const topmateServices: TopmateService[] = [
  {
    id: "discovery-call",
    title: "Free Discovery Call",
    description:
      "Explore how I can help with your project: scope, approach and a rough estimate.",
    type: "Video Meeting",
    duration: "15 min",
    price: 0,
    badge: "Popular",
    link: "https://topmate.io/elanchezhiyan_poosamani/1648346",
  },
  {
    id: "technical-consultation",
    title: "Technical Consultation",
    description:
      "Talk through a technical problem, a design decision or a tech stack choice with a senior .NET and Azure developer.",
    type: "Video Meeting",
    duration: "Scheduled on request",
    price: 0,
    badge: "Consulting",
  },
  {
    id: "architecture-review",
    title: "Architecture Review",
    description:
      "A review of your system design, cloud setup and scalability, with a written list of risks and recommendations.",
    type: "Review",
    duration: "Scoped per project",
    price: 0,
    badge: "Review",
  },
  {
    id: "code-review",
    title: "Code Review",
    description:
      "A focused review of your .NET, React or SQL code for bugs, security, performance and maintainability.",
    type: "Review",
    duration: "Scoped per project",
    price: 0,
    badge: "Review",
  },
];

// Career and mentoring offerings. Not shown on /services; reserved for a
// separate career page so the services page stays focused on development work.
export const careerServices: TopmateService[] = [
  {
    id: "quick-chat",
    title: "Quick Chat",
    description:
      "Have a brief discussion about what I do, how I can help you, or ask any short query about interview prep or tech advice.",
    type: "Video Meeting",
    duration: "10 min",
    price: 180,
    discountPrice: 100,
    badge: "Quick Connection",
    link: "https://topmate.io/elanchezhiyan_poosamani/1648352",
  },
  {
    id: "discovery-call",
    title: "Discovery Call",
    description:
      "Explore how I can help with your tech goals or project.",
    type: "Video Meeting",
    duration: "15 min",
    price: 0,
    badge: "Popular",
    link: "https://topmate.io/elanchezhiyan_poosamani/1648346",
  },
  {
    id: "resume-portfolio-review",
    title: "Resume & Portfolio Review",
    description:
      "Get expert feedback on your resume and portfolio to make a lasting impression.",
    type: "Video Meeting",
    duration: "30 min",
    price: 200,
    discountPrice: 150,
    badge: "Professional Review",
    link: "https://topmate.io/elanchezhiyan_poosamani/1648290",
  },
  {
    id: "dev-mentor-chat",
    title: "1:1 Dev Mentor Chat",
    description:
      "Tailored mentoring in .NET, React & DevOps.",
    type: "Video Meeting",
    duration: "30 min",
    price: 500,
    discountPrice: 300,
    badge: "Mentorship",
    link: "https://topmate.io/elanchezhiyan_poosamani/1648332",
  },
  {
    id: "optimizing-linkedin-profile",
    title: "Optimizing LinkedIn Profile",
    description:
      "Make your LinkedIn stand out professionally.",
    type: "Digital Product",
    price: 50,
    discountPrice: 20,
    badge: "Best Seller",
    link: "https://topmate.io/elanchezhiyan_poosamani/1648411",
  },
  {
    id: "ats-resume-format",
    title: "ATS Resume format",
    description:
      "Get an ATS-optimized resume that lands interviews.",
    type: "Digital Product",
    price: 100,
    discountPrice: 50,
    link: "https://topmate.io/elanchezhiyan_poosamani/1648433",
  },
  {
    id: "priority-tech-help",
    title: "Priority Tech Help",
    description:
      "Expert .NET & React help – fast, reliable, priority.",
    type: "Priority DM",
    duration: "Replies in a day",
    price: 50,
    badge: "Popular",
    link: "https://topmate.io/elanchezhiyan_poosamani/1648307",
  },
  {
    id: "career-kickstart-pack",
    title: "Career Kickstart Pack",
    description:
      "Mentorship, resume review & clarity call—everything to grow.",
    type: "Package",
    packageDetails: [
      { title: "Discovery Call", duration: "15 min", price: 0 },
      { title: "Resume & Portfolio Review", duration: "30 min", price: 150 },
      { title: "1:1 Dev Mentor Chat", duration: "30 min", price: 300 },
    ],
    price: 450,
    badge: "Best Deal",
    link: "https://topmate.io/elanchezhiyan_poosamani/1648361",
  },
];
