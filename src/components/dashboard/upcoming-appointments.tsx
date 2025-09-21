"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User, Phone } from "lucide-react"
import Link from "next/link"

interface Appointment {
  id: string
  patientName: string
  patientPhone: string
  time: string
  reason: string
  status: "SCHEDULED" | "CONFIRMED" | "IN_PROGRESS"
}

const mockAppointments: Appointment[] = [
  {
    id: "1",
    patientName: "María González",
    patientPhone: "+52 555-123-4567",
    time: "09:00 AM",
    reason: "Consulta general",
    status: "CONFIRMED"
  },
  {
    id: "2",
    patientName: "Juan Pérez",
    patientPhone: "+52 555-987-6543",
    time: "10:30 AM",
    reason: "Revisión cardiológica",
    status: "SCHEDULED"
  },
  {
    id: "3",
    patientName: "Ana López",
    patientPhone: "+52 555-456-7890",
    time: "11:45 AM",
    reason: "Control prenatal",
    status: "IN_PROGRESS"
  }
]

const getStatusColor = (status: Appointment["status"]) => {
  switch (status) {
    case "CONFIRMED":
      return "bg-green-100 text-green-800"
    case "SCHEDULED":
      return "bg-blue-100 text-blue-800"
    case "IN_PROGRESS":
      return "bg-yellow-100 text-yellow-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusText = (status: Appointment["status"]) => {
  switch (status) {
    case "CONFIRMED":
      return "Confirmada"
    case "SCHEDULED":
      return "Programada"
    case "IN_PROGRESS":
      return "En Progreso"
    default:
      return status
  }
}

export function UpcomingAppointments() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Próximas Citas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockAppointments.map((appointment) => (
            <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <User className="h-4 w-4 text-gray-500" />
                  <span className="font-medium">{appointment.patientName}</span>
                  <Badge variant="secondary" className={getStatusColor(appointment.status)}>
                    {getStatusText(appointment.status)}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {appointment.time}
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="h-3 w-3" />
                    {appointment.patientPhone}
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-1">{appointment.reason}</p>
              </div>
              <Button size="sm" variant="outline">
                Ver
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t">
          <Link href="/citas">
            <Button variant="outline" className="w-full">
              Ver todas las citas
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}