"use client"

import { useState, useEffect } from "react"
import { StatsCardEnhanced } from "@/components/ui/stats-card-enhanced"
import { ActivityFeed } from "@/components/ui/activity-feed"
import { SimpleChart, MiniChart } from "@/components/ui/charts"
import { 
  Users, 
  Calendar, 
  FileText, 
  CreditCard,
  TrendingUp,
  Bell,
  UserPlus,
  CalendarPlus,
  FilePlus,
  Activity
} from "lucide-react"
import { motion } from "framer-motion"

interface DashboardStats {
  totalPatients: number
  todayAppointments: number
  totalRecords: number
  monthlyRevenue: number
  patientGrowth: number
  appointmentGrowth: number
  recordGrowth: number
  revenueGrowth: number
}

interface ActivityItem {
  id: string
  type: "appointment" | "patient" | "record" | "invoice" | "system"
  title: string
  description: string
  user: string
  timestamp: string
  status?: "success" | "warning" | "error" | "info"
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalPatients: 1234,
    todayAppointments: 24,
    totalRecords: 3456,
    monthlyRevenue: 45678,
    patientGrowth: 12,
    appointmentGrowth: 8,
    recordGrowth: 5,
    revenueGrowth: 15
  })

  const [activities, setActivities] = useState<ActivityItem[]>([
    {
      id: "1",
      type: "patient",
      title: "Nuevo paciente registrado",
      description: "María Fernández Quispe ha sido añadida al sistema",
      user: "Dr. Carlos Rodríguez",
      timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
      status: "success"
    },
    {
      id: "2",
      type: "appointment",
      title: "Cita confirmada",
      description: "Cita con Juan Carlos García para hoy a las 10:30 AM",
      user: "Dra. Ana María Sánchez",
      timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
      status: "success"
    },
    {
      id: "3",
      type: "record",
      title: "Historial clínico actualizado",
      description: "Se ha registrado un nuevo historial para Rosa López Mendoza",
      user: "Dr. Miguel Torres",
      timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
      status: "info"
    },
    {
      id: "4",
      type: "invoice",
      title: "Factura pagada",
      description: "Factura #1234 por S/ 450.00 ha sido pagada",
      user: "Sistema",
      timestamp: new Date(Date.now() - 45 * 60000).toISOString(),
      status: "success"
    },
    {
      id: "5",
      type: "system",
      title: "Recordatorio de cita",
      description: "3 citas pendientes para hoy",
      user: "Sistema",
      timestamp: new Date(Date.now() - 60 * 60000).toISOString(),
      status: "warning"
    }
  ])

  // Datos para los gráficos
  const patientData = [
    { name: "Ene", value: 980 },
    { name: "Feb", value: 1050 },
    { name: "Mar", value: 1120 },
    { name: "Abr", value: 1180 },
    { name: "May", value: 1250 },
    { name: "Jun", value: 1234 }
  ]

  const appointmentData = [
    { name: "Lun", value: 22 },
    { name: "Mar", value: 28 },
    { name: "Mié", value: 25 },
    { name: "Jue", value: 30 },
    { name: "Vie", value: 26 },
    { name: "Sáb", value: 18 },
    { name: "Dom", value: 12 }
  ]

  const revenueData = [
    { name: "Ene", value: 28000 },
    { name: "Feb", value: 32000 },
    { name: "Mar", value: 35000 },
    { name: "Abr", value: 38000 },
    { name: "May", value: 42000 },
    { name: "Jun", value: 45678 }
  ]

  const departmentData = [
    { name: "Cardiología", value: 30 },
    { name: "Pediatría", value: 28 },
    { name: "Ginecología", value: 22 },
    { name: "Medicina General", value: 15 },
    { name: "Otro", value: 5 }
  ]

  const quickActions = [
    {
      title: "Nuevo Paciente",
      description: "Registrar un nuevo paciente",
      icon: UserPlus,
      color: "blue" as const,
      onClick: () => console.log("Nuevo paciente")
    },
    {
      title: "Nueva Cita",
      description: "Programar una cita médica",
      icon: CalendarPlus,
      color: "green" as const,
      onClick: () => console.log("Nueva cita")
    },
    {
      title: "Historial Clínico",
      description: "Crear registro médico",
      icon: FilePlus,
      color: "purple" as const,
      onClick: () => console.log("Nuevo historial")
    },
    {
      title: "Facturación",
      description: "Generar nueva factura",
      icon: CreditCard,
      color: "orange" as const,
      onClick: () => console.log("Nueva factura")
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900">
              Dashboard
            </h1>
            <p className="text-xl text-gray-600 mt-2">
              Bienvenido al Sistema de Gestión Hospitalaria
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
              Sistema Activo
            </div>
            <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
              {new Date().toLocaleDateString('es-PE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCardEnhanced
          title="Total Pacientes"
          value={stats.totalPatients.toLocaleString()}
          description="Pacientes registrados"
          icon={Users}
          trend={{ value: stats.patientGrowth, isPositive: true }}
          color="blue"
          action={{
            label: "Ver pacientes",
            onClick: () => console.log("Ver pacientes")
          }}
        />
        
        <StatsCardEnhanced
          title="Citas Hoy"
          value={stats.todayAppointments}
          description="Citas programadas para hoy"
          icon={Calendar}
          trend={{ value: stats.appointmentGrowth, isPositive: true }}
          color="green"
          action={{
            label: "Ver citas",
            onClick: () => console.log("Ver citas")
          }}
        />
        
        <StatsCardEnhanced
          title="Historiales Clínicos"
          value={stats.totalRecords.toLocaleString()}
          description="Registros médicos creados"
          icon={FileText}
          trend={{ value: stats.recordGrowth, isPositive: true }}
          color="purple"
          action={{
            label: "Ver historiales",
            onClick: () => console.log("Ver historiales")
          }}
        />
        
        <StatsCardEnhanced
          title="Facturación Mensual"
          value={`S/ ${stats.monthlyRevenue.toLocaleString('es-PE')}`}
          description="Ingresos del mes actual"
          icon={CreditCard}
          trend={{ value: stats.revenueGrowth, isPositive: true }}
          color="orange"
          action={{
            label: "Ver facturación",
            onClick: () => console.log("Ver facturación")
          }}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <SimpleChart
          title="Pacientes Mensuales"
          data={patientData}
          type="line"
          color="#3b82f6"
          trend={{ value: stats.patientGrowth, isPositive: true }}
        />
        
        <SimpleChart
          title="Citas Semanales"
          data={appointmentData}
          type="bar"
          color="#10b981"
          trend={{ value: stats.appointmentGrowth, isPositive: true }}
        />
        
        <SimpleChart
          title="Distribución por Departamento"
          data={departmentData}
          type="pie"
          height={250}
        />
      </div>

      {/* Revenue Chart */}
      <SimpleChart
        title="Ingresos Mensuales"
        data={revenueData}
        type="area"
        color="#f59e0b"
        height={300}
        trend={{ value: stats.revenueGrowth, isPositive: true }}
      />

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Activity Feed */}
        <div className="lg:col-span-2">
          <ActivityFeed activities={activities} maxItems={8} />
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg border p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Acciones Rápidas
            </h3>
            <div className="space-y-3">
              {quickActions.map((action, index) => (
                <motion.button
                  key={action.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  onClick={action.onClick}
                  className="w-full p-4 rounded-lg border hover:bg-gray-50 transition-colors text-left group"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg bg-${action.color}-100 group-hover:bg-${action.color}-200 transition-colors`}>
                      <action.icon className={`h-5 w-5 text-${action.color}-600`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{action.title}</div>
                      <div className="text-sm text-gray-500">{action.description}</div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* System Status */}
          <div className="bg-white rounded-lg border p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Estado del Sistema
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Base de Datos</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600">Activa</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Servidor</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-green-600">Online</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Última Sincronización</span>
                <span className="text-sm text-gray-500">Hace 2 min</span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-lg border p-6">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Métricas Clave
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Tasa de Ocupación</span>
                  <span className="text-sm font-medium">78%</span>
                </div>
                <MiniChart data={appointmentData} type="bar" color="#10b981" />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Crecimiento Pacientes</span>
                  <span className="text-sm font-medium">+12%</span>
                </div>
                <MiniChart data={patientData.slice(-3)} type="line" color="#3b82f6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}