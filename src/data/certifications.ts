export interface Certification {
  name: string;
  issuer: string;
  date: string;
  link: string;
  icon: string;
  category: string;
  credentialId?: string;
  /** Shown first when a caller renders a capped subset (e.g. the homepage). */
  featured?: boolean;
}

export const certifications: Certification[] = [
  {
    name: ".NET Full Stack Developer - C# Corner",
    issuer: "C# Corner",
    date: "May 2025",
    link: "https://www.c-sharpcorner.com/uploadfile/certification-exam/rzmmaqtc/certification.pdf?trk=public_profile_see-credential",
    icon: "💻",
    category: "Development",
    featured: true,
  },
  {
    name: "FHIR Fundamentals Course",
    issuer: "Medblocks",
    date: "2026",
    credentialId: "ab1c0a82-56f3-415a-acc7-a386a247a592",
    link: "https://medblocks.com/certificates/ab1c0a82-56f3-415a-acc7-a386a247a592",
    icon: "🏥",
    category: "Healthcare Interoperability",
    featured: true,
  },
  {
    name: "Career Essentials in GitHub Professional Certificate",
    issuer: "GitHub",
    date: "2026",
    link: "https://www.linkedin.com/learning/certificates/e4758082d323772e01b7959d16e482cb5e016db19b97009c0b0f23754b94c0cb",
    icon: "🐙",
    category: "Version Control",
  },
  {
    name: "Practical GitHub Actions",
    issuer: "LinkedIn",
    date: "2026",
    link: "https://www.linkedin.com/learning/certificates/e2d781363da247a09d414aeec5561015426844e1f3eaa866f0e94cec8d6281cb",
    icon: "🔁",
    category: "DevOps",
  },
];
