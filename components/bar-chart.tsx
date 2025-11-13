"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"

interface BarChartProps {
  data: Array<{ name: string; score: number }>
  compact?: boolean
}

const COLORS = ["rgb(59 130 246)", "rgb(96 165 250)", "rgb(147 197 253)", "rgb(191 219 254)", "rgb(219 234 254)"]

export function BarChartComponent({ data, compact = false }: BarChartProps) {
  if (compact) {
    return (
      <div className="w-full h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="0" stroke="rgb(226 232 240)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: "rgb(71 85 105)", fontSize: 10, fontWeight: 500 }}
              stroke="rgb(203 213 225)"
              tickLine={false}
              axisLine={{ strokeWidth: 1.5 }}
              angle={-45}
              textAnchor="end"
              height={50}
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
              cursor={{ fill: "rgb(240 249 255)" }}
            />
            <Bar
              dataKey="score"
              radius={[8, 8, 0, 0]}
              maxBarSize={40}
              animationDuration={800}
              animationEasing="ease-out"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div className="w-full space-y-12">
      <div className="w-full h-[450px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 10, bottom: 70 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgb(226 232 240)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: "rgb(71 85 105)", fontSize: 13, fontWeight: 500 }}
              stroke="rgb(203 213 225)"
              tickLine={false}
              axisLine={{ strokeWidth: 2 }}
              angle={-45}
              textAnchor="end"
              height={90}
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
              cursor={{ fill: "rgb(240 249 255)" }}
            />
            <Bar
              dataKey="score"
              radius={[12, 12, 0, 0]}
              maxBarSize={65}
              animationDuration={1200}
              animationEasing="ease-out"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-center gap-x-12 gap-y-5 text-sm flex-wrap px-4">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center gap-3 min-w-fit">
            <div
              className="w-4 h-4 rounded-md shadow-sm flex-shrink-0"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-slate-600 font-medium whitespace-nowrap">{item.name}</span>
            <span className="text-slate-900 font-bold tabular-nums">{item.score}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
