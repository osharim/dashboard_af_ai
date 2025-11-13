"use client"

import { Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"

interface LineChartProps {
  data: Array<{ month: string; score: number }>
  compact?: boolean
}

export function LineChartComponent({ data, compact = false }: LineChartProps) {
  if (compact) {
    return (
      <div className="w-full h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
            <CartesianGrid strokeDasharray="0" stroke="rgb(226 232 240)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "rgb(71 85 105)", fontSize: 10, fontWeight: 500 }}
              stroke="rgb(203 213 225)"
              tickLine={false}
              axisLine={{ strokeWidth: 1.5 }}
            />
            <YAxis
              tick={{ fill: "rgb(71 85 105)", fontSize: 10, fontWeight: 500 }}
              stroke="rgb(203 213 225)"
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              ticks={[0, 50, 100]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid rgb(226 232 240)",
                borderRadius: "12px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                padding: "10px 14px",
              }}
              labelStyle={{ fontWeight: 600, color: "rgb(15 23 42)", fontSize: "12px", marginBottom: "4px" }}
              itemStyle={{ color: "rgb(71 85 105)", fontSize: "12px" }}
              cursor={{ stroke: "rgb(59 130 246)", strokeWidth: 2 }}
            />
            <defs>
              <linearGradient id="colorScoreCompact" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="rgb(59 130 246)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="rgb(59 130 246)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="score"
              stroke="rgb(59 130 246)"
              strokeWidth={2.5}
              fill="url(#colorScoreCompact)"
              animationDuration={800}
              animationEasing="ease-out"
            />
            <Line
              type="monotone"
              dataKey="score"
              stroke="rgb(59 130 246)"
              strokeWidth={0}
              dot={{ fill: "rgb(59 130 246)", r: 4, strokeWidth: 2, stroke: "white" }}
              activeDot={{ r: 6, strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div className="w-full space-y-8">
      <div className="w-full h-[450px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 20, right: 30, left: 10, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgb(226 232 240)" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "rgb(71 85 105)", fontSize: 13, fontWeight: 500 }}
              stroke="rgb(203 213 225)"
              tickLine={false}
              axisLine={{ strokeWidth: 2 }}
            />
            <YAxis
              tick={{ fill: "rgb(71 85 105)", fontSize: 13, fontWeight: 500 }}
              stroke="rgb(203 213 225)"
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              ticks={[0, 25, 50, 75, 100]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid rgb(226 232 240)",
                borderRadius: "14px",
                boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -2px rgb(0 0 0 / 0.05)",
                padding: "14px 18px",
              }}
              labelStyle={{ fontWeight: 600, color: "rgb(15 23 42)", marginBottom: "6px", fontSize: "14px" }}
              itemStyle={{ color: "rgb(71 85 105)", fontSize: "14px" }}
              cursor={{ stroke: "rgb(59 130 246)", strokeWidth: 2 }}
            />
            <defs>
              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="rgb(59 130 246)" stopOpacity={0.4} />
                <stop offset="95%" stopColor="rgb(59 130 246)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="score"
              stroke="rgb(59 130 246)"
              strokeWidth={3}
              fill="url(#colorScore)"
              animationDuration={1200}
              animationEasing="ease-out"
            />
            <Line
              type="monotone"
              dataKey="score"
              stroke="rgb(59 130 246)"
              strokeWidth={0}
              dot={{ fill: "rgb(59 130 246)", r: 6, strokeWidth: 3, stroke: "white" }}
              activeDot={{ r: 8, strokeWidth: 3 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="text-center">
        <div className="inline-flex items-center gap-2.5 px-5 py-3 bg-blue-50 rounded-xl shadow-sm">
          <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          <p className="text-sm text-slate-700">
            Tendencia: <span className="font-bold text-blue-700">+{data[data.length - 1].score - data[0].score}%</span>{" "}
            en el período
          </p>
        </div>
      </div>
    </div>
  )
}
