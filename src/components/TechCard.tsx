import { Technology } from "@/types";
import { Badge } from "@/components/ui/badge";

interface TechCardProps {
  tech: Technology;
  onClick: () => void;
}

export function TechCard({ tech, onClick }: TechCardProps) {
  return (
    <button
      onClick={onClick}
      className="group rounded-3xl border border-white/10 bg-zinc-900 p-5 text-left transition hover:-translate-y-1 hover:border-blue-500/50 hover:bg-zinc-800"
    >
      <div className="mb-4 flex items-center justify-between">
        <div className={`h-3 w-3 rounded-full ${tech.color}`} />

        <Badge variant="secondary" className="bg-white/10 text-zinc-300">
          {tech.level}
        </Badge>
      </div>

      <h3 className="text-lg font-semibold text-white group-hover:text-blue-400">
        {tech.name}
      </h3>

      <p className="mt-1 text-xs text-zinc-500">{tech.category}</p>

      <p className="mt-3 text-sm text-zinc-500">
        Clique para mudar o nível.
      </p>
    </button>
  );
}