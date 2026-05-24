"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Code2,
  Flame,
  Plus,
  Target,
  TrendingUp,
} from "lucide-react";

import { Sidebar } from "@/components/Sidebar";
import { StatCard } from "@/components/StatCard";
import { SubjectCard } from "@/components/SubjectCard";
import { TechCard } from "@/components/TechCard";
import { WeeklyChart } from "@/components/WeeklyChart";

import {
  subjects as initialSubjects,
  technologies as initialTechnologies,
  weeklyStudy as initialWeeklyStudy,
} from "@/data/initialData";

import {
  Subject,
  Technology,
  TechCategory,
  TechLevel,
  WeeklyStudy,
} from "@/types";

const levels: TechLevel[] = [
  "Iniciante",
  "Estudando",
  "Intermediário",
  "Avançado",
];

const categories: TechCategory[] = [
  "Front-end",
  "Back-end",
  "Database",
  "Mobile",
  "Tools",
  "Data/AI",
  "Languages",
];

export default function Home() {
  const [technologies, setTechnologies] =
    useState<Technology[]>(initialTechnologies);
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [weeklyStudy, setWeeklyStudy] =
    useState<WeeklyStudy[]>(initialWeeklyStudy);

  const [subjectName, setSubjectName] = useState("");
  const [subjectProgress, setSubjectProgress] = useState("");
  const [subjectHours, setSubjectHours] = useState("");

  const [techName, setTechName] = useState("");
  const [techLevel, setTechLevel] = useState<TechLevel>("Iniciante");
  const [techCategory, setTechCategory] = useState<TechCategory>("Front-end");

  const [techSearch, setTechSearch] = useState("");
  const [selectedLevel, setSelectedLevel] =
    useState<"Todos" | TechLevel>("Todos");
  const [selectedCategory, setSelectedCategory] =
    useState<"Todas" | TechCategory>("Todas");

  useEffect(() => {
    const savedTechs = localStorage.getItem("devtracker-techs");
    const savedSubjects = localStorage.getItem("devtracker-subjects");
    const savedWeekly = localStorage.getItem("devtracker-weekly");

    if (savedTechs) setTechnologies(JSON.parse(savedTechs));
    if (savedSubjects) setSubjects(JSON.parse(savedSubjects));
    if (savedWeekly) setWeeklyStudy(JSON.parse(savedWeekly));
  }, []);

  useEffect(() => {
    localStorage.setItem("devtracker-techs", JSON.stringify(technologies));
    localStorage.setItem("devtracker-subjects", JSON.stringify(subjects));
    localStorage.setItem("devtracker-weekly", JSON.stringify(weeklyStudy));
  }, [technologies, subjects, weeklyStudy]);

  const totalHours = useMemo(() => {
    return weeklyStudy.reduce((acc, item) => acc + item.hours, 0);
  }, [weeklyStudy]);

  const averageProgress = useMemo(() => {
    if (subjects.length === 0) return 0;

    return Math.round(
      subjects.reduce((acc, item) => acc + item.progress, 0) / subjects.length
    );
  }, [subjects]);

  const studyingTechs = useMemo(() => {
    return technologies.filter((tech) => tech.level === "Estudando").length;
  }, [technologies]);

  const bestStudyDay = useMemo(() => {
    return weeklyStudy.reduce((best, current) =>
      current.hours > best.hours ? current : best
    );
  }, [weeklyStudy]);

  const filteredTechnologies = useMemo(() => {
    return technologies.filter((tech) => {
      const matchesSearch = tech.name
        .toLowerCase()
        .includes(techSearch.toLowerCase());

      const matchesLevel =
        selectedLevel === "Todos" || tech.level === selectedLevel;

      const matchesCategory =
        selectedCategory === "Todas" || tech.category === selectedCategory;

      return matchesSearch && matchesLevel && matchesCategory;
    });
  }, [technologies, techSearch, selectedLevel, selectedCategory]);

  function changeTechLevel(id: number) {
    setTechnologies((currentTechs) =>
      currentTechs.map((tech) => {
        if (tech.id !== id) return tech;

        const currentIndex = levels.indexOf(tech.level);
        const nextLevel = levels[(currentIndex + 1) % levels.length];

        return {
          ...tech,
          level: nextLevel,
        };
      })
    );
  }

  function addTechnology() {
    if (!techName.trim()) return;

    const newTechnology: Technology = {
      id: Date.now(),
      name: techName,
      level: techLevel,
      category: techCategory,
      color: "bg-blue-500",
    };

    setTechnologies((currentTechs) => [...currentTechs, newTechnology]);

    setTechName("");
    setTechLevel("Iniciante");
    setTechCategory("Front-end");
  }

  function updateSubjectProgress(id: number, value: number) {
    setSubjects((currentSubjects) =>
      currentSubjects.map((subject) =>
        subject.id === id
          ? { ...subject, progress: Math.min(100, Math.max(0, value)) }
          : subject
      )
    );
  }

  function removeSubject(id: number) {
    setSubjects((currentSubjects) =>
      currentSubjects.filter((subject) => subject.id !== id)
    );
  }

  function updateWeeklyHours(day: string, value: number) {
    setWeeklyStudy((currentWeek) =>
      currentWeek.map((item) =>
        item.day === day ? { ...item, hours: Math.max(0, value) } : item
      )
    );
  }

  function addSubject() {
    if (!subjectName.trim()) return;

    const newSubject: Subject = {
      id: Date.now(),
      name: subjectName,
      progress: Math.min(100, Math.max(0, Number(subjectProgress) || 0)),
      hours: Number(subjectHours) || 0,
    };

    setSubjects((currentSubjects) => [...currentSubjects, newSubject]);

    setSubjectName("");
    setSubjectProgress("");
    setSubjectHours("");
  }

  function resetData() {
    setTechnologies(initialTechnologies);
    setSubjects(initialSubjects);
    setWeeklyStudy(initialWeeklyStudy);
    setTechSearch("");
    setSelectedLevel("Todos");
    setSelectedCategory("Todas");
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <Sidebar />

      <section className="mx-auto max-w-7xl p-5 lg:p-10">
        <header
          id="dashboard"
          className="mb-10 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-950 to-blue-950/40 p-8"
        >
          <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
            <div>
              <p className="mb-2 text-sm font-medium text-blue-400">
                Painel de estudos
              </p>

              <h1 className="max-w-4xl text-4xl font-bold tracking-tight lg:text-5xl">
                Acompanhe sua evolução como dev
              </h1>

              <p className="mt-4 max-w-2xl text-zinc-400">
                Monitore horas estudadas, tecnologias em aprendizado,
                matérias da faculdade e progresso semanal em um dashboard
                moderno e interativo.
              </p>
            </div>

            <button
              onClick={resetData}
              className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Resetar dados
            </button>
          </div>
        </header>

        <section className="mb-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Horas na semana"
            value={`${totalHours}h`}
            description="Total registrado nos últimos 7 dias"
            icon={<BookOpen size={20} />}
          />

          <StatCard
            title="Streak atual"
            value="8 dias"
            description="Sequência de estudos ativa"
            icon={<Flame size={20} />}
          />

          <StatCard
            title="Tecnologias estudando"
            value={`${studyingTechs}`}
            description="Tecnologias marcadas como estudando"
            icon={<Code2 size={20} />}
          />

          <StatCard
            title="Progresso médio"
            value={`${averageProgress}%`}
            description="Média das matérias cadastradas"
            icon={<Target size={20} />}
          />
        </section>

        <section
          id="progresso"
          className="mb-8 grid gap-6 xl:grid-cols-[1.4fr_1fr]"
        >
          <WeeklyChart data={weeklyStudy} />

          <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
            <h2 className="text-xl font-bold">Editar semana</h2>

            <p className="mt-2 text-sm text-zinc-500">
              Ajuste as horas estudadas em cada dia.
            </p>

            <div className="mt-6 space-y-3">
              {weeklyStudy.map((item) => (
                <div
                  key={item.day}
                  className="flex items-center justify-between gap-4"
                >
                  <span className="w-10 text-sm text-zinc-400">
                    {item.day}
                  </span>

                  <input
                    type="number"
                    value={item.hours}
                    onChange={(event) =>
                      updateWeeklyHours(item.day, Number(event.target.value))
                    }
                    className="w-full rounded-2xl border border-white/10 bg-zinc-950 px-4 py-2 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-blue-600/10 p-4">
              <p className="text-sm text-blue-400">Melhor dia</p>
              <h3 className="mt-1 font-semibold text-white">
                {bestStudyDay.day} com {bestStudyDay.hours}h
              </h3>
              <p className="mt-2 text-sm text-zinc-400">
                Use esse padrão como referência para organizar sua semana de
                estudos.
              </p>
            </div>
          </div>
        </section>

        <section id="tecnologias" className="mb-8">
          <div className="mb-4 flex flex-col justify-between gap-4 xl:flex-row xl:items-end">
            <div>
              <h2 className="text-2xl font-bold">Tecnologias</h2>

              <p className="text-sm text-zinc-500">
                Clique em uma tecnologia para mudar o nível.
              </p>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              <input
                placeholder="Pesquisar tecnologia..."
                value={techSearch}
                onChange={(event) => setTechSearch(event.target.value)}
                className="rounded-2xl border border-white/10 bg-zinc-900 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />

              <select
                value={selectedLevel}
                onChange={(event) =>
                  setSelectedLevel(event.target.value as "Todos" | TechLevel)
                }
                className="rounded-2xl border border-white/10 bg-zinc-900 px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option>Todos</option>

                {levels.map((level) => (
                  <option key={level}>{level}</option>
                ))}
              </select>

              <select
                value={selectedCategory}
                onChange={(event) =>
                  setSelectedCategory(
                    event.target.value as "Todas" | TechCategory
                  )
                }
                className="rounded-2xl border border-white/10 bg-zinc-900 px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option>Todas</option>

                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-4 flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory === category ? "Todas" : category
                  )
                }
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${selectedCategory === category
                  ? "bg-blue-600 text-white"
                  : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white"
                  }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mb-4 text-sm text-zinc-500">
            Exibindo {filteredTechnologies.length} de {technologies.length}{" "}
            tecnologias.
          </div>

          <div className="mb-6 grid gap-4 rounded-3xl border border-white/10 bg-zinc-900 p-5 md:grid-cols-4">
            <input
              placeholder="Nova tecnologia"
              value={techName}
              onChange={(event) => setTechName(event.target.value)}
              className="rounded-2xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />

            <select
              value={techLevel}
              onChange={(event) =>
                setTechLevel(event.target.value as TechLevel)
              }
              className="rounded-2xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              {levels.map((level) => (
                <option key={level}>{level}</option>
              ))}
            </select>

            <select
              value={techCategory}
              onChange={(event) =>
                setTechCategory(event.target.value as TechCategory)
              }
              className="rounded-2xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
            >
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>

            <button
              onClick={addTechnology}
              className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={16} />
              Adicionar
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {filteredTechnologies.map((tech) => (
              <TechCard
                key={tech.id}
                tech={tech}
                onClick={() => changeTechLevel(tech.id)}
              />
            ))}
          </div>
        </section>

        <section id="estudos" className="mb-8">
          <div className="mb-4">
            <h2 className="text-2xl font-bold">Adicionar matéria</h2>

            <p className="text-sm text-zinc-500">
              Cadastre novas áreas de estudo.
            </p>
          </div>

          <div className="grid gap-4 rounded-3xl border border-white/10 bg-zinc-900 p-5 md:grid-cols-4">
            <input
              placeholder="Nome da matéria"
              value={subjectName}
              onChange={(event) => setSubjectName(event.target.value)}
              className="rounded-2xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />

            <input
              type="number"
              placeholder="Progresso %"
              value={subjectProgress}
              onChange={(event) => setSubjectProgress(event.target.value)}
              className="rounded-2xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />

            <input
              type="number"
              placeholder="Horas estudadas"
              value={subjectHours}
              onChange={(event) => setSubjectHours(event.target.value)}
              className="rounded-2xl border border-white/10 bg-zinc-950 px-4 py-3 text-sm outline-none focus:border-blue-500"
            />

            <button
              onClick={addSubject}
              className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={16} />
              Adicionar
            </button>
          </div>
        </section>

        <section className="mb-10">
          <div className="mb-4">
            <h2 className="text-2xl font-bold">Matérias de estudo</h2>

            <p className="text-sm text-zinc-500">
              Altere o progresso de cada matéria.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                onProgressChange={(value) =>
                  updateSubjectProgress(subject.id, value)
                }
                onRemove={() => removeSubject(subject.id)}
              />
            ))}
          </div>
        </section>

        <footer className="rounded-3xl border border-white/10 bg-zinc-900 p-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="font-semibold text-white">DevTracker</h2>
              <p className="text-sm text-zinc-500">
                Dashboard pessoal para acompanhar evolução em programação,
                matérias e tecnologias.
              </p>
            </div>
          </div>
        </footer>
      </section>
    </main>
  );
}