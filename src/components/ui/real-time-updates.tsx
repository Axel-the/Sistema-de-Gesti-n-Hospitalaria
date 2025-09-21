"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Bell,
  UserPlus,
  CalendarPlus,
  FilePlus,
  CreditCard,
  CheckCircle,
  AlertTriangle,
  Info,
  X
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

interface RealTimeUpdate {
  id: string
  type: "patient" | "appointment" | "record" | "invoice" | "system"
  title: string
  message: string
  severity: "info" | "success" | "warning" | "error"
  timestamp: Date
  action?: {
    label: string
    onClick: () => void
  }
}

interface RealTimeUpdatesProps {
  maxItems?: number
  className?: string
}

export function RealTimeUpdates({ maxItems = 5, className = "" }: RealTimeUpdatesProps) {
  const [updates, setUpdates] = useState<RealTimeUpdate[]>([])
  const [isVisible, setIsVisible] = useState(true)

  // Simular actualizaciones en tiempo real
  useEffect(() => {
    const generateRandomUpdate = (): RealTimeUpdate => {
      const types: RealTimeUpdate["type"][] = ["patient", "appointment", "record", "invoice", "system"]
      const severities: RealTimeUpdate["severity"][] = ["info", "success", "warning", "error"]
      
      const randomType = types[Math.floor(Math.random() * types.length)]
      const randomSeverity = severities[Math.floor(Math.random() * severities.length)]
      
      const messages = {
        patient: [
          "Nuevo paciente registrado",
          "Paciente actualizado",
          "Paciente dado de alta"
        ],
        appointment: [
          "Nueva cita programada",
          "Cita confirmada",
          "Cita cancelada"
        ],
        record: [
          "Historial clínico creado",
          "Diagnóstico actualizado",
          "Tratamiento modificado"
        ],
        invoice: [
          "Nueva factura generada",
          "Pago registrado",
          "Factura cancelada"
        ],
        system: [
          "Sistema actualizado",
          "Mantenimiento programado",
          "Respaldo completado"
        ]
      }
      
      const randomMessage = messages[randomType][Math.floor(Math.random() * messages[randomType].length)]
      
      return {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        type: randomType,
        title: randomMessage,
        message: `Detalles sobre ${randomMessage.toLowerCase()} en el sistema`,
        severity: randomSeverity,
        timestamp: new Date(),
        action: Math.random() > 0.5 ? {
          label: "Ver detalles",
          onClick: () => console.log("View details for", randomMessage)
        } : undefined
      }
    }

    // Simular recepción de actualizaciones cada 10-30 segundos
    const interval = setInterval(() => {
      const newUpdate = generateRandomUpdate()
      setUpdates(prev => [newUpdate, ...prev].slice(0, maxItems))
    }, Math.random() * 20000 + 10000)

    return () => clearInterval(interval)
  }, [maxItems])

  const getIcon = (type: RealTimeUpdate["type"]) => {
    switch (type) {
      case "patient": return UserPlus
      case "appointment": return CalendarPlus
      case "record": return FilePlus
      case "invoice": return CreditCard
      case "system": return Bell
      default: return Info
    }
  }

  const getSeverityColor = (severity: RealTimeUpdate["severity"]) => {
    switch (severity) {
      case "success": return "bg-green-100 text-green-800 border-green-200"
      case "warning": return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "error": return "bg-red-100 text-red-800 border-red-200"
      case "info": return "bg-blue-100 text-blue-800 border-blue-200"
      default: return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getSeverityIcon = (severity: RealTimeUpdate["severity"]) => {
    switch (severity) {
      case "success": return CheckCircle
      case "warning": return AlertTriangle
      case "error": return AlertTriangle
      case "info": return Info
      default: return Info
    }
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000)
    
    if (diff < 60) return "Ahora mismo"
    if (diff < 3600) return `Hace ${Math.floor(diff / 60)} min`
    if (diff < 86400) return `Hace ${Math.floor(diff / 3600)} h`
    return `Hace ${Math.floor(diff / 86400)} d`
  }

  if (!isVisible || updates.length === 0) {
    return null
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 300 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 300 }}
        className={`fixed top-20 right-4 z-50 w-80 ${className}`}
      >
        <Card className="shadow-lg border-l-4 border-l-blue-500">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Bell className="h-4 w-4" />
                Actualizaciones en Tiempo Real
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                className="h-6 w-6 p-0"
                onClick={() => setIsVisible(false)}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {updates.map((update, index) => {
                const Icon = getIcon(update.type)
                const SeverityIcon = getSeverityIcon(update.severity)
                
                return (
                  <motion.div
                    key={update.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={`p-3 rounded-lg border ${getSeverityColor(update.severity)}`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-medium truncate">
                            {update.title}
                          </h4>
                          <SeverityIcon className="h-3 w-3 flex-shrink-0 ml-1" />
                        </div>
                        <p className="text-xs mt-1 text-gray-600">
                          {update.message}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-gray-500">
                            {formatTime(update.timestamp)}
                          </span>
                          {update.action && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={update.action.onClick}
                              className="text-xs h-5 px-2 py-0"
                            >
                              {update.action.label}
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
            
            {updates.length > 0 && (
              <div className="mt-4 pt-3 border-t">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    setUpdates([])
                    setIsVisible(false)
                  }}
                >
                  Limpiar notificaciones
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </AnimatePresence>
  )
}