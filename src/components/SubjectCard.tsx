import { Trash2 } from "lucide-react";

import { Subject } from "@/types";
import { Progress } from "@/components/ui/progress";

interface SubjectCardProps {
  subject: Subject;
  onProgressChange: (value: number) => void;
  onRemove: () => void;
}

export function SubjectCard({
  subject,
  onProgressChange,
  onRemove,
}: SubjectCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-zinc-900 p-5 transition hover:border-blue-500/40">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-white">{subject.name}</h3>
          <p className="text-sm text-zinc-500">{subject.hours}h estudadas</p>
        </div>

        <button
          onClick={onRemove}
          className="rounded-xl p-2 text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400"
          title="Remover matéria"
        >
          <Trash2 size={16} />
        </button>
      </div>

      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs text-zinc-500">Progresso</span>
        <span className="text-sm font-medium text-blue-400">
          {subject.progress}%
        </span>
      </div>

      <Progress value={subject.progress} />

      <input
        type="range"
        min="0"
        max="100"
        value={subject.progress}
        onChange={(event) => onProgressChange(Number(event.target.value))}
        className="mt-5 w-full cursor-pointer"
      />
    </div>
  );
}