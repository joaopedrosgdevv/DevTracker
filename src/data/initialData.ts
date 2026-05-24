import { Subject, Technology, WeeklyStudy } from "@/types";

export const technologies: Technology[] = [
  { id: 1, name: "HTML5", level: "Avançado", category: "Front-end", color: "bg-orange-500" },
  { id: 2, name: "CSS3", level: "Avançado", category: "Front-end", color: "bg-blue-500" },
  { id: 3, name: "JavaScript", level: "Estudando", category: "Front-end", color: "bg-yellow-500" },
  { id: 4, name: "TypeScript", level: "Iniciante", category: "Front-end", color: "bg-blue-600" },
  { id: 5, name: "React", level: "Estudando", category: "Front-end", color: "bg-cyan-500" },
  { id: 6, name: "Next.js", level: "Iniciante", category: "Front-end", color: "bg-neutral-200" },
  { id: 7, name: "Vue.js", level: "Iniciante", category: "Front-end", color: "bg-green-500" },
  { id: 8, name: "Angular", level: "Iniciante", category: "Front-end", color: "bg-red-500" },
  { id: 9, name: "Tailwind CSS", level: "Estudando", category: "Front-end", color: "bg-sky-500" },
  { id: 10, name: "Bootstrap", level: "Intermediário", category: "Front-end", color: "bg-purple-500" },

  { id: 11, name: "Node.js", level: "Estudando", category: "Back-end", color: "bg-green-600" },
  { id: 12, name: "Express", level: "Estudando", category: "Back-end", color: "bg-gray-400" },
  { id: 13, name: "Java", level: "Estudando", category: "Back-end", color: "bg-orange-600" },
  { id: 14, name: "Spring Boot", level: "Iniciante", category: "Back-end", color: "bg-green-700" },
  { id: 15, name: "Python", level: "Intermediário", category: "Back-end", color: "bg-yellow-600" },
  { id: 16, name: "FastAPI", level: "Iniciante", category: "Back-end", color: "bg-teal-500" },
  { id: 17, name: "Django", level: "Iniciante", category: "Back-end", color: "bg-green-800" },
  { id: 18, name: "PHP", level: "Iniciante", category: "Back-end", color: "bg-indigo-500" },
  { id: 19, name: "Laravel", level: "Iniciante", category: "Back-end", color: "bg-red-600" },
  { id: 20, name: "C#", level: "Iniciante", category: "Back-end", color: "bg-purple-700" },
  { id: 21, name: ".NET", level: "Iniciante", category: "Back-end", color: "bg-violet-600" },

  { id: 22, name: "SQL", level: "Intermediário", category: "Database", color: "bg-blue-700" },
  { id: 23, name: "MySQL", level: "Intermediário", category: "Database", color: "bg-blue-500" },
  { id: 24, name: "PostgreSQL", level: "Iniciante", category: "Database", color: "bg-indigo-600" },
  { id: 25, name: "MongoDB", level: "Estudando", category: "Database", color: "bg-green-500" },
  { id: 26, name: "Prisma", level: "Estudando", category: "Database", color: "bg-white" },

  { id: 27, name: "React Native", level: "Iniciante", category: "Mobile", color: "bg-cyan-600" },
  { id: 28, name: "Flutter", level: "Iniciante", category: "Mobile", color: "bg-sky-600" },
  { id: 29, name: "Kotlin", level: "Iniciante", category: "Mobile", color: "bg-purple-600" },
  { id: 30, name: "Swift", level: "Iniciante", category: "Mobile", color: "bg-orange-500" },

  { id: 31, name: "Git", level: "Intermediário", category: "Tools", color: "bg-red-500" },
  { id: 32, name: "GitHub", level: "Intermediário", category: "Tools", color: "bg-white" },
  { id: 33, name: "Docker", level: "Iniciante", category: "Tools", color: "bg-blue-400" },
  { id: 34, name: "Figma", level: "Intermediário", category: "Tools", color: "bg-pink-600" },
  { id: 35, name: "Linux", level: "Iniciante", category: "Tools", color: "bg-yellow-400" },
  { id: 36, name: "Vercel", level: "Estudando", category: "Tools", color: "bg-white" },

  { id: 37, name: "Pandas", level: "Iniciante", category: "Data/AI", color: "bg-indigo-500" },
  { id: 38, name: "NumPy", level: "Iniciante", category: "Data/AI", color: "bg-blue-400" },
  { id: 39, name: "TensorFlow", level: "Iniciante", category: "Data/AI", color: "bg-orange-400" },
  { id: 40, name: "PyTorch", level: "Iniciante", category: "Data/AI", color: "bg-red-400" },

  { id: 41, name: "C", level: "Iniciante", category: "Languages", color: "bg-blue-300" },
  { id: 42, name: "C++", level: "Iniciante", category: "Languages", color: "bg-blue-500" },
  { id: 43, name: "Go", level: "Iniciante", category: "Languages", color: "bg-cyan-400" },
  { id: 44, name: "Rust", level: "Iniciante", category: "Languages", color: "bg-orange-700" },
  { id: 45, name: "Ruby", level: "Iniciante", category: "Languages", color: "bg-red-700" },
  { id: 46, name: "Lua", level: "Iniciante", category: "Languages", color: "bg-blue-800" },
  { id: 47, name: "R", level: "Iniciante", category: "Languages", color: "bg-sky-700" },
];
export const subjects: Subject[] = [
  { id: 1, name: "Programação", progress: 72, hours: 18 },
  { id: 2, name: "Redes de Computadores", progress: 45, hours: 9 },
  { id: 3, name: "Banco de Dados", progress: 58, hours: 12 },
  { id: 4, name: "Sistemas Operacionais", progress: 35, hours: 6 },
];

export const weeklyStudy: WeeklyStudy[] = [
  { day: "Seg", hours: 2 },
  { day: "Ter", hours: 1.5 },
  { day: "Qua", hours: 3 },
  { day: "Qui", hours: 2.5 },
  { day: "Sex", hours: 1 },
  { day: "Sáb", hours: 4 },
  { day: "Dom", hours: 2 },
];