"use client"

import {
  Radar,
  RadarChart as RechartsRadar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts"

interface RadarChartProps {
  data: {
    cybersecurity: number
    humanResource: number
    logistic: number
    maintenance: number
    management: number
    operations: number
    quality: number
    tooling: number
  }
  compact?: boolean
}

export function RadarChart({ data, compact = false }: RadarChartProps) {
  const chartData = [
    { subject: "Ciberseguridad", value: data.cybersecurity, fullMark: 100 },
    { subject: "RRHH", value: data.humanResource, fullMark: 100 },
    { subject: "Logística", value: data.logistic, fullMark: 100 },
    { subject: "Mantenimiento", value: data.maintenance, fullMark: 100 },
    { subject: "Gestión", value: data.management, fullMark: 100 },
    { subject: "Operaciones", value: data.operations, fullMark: 100 },
    { subject: "Calidad", value: data.quality, fullMark: 100 },
    { subject: "Tooling", value: data.tooling, fullMark: 100 },
  ]

  if (compact) {
    return (
      <div className="w-full h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsRadar data={chartData}>
            <PolarGrid stroke="rgb(203 213 225)" strokeWidth={1} strokeDasharray="0" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{
                fill: "rgb(71 85 105)",
                fontSize: 10,
                fontWeight: 500,
              }}
            />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Cumplimiento"
              dataKey="value"
              stroke="rgb(59 130 246)"
              strokeWidth={2.5}
              fill="rgb(59 130 246)"
              fillOpacity={0.3}
              animationDuration={800}
              animationEasing="ease-out"
            />
          </RechartsRadar>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div className="w-full space-y-8">
      <div className="w-full h-[450px]">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsRadar data={chartData}>
            <PolarGrid stroke="rgb(203 213 225)" strokeWidth={1.5} strokeDasharray="0" />
            <PolarAngleAxis
              dataKey="subject"
              tick={{
                fill: "rgb(71 85 105)",
                fontSize: 13,
                fontWeight: 500,
              }}
            />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Cumplimiento"
              dataKey="value"
              stroke="rgb(59 130 246)"
              strokeWidth={3}
              fill="rgb(59 130 246)"
              fillOpacity={0.3}
              animationDuration={1200}
              animationEasing="ease-out"
            />
          </RechartsRadar>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-x-10 gap-y-4 text-sm max-w-2xl mx-auto">
        {chartData.map((item) => (
          <div
            key={item.subject}
            className="flex items-center justify-between gap-4 px-4 py-2.5 rounded-xl hover:bg-blue-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-blue-500 shadow-sm" />
              <span className="text-slate-600 font-medium">{item.subject}</span>
            </div>
            <span className="font-bold text-slate-900 tabular-nums">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
