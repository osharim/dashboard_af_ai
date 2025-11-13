"use client"

import { useState, useRef, useEffect } from "react"
import {
  Home,
  Clock,
  Package,
  FolderOpen,
  Share2,
  Database,
  ChevronDown,
  ArrowUp,
  LayoutDashboard,
  Truck,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { RadarChart } from "@/components/radar-chart"
import { BarChartComponent } from "@/components/bar-chart"
import { LineChartComponent } from "@/components/line-chart"
import { PieChartComponent } from "@/components/pie-chart"
import { AIOrb } from "@/components/ai-orb"
import { MetricCard } from "@/components/metric-card"
import { cn } from "@/lib/utils"
import { TableComponent } from "@/components/table-component"

type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  chart?: "radar" | "bar" | "line" | "pie" | "table"
  data?: any
  timestamp: Date
  isStreaming?: boolean
}

type Metric = {
  id: string
  title: string
  value?: string
  trend?: number
  chart?: "radar" | "bar" | "line" | "pie" | "table"
  data?: any
}

const sidebarIcons = [
  { icon: Home, label: "Inicio" },
  { icon: Truck, label: "Rutas" },
  { icon: Package, label: "Productos" },
  { icon: Clock, label: "Historial" },
  { icon: FolderOpen, label: "Reportes" },
  { icon: Share2, label: "Compartir" },
  { icon: Database, label: "Datos" },
]

const metricSuggestions = [
  "Ventas por ruta del último mes",
  "Rendimiento por conductor",
  "Mermas y devoluciones por zona",
  "Clientes visitados vs no visitados",
  "Análisis de productos entregados",
  "Registro detallado de actividad de rutas",
]

function StreamingText({ text, onComplete }: { text: string; onComplete?: () => void }) {
  const [displayedText, setDisplayedText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(
        () => {
          setDisplayedText((prev) => prev + text[currentIndex])
          setCurrentIndex((prev) => prev + 1)
        },
        20 + Math.random() * 15,
      )
      return () => clearTimeout(timeout)
    } else if (onComplete && currentIndex === text.length && displayedText.length > 0) {
      onComplete()
    }
  }, [currentIndex, text, onComplete, displayedText.length])

  return <p className="text-[15px] leading-relaxed">{displayedText}</p>
}

