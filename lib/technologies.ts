// Original technology brand marks, hosted locally. Sources and license notices
// are kept in public/technology-logos/.
const logos = {
  "JavaScript": "javascript",
  "TypeScript": "typescript",
  "React": "react",
  "Next.js": "nextjs",
  "Vue": "vuejs",
  "Angular": "angular",
  "Tailwind CSS": "tailwindcss",
  "HTML5": "html5",
  "CSS3": "css3",
  "Node.js": "nodejs",
  "Python": "python",
  "PHP": "php",
  "Laravel": "laravel",
  "Express": "express",
  "PostgreSQL": "postgresql",
  "MySQL": "mysql",
  "MongoDB": "mongodb",
  "Redis": "redis",
  "Flutter": "flutter",
  "React Native": "react",
  "Android": "android",
  "iOS": "apple",
  "Firebase": "firebase",
  "WordPress": "wordpress",
  "Shopify": "shopify",
  "WooCommerce": "woocommerce",
  "AWS": "amazonwebservices",
  "Google Cloud": "googlecloud",
  "Azure": "azure",
  "Docker": "docker",
  "GitHub Actions": "githubactions",
  "Cloudflare": "cloudflare",
  "Vercel": "vercel",
  "Linux": "linux",
  "OpenAI": "openai",
  "LangChain": "langchain",
  "n8n": "n8n",
  "GitHub": "github",
  "Figma": "figma",
  "Postman": "postman",
  "VS Code": "vscode",
  "Jira": "jira"
} as const;

export type TechnologyName = keyof typeof logos;
const groups: {category: string; names: TechnologyName[]}[] = [
  {
    "category": "Front-end",
    "names": [
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Vue",
      "Angular",
      "Tailwind CSS",
      "HTML5",
      "CSS3"
    ]
  },
  {
    "category": "Back-end & Data",
    "names": [
      "Node.js",
      "Python",
      "PHP",
      "Laravel",
      "Express",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis"
    ]
  },
  {
    "category": "Mobile & CMS",
    "names": [
      "Flutter",
      "React Native",
      "Android",
      "iOS",
      "Firebase",
      "WordPress",
      "Shopify",
      "WooCommerce"
    ]
  },
  {
    "category": "Cloud & DevOps",
    "names": [
      "AWS",
      "Google Cloud",
      "Azure",
      "Docker",
      "GitHub Actions",
      "Cloudflare",
      "Vercel",
      "Linux"
    ]
  },
  {
    "category": "AI & Tools",
    "names": [
      "OpenAI",
      "LangChain",
      "n8n",
      "Python",
      "GitHub",
      "Figma",
      "Postman",
      "VS Code",
      "Jira"
    ]
  }
];

export const technologyGroups = groups.map(({category, names}) => ({
  category,
  items: names.map(name => ({name, logo: "/technology-logos/" + logos[name] + ".svg"})),
}));
