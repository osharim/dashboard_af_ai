"use client"

import { Card } from "@/components/ui/card"
import { X, TrendingUp, TrendingDown, Maximize2 } from "lucide-react"
import { RadarChart } from "@/components/radar-chart"
import { BarChartComponent } from "@/components/bar-chart"
import { LineChartComponent } from "@/components/line-chart"
import { PieChartComponent } from "@/components/pie-chart"
import { TableComponent } from "@/components/table-component"
import { useState } from "react"

type MetricCardProps = {
  id: string
  title: string
  value?: string
  trend?: number
  chart?: "radar" | "bar" | "line" | "pie" | "table"
  data?: any
  onRemove?: (id: string) => void
}

export function MetricCard({ id, title, value, trend, chart, data, onRemove }: MetricCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <Card
      className={`p-6 shadow-sm border-border bg-card group relative animate-in fade-in slide-in-from-bottom-4 duration-500 transition-all ${
        isExpanded ? "col-span-2" : ""
      }`}
    >
      <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-all z-10">
        {chart && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-7 h-7 rounded-full bg-muted/80 hover:bg-muted flex items-center justify-center"
            title={isExpanded ? "Vista normal" : "Vista expandida"}
          >
            <Maximize2
              className={`w-3.5 h-3.5 text-muted-foreground transition-transform ${isExpanded ? "rotate-45" : ""}`}
            />
          </button>
        )}
        {onRemove && (
          <button
            onClick={() => onRemove(id)}
            className="w-7 h-7 rounded-full bg-muted/80 hover:bg-red-100 hover:border-red-200 flex items-center justify-center"
            title="Eliminar métrica"
          >
            <X className="w-3.5 h-3.5 text-muted-foreground hover:text-red-600" />
          </button>
        )}
      </div>

      <div className="mb-4">
        <h3 className="text-sm font-medium text-muted-foreground mb-2">{title}</h3>
        {value && (
          <div className="flex items-end gap-3">
            <p className="text-3xl font-semibold text-foreground">{value}</p>
            {trend !== undefined && (
              <div
                className={`flex items-center gap-1 text-sm font-medium mb-1 ${
                  trend >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {trend >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span>{Math.abs(trend)}%</span>
              </div>
            )}
          </div>
        )}
      </div>

      {chart && data && (
        <div className="mt-4">
          {chart === "radar" && <RadarChart data={data} compact={!isExpanded} />}
          {chart === "bar" && <BarChartComponent data={data} compact={!isExpanded} />}
          {chart === "line" && <LineChartComponent data={data} compact={!isExpanded} />}
          {chart === "pie" && <PieChartComponent data={data} compact={!isExpanded} />}
          {chart === "table" && <TableComponent data={data} compact={!isExpanded} />}
        </div>
      )}
    </Card>
  )
}
