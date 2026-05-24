import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string;
  description: string;
  icon: ReactNode;
}

export function StatCard({ title, value, description, icon }: StatCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-zinc-900 p-6 shadow-xl">
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-zinc-400">{title}</p>
        <div className="rounded-2xl bg-white/10 p-3 text-blue-400">{icon}</div>
      </div>

      <h2 className="text-3xl font-bold text-white">{value}</h2>
      <p className="mt-2 text-sm text-zinc-500">{description}</p>
    </div>
  );
}