// Updated component name and default localStorage key
export default function RouteManagementChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [metrics, setMetrics] = useState<Metric[]>([])
  const [showMetricInput, setShowMetricInput] = useState(false)
  const [metricQuery, setMetricQuery] = useState("")
  const [showDashboard, setShowDashboard] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isResizing, setIsResizing] = useState(false)
  const [dashboardWidth, setDashboardWidth] = useState(70)

  useEffect(() => {
    // Updated localStorage key
    const savedMetrics = localStorage.getItem("route-metrics")
    if (savedMetrics) {
      try {
        const parsed = JSON.parse(savedMetrics)
        // Only set if it's a valid non-empty array
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMetrics(parsed)
        }
      } catch (e) {
        // Clear corrupted localStorage
        localStorage.removeItem("route-metrics")
      }
    }
  }, [])

  useEffect(() => {
    if (metrics.length > 0) {
      // Updated localStorage key
      localStorage.setItem("route-metrics", JSON.stringify(metrics))
    } else {
      // Clear localStorage if no metrics
      localStorage.removeItem("route-metrics")
    }
  }, [metrics])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px"
    }
  }, [input])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    setTimeout(
      () => {
        const response = generateResponse(input)
        setMessages((prev) => [...prev, { ...response, isStreaming: true }])
        setIsTyping(false)
      },
      800 + Math.random() * 400,
    )
  }

  const handleStreamComplete = (messageId: string) => {
    setMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, isStreaming: false } : msg)))
  }

  const generateResponse = (query: string): Message => {
    const lowerQuery = query.toLowerCase()

    if (lowerQuery.includes("general") || lowerQuery.includes("resumen") || lowerQuery.includes("overview")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content:
          "Aquí está el análisis general de ventas por zona en Durango. El gráfico de radar muestra el rendimiento promedio de cada zona:",
        chart: "radar",
        data: {
          ANTROS: 85,
          "Durango Centro": 92,
          "FORANEA DURANGO": 78,
          "FORANEA ZACATECAS": 72,
        },
        timestamp: new Date(),
      }
    }

    if (lowerQuery.includes("ruta") || lowerQuery.includes("conductor") || lowerQuery.includes("chofer")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: "Comparación de ventas por ruta en el último período:",
        chart: "bar",
        data: [
          { name: "ANTROS", score: 7746 },
          { name: "LDH", score: 10540 },
          { name: "FDH", score: 8907 },
          { name: "MTY011119", score: 15200 },
          { name: "ANDARES", score: 9500 },
        ],
        timestamp: new Date(),
      }
    }

    if (lowerQuery.includes("producto") || lowerQuery.includes("bolsa") || lowerQuery.includes("hielo")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: "Distribución de productos entregados:",
        chart: "pie",
        data: [
          { name: "Bolsa 25kg", value: 45, fill: "hsl(var(--chart-1))" },
          { name: "Bolsa 5kg Oxxo", value: 30, fill: "hsl(var(--chart-2))" },
          { name: "Bolsa 5kg Yely", value: 20, fill: "hsl(var(--chart-3))" },
          { name: "Otros", value: 5, fill: "hsl(var(--chart-4))" },
        ],
        timestamp: new Date(),
      }
    }

    if (lowerQuery.includes("merma") || lowerQuery.includes("devolucion") || lowerQuery.includes("pérdida")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: "Evolución de mermas por distribución en los últimos 6 días:",
        chart: "line",
        data: [
          { month: "Día 1", score: 8 },
          { month: "Día 2", score: 12 },
          { month: "Día 3", score: 7 },
          { month: "Día 4", score: 10 },
          { month: "Día 5", score: 9 },
          { month: "Día 6", score: 6 },
        ],
        timestamp: new Date(),
      }
    }

    if (lowerQuery.includes("cliente") || lowerQuery.includes("visita") || lowerQuery.includes("cumplimiento")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: "Análisis de cumplimiento de visitas por categoría de cliente:",
        chart: "bar",
        data: [
          { name: "Autoservicio", score: 92 },
          { name: "Centro de consumo", score: 88 },
          { name: "Tradicional", score: 85 },
          { name: "Industrial", score: 78 },
        ],
        timestamp: new Date(),
      }
    }

    if (lowerQuery.includes("venta") && lowerQuery.includes("tendencia")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: "Tendencia de ventas en las últimas 6 semanas:",
        chart: "line",
        data: [
          { month: "Sem 1", score: 45000 },
          { month: "Sem 2", score: 52000 },
          { month: "Sem 3", score: 58000 },
          { month: "Sem 4", score: 61000 },
          { month: "Sem 5", score: 63000 },
          { month: "Sem 6", score: 68000 },
        ],
        timestamp: new Date(),
      }
    }

    if (lowerQuery.includes("zona") || lowerQuery.includes("región") || lowerQuery.includes("area")) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: "Distribución de ventas por zona geográfica:",
        chart: "pie",
        data: [
          { name: "Durango", value: 35, fill: "hsl(var(--chart-1))" },
          { name: "Monterrey", value: 28, fill: "hsl(var(--chart-2))" },
          { name: "Guadalajara", value: 25, fill: "hsl(var(--chart-3))" },
          { name: "Monclova", value: 12, fill: "hsl(var(--chart-4))" },
        ],
        timestamp: new Date(),
      }
    }

    if (
      lowerQuery.includes("registro") ||
      lowerQuery.includes("actividad") ||
      lowerQuery.includes("detalle") ||
      lowerQuery.includes("historial detallado")
    ) {
      return {
        id: Date.now().toString(),
        role: "assistant",
        content: "Registro detallado de actividad de rutas:",
        chart: "table",
        data: [
          {
            fecha: "12/11/2025",
            ruta: "ANTROS",
            conductor: "Angel Hernandez",
            vehiculo: "RAM LARGA 2014",
            cliente: "LEUK",
            producto: "Bolsa 25kg",
            cantidad: 8,
            monto: "$608",
            tipo: "Venta",
          },
          {
            fecha: "12/11/2025",
            ruta: "LDH",
            conductor: "Sergio Aguilera",
            vehiculo: "HINO 2022",
            cliente: "OXXO TERESA",
            producto: "Bolsa 5kg Oxxo",
            cantidad: 60,
            monto: "$1,298",
            tipo: "Venta",
          },
          {
            fecha: "12/11/2025",
            ruta: "FDH",
            conductor: "Delfino Lerma",
            vehiculo: "HINO 2024",
            cliente: "MI TIENDITA",
            producto: "Bolsa 5kg Yely",
            cantidad: 50,
            monto: "$1,200",
            tipo: "Venta",
          },
          {
            fecha: "12/11/2025",
            ruta: "ANTROS",
            conductor: "Angel Hernandez",
            vehiculo: "RAM LARGA 2014",
            cliente: "N/A",
            producto: "Bolsa 25kg",
            cantidad: 8,
            monto: "$0",
            tipo: "Merma",
          },
          {
            fecha: "12/11/2025",
            ruta: "FDH",
            conductor: "Oscar Bueno",
            vehiculo: "HINO 2023",
            cliente: "MODELORAMA",
            producto: "Bolsa 5kg Yely",
            cantidad: 16,
            monto: "$432",
            tipo: "Venta",
          },
          {
            fecha: "11/11/2025",
            ruta: "ANTROS",
            conductor: "Angel Hernandez",
            vehiculo: "RAM LARGA 2014",
            cliente: "PAPA CHULETA",
            producto: "Bolsa 25kg",
            cantidad: 17,
            monto: "$1,360",
            tipo: "Venta",
          },
          {
            fecha: "11/11/2025",
            ruta: "LDH",
            conductor: "Sergio Aguilera",
            vehiculo: "HINO 2022",
            cliente: "OXXO LOMA BONITA",
            producto: "Bolsa 5kg Oxxo",
            cantidad: 120,
            monto: "$2,597",
            tipo: "Venta",
          },
          {
            fecha: "11/11/2025",
            ruta: "FDH",
            conductor: "Oscar Bueno",
            vehiculo: "HINO 2023",
            cliente: "SUPER LERDO",
            producto: "Bolsa 5kg Yely",
            cantidad: 50,
            monto: "$1,300",
            tipo: "Venta",
          },
        ],
        timestamp: new Date(),
      }
    }

    return {
      id: Date.now().toString(),
      role: "assistant",
      content:
        "Entiendo tu consulta. Puedo ayudarte con análisis de ventas por ruta, rendimiento de conductores, mermas, cumplimiento de visitas y tendencias de productos. ¿Qué información específica necesitas?",
      timestamp: new Date(),
    }
  }

  const handleCreateMetric = () => {
    if (!metricQuery.trim()) return

    const metric = generateMetricFromQuery(metricQuery)
    setMetrics((prev) => [...prev, metric])
    setMetricQuery("")
    setShowMetricInput(false)
  }

  const generateMetricFromQuery = (query: string): Metric => {
    const lowerQuery = query.toLowerCase()
    const id = Date.now().toString()

    if (lowerQuery.includes("venta") && lowerQuery.includes("ruta")) {
      return {
        id,
        title: "Ventas por Ruta",
        value: "$68,450",
        trend: 8,
        chart: "bar",
        data: [
          { name: "ANTROS", score: 7746 },
          { name: "LDH", score: 10540 },
          { name: "FDH", score: 8907 },
          { name: "MTY011119", score: 15200 },
        ],
      }
    }

    if (lowerQuery.includes("conductor") || lowerQuery.includes("chofer") || lowerQuery.includes("rendimiento")) {
      return {
        id,
        title: "Rendimiento por Conductor",
        value: "89%",
        trend: 5,
        chart: "bar",
        data: [
          { name: "Sergio Aguilera", score: 92 },
          { name: "Delfino Lerma", score: 88 },
          { name: "Oscar Bueno", score: 85 },
          { name: "Angel Hernandez", score: 91 },
        ],
      }
    }

    if (lowerQuery.includes("merma") || lowerQuery.includes("devolucion") || lowerQuery.includes("pérdida")) {
      return {
        id,
        title: "Mermas por Distribución",
        value: "8 unid",
        trend: -12,
        chart: "line",
        data: [
          { month: "Día 1", score: 8 },
          { month: "Día 2", score: 12 },
          { month: "Día 3", score: 7 },
          { month: "Día 4", score: 10 },
          { month: "Día 5", score: 9 },
          { month: "Día 6", score: 6 },
        ],
      }
    }

    if (lowerQuery.includes("cliente") || lowerQuery.includes("visita") || lowerQuery.includes("cumplimiento")) {
      return {
        id,
        title: "Clientes Visitados",
        value: "127/145",
        trend: 3,
        chart: "pie",
        data: [
          { name: "Visitados", value: 127, fill: "hsl(142, 71%, 45%)" },
          { name: "No visitados", value: 18, fill: "hsl(0, 84%, 60%)" },
        ],
      }
    }

    if (lowerQuery.includes("producto") || lowerQuery.includes("entregado") || lowerQuery.includes("entrega")) {
      return {
        id,
        title: "Productos Entregados (4 Semanas)",
        value: "12,450 unid",
        trend: 6,
        chart: "line",
        data: [
          { month: "Sem 1", score: 2850 },
          { month: "Sem 2", score: 3100 },
          { month: "Sem 3", score: 3200 },
          { month: "Sem 4", score: 3300 },
        ],
      }
    }

    if (lowerQuery.includes("zona") || lowerQuery.includes("región") || lowerQuery.includes("area")) {
      return {
        id,
        title: "Ventas por Zona",
        value: "4 zonas",
        chart: "radar",
        data: {
          ANTROS: 85,
          "Durango Centro": 92,
          "FORANEA DURANGO": 78,
          "FORANEA ZACATECAS": 72,
        },
      }
    }

    if (lowerQuery.includes("categoría") || lowerQuery.includes("tipo de cliente")) {
      return {
        id,
        title: "Ventas por Categoría",
        chart: "bar",
        data: [
          { name: "Autoservicio", score: 35 },
          { name: "Centro consumo", score: 28 },
          { name: "Tradicional", score: 22 },
          { name: "Industrial", score: 15 },
        ],
      }
    }

    if (lowerQuery.includes("carga") || lowerQuery.includes("inventario") || lowerQuery.includes("stock")) {
      return {
        id,
        title: "Cargas Diarias",
        value: "1,240 unid",
        trend: 7,
        chart: "line",
        data: [
          { month: "Lun", score: 180 },
          { month: "Mar", score: 210 },
          { month: "Mie", score: 195 },
          { month: "Jue", score: 220 },
          { month: "Vie", score: 235 },
          { month: "Sab", score: 200 },
        ],
      }
    }

    if (
      lowerQuery.includes("registro") ||
      lowerQuery.includes("actividad") ||
      lowerQuery.includes("detalle") ||
      lowerQuery.includes("historial detallado")
    ) {
      return {
        id,
        title: "Registro Detallado de Actividad de Rutas",
        chart: "table",
        data: [
          {
            fecha: "12/11/2025",
            ruta: "ANTROS",
            conductor: "Angel Hernandez",
            vehiculo: "RAM LARGA 2014",
            cliente: "LEUK",
            producto: "Bolsa 25kg",
            cantidad: 8,
            monto: "$608",
            tipo: "Venta",
          },
          {
            fecha: "12/11/2025",
            ruta: "LDH",
            conductor: "Sergio Aguilera",
            vehiculo: "HINO 2022",
            cliente: "OXXO TERESA",
            producto: "Bolsa 5kg Oxxo",
            cantidad: 60,
            monto: "$1,298",
            tipo: "Venta",
          },
          {
            fecha: "12/11/2025",
            ruta: "FDH",
            conductor: "Delfino Lerma",
            vehiculo: "HINO 2024",
            cliente: "MI TIENDITA",
            producto: "Bolsa 5kg Yely",
            cantidad: 50,
            monto: "$1,200",
            tipo: "Venta",
          },
          {
            fecha: "12/11/2025",
            ruta: "ANTROS",
            conductor: "Angel Hernandez",
            vehiculo: "RAM LARGA 2014",
            cliente: "N/A",
            producto: "Bolsa 25kg",
            cantidad: 8,
            monto: "$0",
            tipo: "Merma",
          },
          {
            fecha: "12/11/2025",
            ruta: "FDH",
            conductor: "Oscar Bueno",
            vehiculo: "HINO 2023",
            cliente: "MODELORAMA",
            producto: "Bolsa 5kg Yely",
            cantidad: 16,
            monto: "$432",
            tipo: "Venta",
          },
          {
            fecha: "11/11/2025",
            ruta: "ANTROS",
            conductor: "Angel Hernandez",
            vehiculo: "RAM LARGA 2014",
            cliente: "PAPA CHULETA",
            producto: "Bolsa 25kg",
            cantidad: 17,
            monto: "$1,360",
            tipo: "Venta",
          },
          {
            fecha: "11/11/2025",
            ruta: "LDH",
            conductor: "Sergio Aguilera",
            vehiculo: "HINO 2022",
            cliente: "OXXO LOMA BONITA",
            producto: "Bolsa 5kg Oxxo",
            cantidad: 120,
            monto: "$2,597",
            tipo: "Venta",
          },
          {
            fecha: "11/11/2025",
            ruta: "FDH",
            conductor: "Oscar Bueno",
            vehiculo: "HINO 2023",
            cliente: "SUPER LERDO",
            producto: "Bolsa 5kg Yely",
            cantidad: 50,
            monto: "$1,300",
            tipo: "Venta",
          },
        ],
      }
    }

    // Default metric
    return {
      id,
      title: "Métrica Personalizada",
      value: "N/A",
      chart: "bar",
      data: [
        { name: "A", score: 75 },
        { name: "B", score: 82 },
        { name: "C", score: 68 },
        { name: "D", score: 91 },
      ],
    }
  }

  const handleRemoveMetric = (id: string) => {
    setMetrics((prev) => prev.filter((m) => m.id !== id))
  }

  const handleSuggestionClick = (suggestion: string) => {
    setMetricQuery(suggestion)
  }

  const handleMouseDown = () => {
    setIsResizing(true)
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing || !containerRef.current) return

      const containerRect = containerRef.current.getBoundingClientRect()
      const sidebarWidth = 64 // 4rem (w-16)
      const availableWidth = containerRect.width - sidebarWidth
      const mouseX = e.clientX - sidebarWidth
      const percentage = (mouseX / availableWidth) * 100

      // Constrain between 40% and 85%
      const newWidth = Math.max(40, Math.min(85, percentage))
      setDashboardWidth(newWidth)
    }

    const handleMouseUp = () => {
      setIsResizing(false)
    }

    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isResizing])

  const getDashboardWidth = () => {
    if (!showDashboard) return 0
    if (showDashboard) return 65
    return 100
  }

  return (
    <div ref={containerRef} className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-16 bg-card border-r border-border flex flex-col items-center py-6 gap-6 flex-shrink-0">
        {/* Logo */}
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
          <Truck className="w-5 h-5 text-white" />
        </div>

        {/* Navigation Icons */}
        <nav className="flex-1 flex flex-col items-center gap-4">
          {sidebarIcons.map((item, index) => (
            <button
              key={item.label}
              className={cn(
                "w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:bg-muted group relative",
                index === 1 && "bg-muted",
              )}
              title={item.label}
            >
              <item.icon className={cn("w-5 h-5 text-muted-foreground", index === 1 && "text-foreground")} />
              <span className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {item.label}
              </span>
            </button>
          ))}
        </nav>
      </aside>

      {/* Dashboard Area */}
      {showDashboard && (
        <div
          className="border-r border-border bg-muted/20 flex flex-col flex-shrink-0 relative transition-all duration-300"
          style={{ width: `${getDashboardWidth()}%` }}
        >
          <header className="h-14 border-b border-border bg-card px-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4 text-blue-500" />
              <span className="text-sm font-medium">Dashboard</span>
            </div>
            <Button
              onClick={() => setShowMetricInput(!showMetricInput)}
              size="sm"
              className="bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 hover:from-violet-600 hover:via-purple-600 hover:to-fuchsia-600 text-white rounded-full h-8 px-3 text-xs font-medium shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1" />
              Crear Indicador
            </Button>
          </header>

          <div className="flex-1 overflow-y-auto p-4">
            {showMetricInput && (
              <Card className="p-4 mb-4 shadow-sm border-border bg-card animate-in fade-in slide-in-from-top-4 duration-300">
                <p className="text-sm font-medium text-foreground mb-3">Describe el indicador que necesitas:</p>
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    value={metricQuery}
                    onChange={(e) => setMetricQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault()
                        handleCreateMetric()
                      }
                    }}
                    placeholder="Ej: Ventas por ruta del último mes..."
                    className="flex-1 px-3 py-2 text-sm bg-background border border-border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                  <Button
                    onClick={handleCreateMetric}
                    size="sm"
                    className="bg-foreground text-background hover:bg-foreground/90"
                    disabled={!metricQuery.trim()}
                  >
                    Crear
                  </Button>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground font-medium">Sugerencias populares:</p>
                  <div className="flex flex-col gap-1.5">
                    {metricSuggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="text-left px-3 py-2 text-xs bg-muted/50 hover:bg-muted rounded-lg transition-colors text-foreground border border-transparent hover:border-blue-500/30"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              </Card>
            )}

            {metrics.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[calc(100%-80px)] text-center px-6">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-xl">
                    <Truck className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-blue-400 animate-pulse" />
                  <div className="absolute -bottom-1 -left-1 w-4 h-4 rounded-full bg-blue-300 animate-pulse delay-150" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Crea tu dashboard inteligente</h3>
                <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
                  Construye indicadores personalizados en segundos. Solo describe lo que necesitas y tu panel tomará
                  forma automáticamente.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {metrics.map((metric) => (
                  <MetricCard key={metric.id} {...metric} onRemove={handleRemoveMetric} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Copilot Area */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-border bg-card px-4 flex items-center justify-between flex-shrink-0">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted transition-colors">
            <Truck className="w-4 h-4 text-blue-500" />
            <span className={cn("font-medium", showDashboard ? "text-sm" : "text-2xl")}>Aguafria AI </span>
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          </button>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => setShowDashboard(!showDashboard)}
              size="sm"
              variant={showDashboard ? "default" : "ghost"}
              className={cn(
                "h-8 px-3 text-xs font-medium rounded-lg transition-all",
                showDashboard
                  ? "bg-blue-500 hover:bg-blue-600 text-white shadow-sm"
                  : "hover:bg-muted text-muted-foreground",
              )}
            >
              <LayoutDashboard className="w-3.5 h-3.5 mr-1.5" />
              Dashboard
            </Button>
          </div>
        </header>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center px-6 pb-32">
              <div className="mb-4">
                <AIOrb />
              </div>
              <h1
                className={cn(
                  "font-semibold text-foreground mb-2 animate-in fade-in slide-in-from-bottom-4 duration-700 text-center",
                  showDashboard ? "text-2xl" : "text-4xl",
                )}
              >
                Buenas tardes
              </h1>
              <p
                className={cn(
                  "font-semibold animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100 text-center",
                  showDashboard ? "text-2xl" : "text-4xl",
                )}
              >
                ¿Qué deseas{" "}
                <span className="bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent">
                  analizar hoy?
                </span>
              </p>
            </div>
          ) : (
            <div className={cn("mx-auto py-8 space-y-8", showDashboard ? "max-w-2xl px-4" : "max-w-4xl px-6")}>
              {messages.map((message, index) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500",
                    message.role === "user" ? "justify-end" : "justify-start",
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {message.role === "assistant" && (
                    <div
                      className={cn(
                        "rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-md mt-1",
                        showDashboard ? "w-7 h-7" : "w-8 h-8",
                      )}
                    >
                      <Truck className={cn("text-white", showDashboard ? "w-3.5 h-3.5" : "w-4 h-4")} />
                    </div>
                  )}

                  <div
                    className={cn(
                      "flex flex-col gap-6",
                      message.role === "user" ? "items-end max-w-2xl ml-auto" : "items-start max-w-full",
                    )}
                  >
                    <div
                      className={cn(
                        "rounded-2xl",
                        showDashboard ? "px-4 py-3" : "px-5 py-3.5",
                        message.role === "user"
                          ? "bg-foreground text-background"
                          : "bg-muted/50 text-foreground border border-border",
                      )}
                    >
                      {message.role === "assistant" && message.isStreaming ? (
                        <StreamingText text={message.content} onComplete={() => handleStreamComplete(message.id)} />
                      ) : (
                        <p className={cn("leading-relaxed", showDashboard ? "text-sm" : "text-[15px]")}>
                          {message.content}
                        </p>
                      )}
                    </div>

                    {message.chart && message.data && !message.isStreaming && (
                      <Card
                        className={cn(
                          "w-full shadow-sm border-border animate-in fade-in slide-in-from-bottom-2 duration-700 bg-card mt-2",
                          showDashboard ? "p-4" : "p-8",
                        )}
                      >
                        {message.chart === "radar" && <RadarChart data={message.data} />}
                        {message.chart === "bar" && <BarChartComponent data={message.data} />}
                        {message.chart === "line" && <LineChartComponent data={message.data} />}
                        {message.chart === "pie" && <PieChartComponent data={message.data} />}
                        {message.chart === "table" && <TableComponent data={message.data} />}
                      </Card>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-2">
                  <div
                    className={cn(
                      "rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-md",
                      showDashboard ? "w-7 h-7" : "w-8 h-8",
                    )}
                  >
                    <Truck
                      className={cn(
                        "text-muted-foreground flex-shrink-0",
                        showDashboard ? "w-4 h-4 mt-1.5" : "w-5 h-5 mt-2",
                      )}
                    />
                  </div>
                  <div
                    className={cn(
                      "rounded-2xl bg-muted/50 border border-border",
                      showDashboard ? "px-3 py-2.5" : "px-4 py-3",
                    )}
                  >
                    <div className="flex gap-1.5">
                      <div
                        className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce"
                        style={{ animationDelay: "0ms", animationDuration: "1s" }}
                      />
                      <div
                        className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce"
                        style={{ animationDelay: "200ms", animationDuration: "1s" }}
                      />
                      <div
                        className="w-2 h-2 rounded-full bg-muted-foreground/60 animate-bounce"
                        style={{ animationDelay: "400ms", animationDuration: "1s" }}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <div className="border-t border-border bg-card px-4 py-3 flex-shrink-0">
          <div className={cn("mx-auto", showDashboard ? "max-w-2xl" : "max-w-3xl")}>
            <div className="relative bg-background border border-border rounded-3xl shadow-sm focus-within:shadow-md transition-shadow">
              <div className={cn("flex items-start gap-3", showDashboard ? "p-3" : "p-4")}>
                <Truck
                  className={cn(
                    "text-muted-foreground flex-shrink-0",
                    showDashboard ? "w-4 h-4 mt-1.5" : "w-5 h-5 mt-2",
                  )}
                />
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      handleSend()
                    }
                  }}
                  placeholder="Pregunta sobre rutas, ventas, conductores o clientes..."
                  className={cn(
                    "flex-1 bg-transparent border-none outline-none resize-none leading-relaxed min-h-[24px] max-h-[200px] placeholder:text-muted-foreground",
                    showDashboard ? "text-sm" : "text-[15px]",
                  )}
                  rows={1}
                />
                <Button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  size="icon"
                  className={cn(
                    "bg-foreground text-background hover:bg-foreground/90 rounded-full flex-shrink-0 disabled:opacity-30 disabled:cursor-not-allowed mt-1",
                    showDashboard ? "w-7 h-7" : "w-8 h-8",
                  )}
                >
                  <ArrowUp className={cn(showDashboard ? "w-3.5 h-3.5" : "w-4 h-4")} />
                </Button>
              </div>

              {/* Toolbar */}
              <div
                className={cn(
                  "flex items-center justify-between border-t border-border/50",
                  showDashboard ? "px-3 pb-2.5 pt-1" : "px-4 pb-3 pt-1",
                )}
              >
                <div className="flex items-center gap-2">
                  <button
                    className={cn(
                      "flex items-center gap-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground",
                      showDashboard ? "px-2.5 py-1.5 text-xs" : "px-3 py-1.5 text-sm",
                    )}
                  >
                    <span>Alerta de diseño</span>
                    <ChevronDown className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>

            {messages.length === 0 && (
              <div
                className={cn(
                  "mt-4 flex items-center justify-center gap-2 flex-wrap animate-in fade-in duration-700 delay-300",
                  showDashboard && "gap-1.5",
                )}
              >
                <button
                  onClick={() => setInput("Muéstrame el resumen general de ventas")}
                  className={cn(
                    "rounded-full bg-muted hover:bg-muted/80 transition-colors text-foreground",
                    showDashboard ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
                  )}
                >
                  Resumen general
                </button>
                <button
                  onClick={() => setInput("Cómo van las ventas por ruta?")}
                  className={cn(
                    "rounded-full bg-muted hover:bg-muted/80 transition-colors text-foreground",
                    showDashboard ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
                  )}
                >
                  Ventas por ruta
                </button>
                <button
                  onClick={() => setInput("Mostrar mermas del mes")}
                  className={cn(
                    "rounded-full bg-muted hover:bg-muted/80 transition-colors text-foreground",
                    showDashboard ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
                  )}
                >
                  Mermas
                </button>
                <button
                  onClick={() => setInput("Distribución por zona")}
                  className={cn(
                    "rounded-full bg-muted hover:bg-muted/80 transition-colors text-foreground",
                    showDashboard ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
                  )}
                >
                  Por zona
                </button>
                <button
                  onClick={() => setInput("Mostrar registro detallado de actividad de rutas")}
                  className={cn(
                    "rounded-full bg-muted hover:bg-muted/80 transition-colors text-foreground",
                    showDashboard ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm",
                  )}
                >
                  Registro detallado de actividad de rutas
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
