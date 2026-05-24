export type TechLevel = "Iniciante" | "Estudando" | "Intermediário" | "Avançado";

export type TechCategory =
  | "Front-end"
  | "Back-end"
  | "Database"
  | "Mobile"
  | "Tools"
  | "Data/AI"
  | "Languages";

export interface Technology {
  id: number;
  name: string;
  level: TechLevel;
  category: TechCategory;
  color: string;
}

export interface Subject {
  id: number;
  name: string;
  progress: number;
  hours: number;
}

export interface WeeklyStudy {
  day: string;
  hours: number;
}