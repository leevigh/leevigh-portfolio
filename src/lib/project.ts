import { ProjectData } from "./types";

const projects: ProjectData[] = [
  {
    title: "Coinsafe",
    description: "A crypto savings and off-ramp application built for retail users. Integrated Fonbnk API, thirdweb SDK, and multi-signature security layers.",
    techStack: ["React", "thirdweb", "Express.js", "Fonbnk API"],
    category: "Web3",
    liveDemoUrl: "https://coinsafe.network/",
    githubUrl: "#",
  },
  {
    title: "Zynta Finance",
    description: "A secure cross-border payment platform utilizing stablecoins to facilitate fast, low-cost global settlements.",
    techStack: ["Next.js", "TanStack Query", "TypeScript"],
    category: "Web3",
    liveDemoUrl: "https://zynta.com/",
    githubUrl: "#",
  },
  {
    title: "6030 Health",
    description: "A comprehensive Patient Registration and Clinical Laboratory Information System (LIS) handling specimen lifecycles and diagnostics data.",
    techStack: ["Next.js 15", "React 19", "TanStack Query", "Zod", "Vitest"],
    category: "Healthcare",
    liveDemoUrl: "https://6030-health-patient-registration-fr.vercel.app/login",
    githubUrl: "#",
  },
  {
    title: "Kaban Properties",
    description: "Premium property portfolio listings and management dashboards. Designed with custom Mapbox API visual routing and detailed tenant data analytics.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Mapbox API"],
    category: "Proptech",
    liveDemoUrl: "https://www.kaban.properties/",
    githubUrl: "#",
  },
  {
    title: "Realtor Central",
    description: "A modern real estate portal listing high-quality properties in Nigeria, facilitating seamless landlord-agent-client connections.",
    techStack: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    category: "Proptech",
    liveDemoUrl: "https://realtorcentralng.com/",
    githubUrl: "#",
  },
  {
    title: "Lotus E-commerce",
    description: "A mobile-first agrarian and lifestyle e-commerce store with integrated micro-financing and Point-of-Sale (POS) capabilities.",
    techStack: ["Next.js 15", "React Query v5", "Tailwind CSS", "TypeScript"],
    category: "E-commerce",
    liveDemoUrl: "https://lotus-ecommerce.vercel.app/",
    githubUrl: "#",
  },
];

export const getProjects = (): ProjectData[] => projects;
