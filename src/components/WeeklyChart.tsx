"use client";

import { WeeklyStudy } from "@/types";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface WeeklyChartProps {
  data: WeeklyStudy[];
}

export function WeeklyChart({ data }: WeeklyChartProps) {
  return (
    <div className="h-[320px] rounded-3xl border border-white/10 bg-zinc-900 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-white">Estudo semanal</h2>
        <p className="text-sm text-zinc-500">
          Horas estudadas durante a semana
        </p>
      </div>

      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="studyGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis dataKey="day" stroke="#71717a" />
          <YAxis stroke="#71717a" />
          <Tooltip
            contentStyle={{
              backgroundColor: "#09090b",
              border: "1px solid #27272a",
              borderRadius: "16px",
              color: "#fff",
            }}
          />
          <Area
            type="monotone"
            dataKey="hours"
            stroke="#2563eb"
            fill="url(#studyGradient)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}