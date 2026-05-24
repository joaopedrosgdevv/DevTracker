import { BarChart3, BookOpen, Code2, Flame, LayoutDashboard } from "lucide-react";

const menuItems = [
  { label: "Dashboard", href: "#dashboard", icon: LayoutDashboard },
  { label: "Tecnologias", href: "#tecnologias", icon: Code2 },
  { label: "Estudos", href: "#estudos", icon: BookOpen },
  { label: "Progresso", href: "#progresso", icon: BarChart3 },
];

export function Sidebar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#dashboard" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/30">
            <Flame size={22} />
          </div>

          <div>
            <h1 className="text-lg font-bold text-white">DevTracker</h1>
            <p className="text-xs text-zinc-400">Study dashboard</p>
          </div>
        </a>

        <nav className="hidden items-center gap-2 md:flex">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-2 rounded-2xl px-4 py-2 text-sm text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <Icon size={16} />
                {item.label}
              </a>
            );
          })}
        </nav>

        <a
          href="#tecnologias"
          className="rounded-2xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Começar
        </a>
      </div>
    </header>
  );
}