"use client"

import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from "recharts"

type PieChartData = {
  name: string
  value: number
  fill: string
}

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  const RADIAN = Math.PI / 180
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)

  if (percent < 0.05) return null

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      className="font-bold text-sm drop-shadow-md"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

const renderCompactLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
  if (percent < 0.08) return null

  const RADIAN = Math.PI / 180
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      className="font-bold text-xs drop-shadow"
    >
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

export function PieChartComponent({ data, compact = false }: { data: PieChartData[]; compact?: boolean }) {
  if (compact) {
    return (
      <div className="w-full h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCompactLabel}
              outerRadius={75}
              innerRadius={45}
              fill="#8884d8"
              dataKey="value"
              animationBegin={0}
              animationDuration={900}
              animationEasing="ease-out"
              paddingAngle={3}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} stroke="white" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid rgb(226 232 240)",
                borderRadius: "12px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                padding: "10px 14px",
              }}
              itemStyle={{ color: "rgb(71 85 105)", fontSize: "12px", fontWeight: 500 }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div className="w-full space-y-8">
      <div className="w-full h-[450px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="45%"
              labelLine={false}
              label={renderCustomLabel}
              outerRadius={145}
              innerRadius={80}
              fill="#8884d8"
              dataKey="value"
              animationBegin={0}
              animationDuration={1200}
              animationEasing="ease-out"
              paddingAngle={4}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} stroke="white" strokeWidth={4} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid rgb(226 232 240)",
                borderRadius: "14px",
                boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -2px rgb(0 0 0 / 0.05)",
                padding: "14px 18px",
              }}
              itemStyle={{ color: "rgb(71 85 105)", fontSize: "14px", fontWeight: 500 }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center gap-x-10 gap-y-4 flex-wrap max-w-2xl mx-auto">
        {data.map((entry, index) => (
          <div key={`legend-${index}`} className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-md shadow-sm" style={{ backgroundColor: entry.fill }} />
            <span className="text-sm text-slate-600 font-medium">{entry.name}</span>
            <span className="text-sm text-slate-900 font-bold tabular-nums">{entry.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
