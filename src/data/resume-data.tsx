import {
  AmbitLogo,
  BarepapersLogo,
  BimLogo,
  CDGOLogo,
  ClevertechLogo,
  ConsultlyLogo,
  EvercastLogo,
  Howdy,
  JarockiMeLogo,
  JojoMobileLogo,
  Minimal,
  MobileVikingsLogo,
  MonitoLogo,
  NSNLogo,
  ParabolLogo,
  TastyCloudLogo,
  YearProgressLogo,
} from "@/images/logos";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";
import { CodeIcon } from "lucide-react";

export const RESUME_DATA = {
  name: "Florian Hoppe",
  initials: "FH",
  location: "San Francisco, CA",
  locationLink: "https://www.google.com/maps/place/San+Francisco",
  about:
    "Research Engineer building ML-driven automation and prediction systems.",
  summary:
    "I'm a Research Engineer at Strala in San Francisco, working on ML pipelines and LLM-powered systems. I hold an M.Sc. in Computer Science from the Technical University of Munich, with my thesis completed at the University of Cambridge. My experience spans backend development, ML research, and system optimization across Python, Kotlin, and various web technologies.",
  avatarUrl: "/profile_pic.jpg",
  personalWebsiteUrl: "https://flohop.com",
  contact: {
    email: "hoppe.florian02@gmail.com",
    tel: "",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/flohop",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/florian-hoppe-857a7a208/",
        icon: LinkedInIcon,
      },
      {
        name: "LeetCode",
        url: "https://leetcode.com/u/flohop/",
        icon: CodeIcon
      }
    ],
  },
  education: [
    {
      school: "Technical University of Munich (TUM)",
      degree: "M.Sc. in Computer Science — focus on distributed systems, databases and scientific computing. Thesis completed at the University of Cambridge with grade 1.0",
      start: "2024",
      end: "2026",
    },
    {
      school: "Technical University of Munich (TUM)",
      degree: "Bachelor's Degree in Computer Science",
      start: "2020",
      end: "2024",
    },
  ],
  leadership : [
    {
      organization: "Google Developer Student Club Munich",
      label: "Core Team Member",
      start: "2022",
      end: null,
      description: "Organized events and workshops, enhancing technical and communication skills",
      href: "https://gdsc.community.dev/technical-university-of-munich-munich-germany/"
    },
    {
      organization: "JetBrains",
      label: "Campus Ambassador",
      start: "2023",
      end: null,
      description: "Led the planning and execution of events and workshops, fostering community engagement and developing strong organizational, technical, and communication skills",
      href: "https://www.jetbrains.com/education/university-relations/"
    },
    {
      organization: "StartMunich",
      label: "Member",
      start: "2021",
      end: null,
      description: "Participated in multiple events to help build the StartUP community in munich",
      href: "https://www.startmunich.de/"
    }
  ],
  work: [
    {
      company: "Strala",
      link: "https://strala.io",
      badges: ["Python", "LLMs", "GCP"],
      title: "Research Engineer",
      logo: ConsultlyLogo,
      start: "Aug 2026",
      location: "San Francisco",
      end: "Present",
      description: "Built a claims-workflow dependency detector using heuristics and LLMs to guide feature planning. Developed a reserve-prediction pipeline blending tree-based forecasts with LLM-adjusted distributions. Integrated CREMA autoscaling with Cloud Run workers, reducing job queue wait time by 50% and worker costs by 10%.",
    },
    {
      company: "University of Cambridge",
      link: "https://www.cam.ac.uk/",
      badges: ["LLMs", "PyTorch", "Python"],
      title: "Visiting Researcher",
      logo: ConsultlyLogo,
      start: "Oct 2025",
      location: "Cambridge",
      end: "Mar 2026",
      description: "First author, ICML 2026: Controllable and Explainable Personality Sliders for LLMs at Inference Time. Proposed Sequential Adaptive Steering, an inference-time method for composing multiple personality controls in LLMs without updating model weights. Built an activation-steering pipeline and evaluated personality shifts across Llama-3-8B, Mistral-7B, and Qwen2.5-7B.",
    },
    {
      company: "Palantir",
      link: "https://www.palantir.com/",
      badges: ["Java", "GraphQL", "React"],
      title: "Software Engineer Intern",
      logo: ConsultlyLogo,
      start: "May 2025",
      location: "London",
      end: "Aug 2025",
      description: "Developed end-to-end search and indexing functionality for Custom Widgets. This included indexing the metadata in ElasticSearch, creating a search endpoint in REST, a query in GraphQL and integrating the feature in the frontend.",
    },
    {
      company: "JetBrains",
      link: "https://www.jetbrains.com/",
      badges: ["Kotlin", "JVM"],
      title: "Software Engineer on Fleet Core Platform Team (Intern)",
      location: "Munich",
      logo: ConsultlyLogo,
      start: "Mar 2024",
      end: "Mar 2025",
      description: "Implemented high-performance data structures in Kotlin Multiplatform, optimizing memory usage and runtime efficiency. Adapted core Fleet Window Manager features to a new platform, delivering a robust API for other developers.",
    },
    {
      company: "Kertos",
      link: "https://kertos.io",
      badges: ["Python", "Backend", "Automation"],
      title: "Full-Stack Developer Working Student & Automation Lead",
      logo: ParabolLogo,
      location: "Munich",
      start: "Mar 2022",
      end: "Dec 2023",
      description:
        "Led the design, implementation, and production ownership of a Python microservice automating user-data deletion across third-party services, processing more than 10,000 deletion requests."
    },
  ],
  skills: [
    "Python",
    "TypeScript",
    "Kotlin",
    "Java",
    "PyTorch",
    "FastAPI",
    "React",
    "PostgreSQL",
    "GCP",
    "GraphQL",
  ],
  videos: [
    {
      title: "TypeSafe AI",
      description: "Jev in action — eliminating bottlenecks in the claims lifecycle",
      link: "https://lnkd.in/p/ebQtZj2s",
    },
    {
      title: "G-Research",
      description: "ICML 2026 research spotlight — Controllable Personality Sliders for LLMs",
      link: "https://lnkd.in/p/e24baYUR",
    },
  ],
  projects: [
    {
      title: "Check24-holiday-challenge (scholarship application [accepted])",
      techStack: [
        "Full Stack Developer",
        "TypeScript",
        "React",
        "Node.js",
        "GraphQL",
        "Docker",
      ],
      description:
        "Discover ideal holiday hotel from a vast database of over 100 millions offers in under 1 second",
      logo: ParabolLogo,
      link: {
        label: "github.com",
        href: "https://github.com/flohop/holiday-challenge",
      },
    },
    {
      title: "Group Status: Real Time Android App",
      techStack: [
        "Full Stack Developer",
        "TypeScript",
        "React Native",
        "Firebase",
      ],
      description:
        "Meet up when everyone is ready",
      logo: ParabolLogo,
      link: {
        label: "PlayStore",
        href: "https://play.google.com/store/apps/details?id=com.flohop.groupstatus",
      },
    },
    {
      title: "Family Dentistry",
      techStack: [
        "Javascript",
        "HTML",
        "CSS",
      ],
      description:
        "Build the website for the family dentistry and an online booking system",
      logo: ParabolLogo,
      link: {
        label: "Website",
        href: "https://zahnteamhoppe.de/",
      },
    },
    {
      title: "Color Harmony",
      techStack: [
        "Java",
        "Android",
      ],
      description:
        "Create a harmonious color palette from images based on color theory",
      logo: ParabolLogo,
      link: {
        label: "PlayStore",
        href: "https://play.google.com/store/apps/details?id=com.florian.colorharmony_theory_strategy",
      },
    },
  ],
} as const;
