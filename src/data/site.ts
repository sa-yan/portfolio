// Central content file — edit everything about the site here.
export const site = {
  name: "Sayan Mondal",
  firstName: "Sayan",
  role: "Full Stack Developer",
  roles: [
    "Full Stack Developer",
    "Backend Engineer",
    "React Native Developer",
    "Problem Solver",
    "Photographer",
  ],
  location: "Kolkata, West Bengal, India",
  email: "sayan.mondal4557@gmail.com",
  resumeUrl: "/resume-sayan.pdf",
  phone: "+91 93393 17773",
  tagline:
    "I design and build full-stack products from idea to production — with an obsession for clean architecture, reliable engineering, and details that feel effortless.",
  socials: {
    github: "https://github.com/sa-yan",
    linkedin: "https://www.linkedin.com/in/sayan-mondal-359489259/",
    leetcode: "https://leetcode.com/sayanmondal", // TODO: replace with real handle
    gfg: "https://www.geeksforgeeks.org/user/sayanmondal", // TODO: replace with real handle
  },
  stats: [
    { value: 500, suffix: "+", label: "DSA Problems Solved" },
    { value: 3, suffix: "", label: "Products Shipped" },
    { value: 4, suffix: "+", label: "Years of Coding" },
    { value: 2026, suffix: "", label: "B.E. — Jadavpur University", plain: true },
  ],
  whatIDo: [
    {
      title: "Backend Engineering",
      body: "Production-grade APIs with Spring Boot, Node.js, WebSockets and WebRTC — JWT auth, rate limiting, and architecture that scales.",
    },
    {
      title: "Frontend & Mobile",
      body: "Fast, polished interfaces with React, React Native and Expo — from admin dashboards to cross-platform apps shipped with EAS.",
    },
    {
      title: "Cloud & DevOps",
      body: "Dockerized deployments on Render with Supabase PostgreSQL, Cloudinary media pipelines and CI-friendly workflows.",
    },
  ],
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "TypeScript", "JavaScript", "Python", "C++", "SQL"] },
  {
    group: "Backend",
    items: [
      "Spring Boot", "Spring Security", "Spring Data JPA", "Hibernate",
      "Node.js", "Express.js", "REST APIs", "WebSockets", "WebRTC", "JWT Auth",
    ],
  },
  { group: "Frontend & Mobile", items: ["React", "React Native", "Expo", "Vite", "Zustand", "HTML", "CSS"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  {
    group: "Cloud & DevOps",
    items: ["Docker", "Render", "Supabase", "Git", "GitHub", "EAS Build", "Cloudinary", "Razorpay API", "Postman"],
  },
  { group: "CS Fundamentals", items: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"] },
];

export type Project = {
  index: string;
  title: string;
  subtitle: string;
  period: string;
  stack: string[];
  description: string;
  highlights: string[];
  accent: "yellow" | "ink";
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    index: "01",
    title: "ZapFile",
    subtitle: "Peer-to-Peer File Sharing App",
    period: "Jul 2026 — Present",
    stack: ["React Native", "TypeScript", "Spring Boot", "WebRTC"],
    description:
      "A cross-platform mobile app that transfers files directly device-to-device over WebRTC data channels — file contents never touch the server.",
    highlights: [
      "Custom acknowledgment-based flow-control protocol (32 KB chunks, 1 MB send window) with resumable, fault-tolerant transfers that recover at the exact byte offset.",
      "Spring Boot WebSocket signaling server exchanging SDP offers and ICE candidates, with automatic fallback to a zero-persistence relay when NAT traversal fails.",
      "Stateless JWT access/refresh tokens, BCrypt hashing, token-bucket rate limiting and QR-code device pairing.",
      "Expo push notifications, live presence tracking and real-time progress — Dockerized backend on Render with Supabase PostgreSQL.",
    ],
    accent: "yellow",
    links: [{ label: "GitHub", href: "https://github.com/sa-yan/ZapFile--Application" }],
  },
  {
    index: "02",
    title: "MotoWrap",
    subtitle: "GPS Ride Tracking App",
    period: "Jun 2026 — Jul 2026",
    stack: ["React Native", "Spring Boot", "PostgreSQL", "Docker"],
    description:
      "A full-stack motorcycle ride tracker recording GPS routes at 1-second intervals — through screen lock, network drops and all.",
    highlights: [
      "Android foreground service with batched, offline-tolerant uploads that retry automatically on network failure.",
      "Client- and server-side GPS signal-quality pipeline filtering low-accuracy fixes, speed spikes and positional jitter, with automatic pause/resume detection.",
      "Server-side ride analytics — Haversine distance, duration, average and top speed — with animated route replays on Leaflet/OpenStreetMap.",
      "Layered REST API with 18+ endpoints, stateless JWT auth and centralized exception handling, deployed with Docker on Render.",
    ],
    accent: "ink",
    links: [{ label: "GitHub", href: "https://github.com/sa-yan/MotoWrap-Application" }],
  },
  {
    index: "03",
    title: "FoodCorner",
    subtitle: "Self-Ordering System for Restaurants",
    period: "Mar 2025 — Jun 2025",
    stack: ["Spring Boot", "PostgreSQL", "React", "Razorpay", "Cloudinary"],
    description:
      "A QR-code-based restaurant self-ordering platform that cuts order placement time by ~40% — customers order, pay and track from their phones.",
    highlights: [
      "Live order lifecycle (PLACED → PREPARING → READY → DELIVERED) backed by a kitchen fulfillment dashboard.",
      "Razorpay checkout with server-side order creation and totals recomputed from database prices — no client-side price tampering.",
      "Fully automated billing: branded PDF invoices generated asynchronously (OpenPDF) and emailed via SMTP after payment.",
      "Cloudinary media pipeline with automatic WebP conversion and compression, plus a full menu-CRUD admin panel.",
    ],
    accent: "yellow",
    links: [{ label: "GitHub", href: "https://github.com/sa-yan/SelfOrderingSystem-frontend" }],
  },
];

export const education = [
  {
    school: "Jadavpur University",
    place: "Kolkata, West Bengal",
    degree: "B.E. in Information Technology",
    detail: "CGPA 7.3 / 10",
    period: "2022 — 2026",
  },
  {
    school: "Bankura Zilla School",
    place: "Bankura, West Bengal",
    degree: "Higher Secondary (Class 12), Science",
    detail: "92.6%",
    period: "2020 — 2022",
  },
];

export const profiles = [
  {
    platform: "LeetCode",
    count: "250+",
    focus: "Dynamic programming, graphs, system design patterns",
    href: "https://leetcode.com/sayanmondal", // TODO
  },
  {
    platform: "GeeksforGeeks",
    count: "250+",
    focus: "Trees, heaps, backtracking, greedy algorithms",
    href: "https://www.geeksforgeeks.org/user/sayanmondal", // TODO
  },
];
