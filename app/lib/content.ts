export const site = {
  name: "Dobos Denis-Mihai",
  role: "Computer science student",
  location: "Iași, Romania",
  email: "denisdobos43@gmail.com",
  github: "https://github.com/Squirrrell",
  cv: "/CV.pdf",
} as const

export type Project = {
  slug: string
  title: string
  blurb: string
  detail: string
  image: string
  href: string
  tags: string[]
  collaborator?: string
}

export const projects: Project[] = [
  {
    slug: "rezumat-pdf",
    title: "Rezumat PDF",
    blurb: "Local web app that summarises research papers and answers questions about them.",
    detail:
      "Upload a paper, get a summary, then ask follow-up questions about what is actually in it. Runs entirely on your own machine with small models, so nothing leaves the laptop.",
    image: "/rezumat_pdf.png",
    href: "https://github.com/Squirrrell/Rezumat_PDF",
    tags: ["FastAPI", "React", "Python", "NLP"],
  },
  {
    slug: "lfac-compiler",
    title: "LFAC Project",
    blurb: "A small language with its own lexer, parser and semantic checks.",
    detail:
      "University project for the Formal Languages and Compiler Design course. Tokenising, grammar rules, symbol tables, type checking. The part where an error message finally pointed at the right line was worth the whole semester.",
    image: "/flex_yacc.png",
    href: "https://github.com/steve-warlock/LFAC-Project",
    tags: ["C", "Flex", "Bison", "Compilers"],
    collaborator: "Munteanu Stefan",
  },
  {
    slug: "autoclicker",
    title: "Autoclicker",
    blurb: "A small desktop autoclicker with configurable interval and hotkeys.",
    detail:
      "Written because I wanted one and did not want to download a random executable. Simple, readable, does exactly one thing.",
    image: "/mouse2.png",
    href: "https://github.com/Squirrrell/autoclicker",
    tags: ["Python", "Desktop"],
  },
]

export type StackItem = { name: string; slug: string }

/* Logos are pulled from Simple Icons. `slug` is the Simple Icons slug. */
export const stack: StackItem[] = [
  { name: "C++", slug: "cplusplus" },
  { name: "Python", slug: "python" },
  { name: "JavaScript", slug: "javascript" },
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "FastAPI", slug: "fastapi" },
  { name: "Git", slug: "git" },
  { name: "Linux", slug: "linux" },
]

export const experience = [
  {
    title: "Personal projects and self-directed work",
    org: "Independent",
    period: "2023 - Present",
    points: [
      "Building web apps and small utilities end to end, from the API to the interface.",
      "Working across JavaScript, Python and C++, picking the language that fits the problem.",
      "Sharpening problem solving through competitive programming and university coursework.",
    ],
  },
]

export const education = [
  {
    degree: "BSc Computer Science",
    school: "Alexandru Ioan Cuza University of Iași",
    period: "2023 - Present",
  },
  {
    degree: "Mathematics and Computer Science",
    school: 'National College "Costache Negruzzi", Iași',
    period: "2019 - 2023",
  },
  {
    degree: "Middle school",
    school: 'National College "Costache Negruzzi", Iași',
    period: "2015 - 2019",
  },
]

export const skillGroups = [
  { label: "Languages", items: ["C++", "C", "Python", "JavaScript", "Java"] },
  { label: "Building things", items: ["React", "Next.js", "FastAPI", "Tailwind CSS"] },
  { label: "Workflow", items: ["Git", "Linux", "Flex & Bison", "Debugging"] },
]
