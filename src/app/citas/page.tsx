"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { 
  Search,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Calendar,
  Clock,
  User,
  Phone,
  CheckCircle,
  XCircle,
  AlertCircle
} from "lucide-react"

interface Appointment {
  id: string
  patientName: string
  patientPhone: string
  doctorName: string
  date: string
  time: string
  duration: number
  status: "SCHEDULED" | "CONFIRMED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" | "NO_SHOW"
  reason: string
  notes?: string
}

const mockAppointments: Appointment[] = [
  {
    id: "1",
    patientName: "María González López",
    patientPhone: "+52 555-123-4567",
    doctorName: "Dr. Roberto García",
    date: "2024-01-20",
    time: "09:00",
    duration: 30,
    status: "CONFIRMED",
    reason: "Consulta general",
    notes: "Paciente con hipertensión controlada"
  },
  {
    id: "2",
    patientName: "Juan Pérez Martínez",
    patientPhone: "+52 555-987-6543",
    doctorName: "Dra. Ana Silva",
    date: "2024-01-20",
    time: "10:30",
    duration: 45,
    status: "SCHEDULED",
    reason: "Revisión cardiológica"
  },
  {
    id: "3",
    patientName: "Ana López Sánchez",
    patientPhone: "+52 555-456-7890",
    doctorName: "Dr. Carlos Mendoza",
    date: "2024-01-20",
    time: "11:45",
    duration: 30,
    status: "IN_PROGRESS",
    reason: "Control prenatal"
  },
  {
    id: "4",
    patientName: "Carlos Rodríguez Gómez",
    patientPhone: "+52 555-789-0123",
    doctorName: "Dr. Roberto García",
    date: "2024-01-19",
    time: "14:00",
    duration: 60,
    status: "COMPLETED",
    reason: "Chequeo anual",
    notes: "Paciente estable, continuar medicación actual"
  },
  {
    id: "5",
    patientName: "Laura Fernández",
    patientPhone: "+52 555-234-5678",
    doctorName: "Dra. Ana Silva",
    date: "2024-01-19",
    time: "16:00",
    duration: 30,
    status: "CANCELLED",
    reason: "Dolor de cabeza",
    notes: "Cancelado por el paciente"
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
    case "COMPLETED":
      return "bg-gray-100 text-gray-800"
    case "CANCELLED":
      return "bg-red-100 text-red-800"
    case "NO_SHOW":
      return "bg-orange-100 text-orange-800"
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
    case "COMPLETED":
      return "Completada"
    case "CANCELLED":
      return "Cancelada"
    case "NO_SHOW":
      return "No Asistió"
    default:
      return status
  }
}

const getStatusIcon = (status: Appointment["status"]) => {
  switch (status) {
    case "CONFIRMED":
      return <CheckCircle className="h-4 w-4" />
    case "SCHEDULED":
      return <Clock className="h-4 w-4" />
    case "IN_PROGRESS":
      return <AlertCircle className="h-4 w-4" />
    case "COMPLETED":
      return <CheckCircle className="h-4 w-4" />
    case "CANCELLED":
      return <XCircle className="h-4 w-4" />
    case "NO_SHOW":
      return <XCircle className="h-4 w-4" />
    default:
      return <Clock className="h-4 w-4" />
  }
}

export default function AppointmentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments)

  const filteredAppointments = appointments.filter(appointment =>
    appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    appointment.reason.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const todayAppointments = filteredAppointments.filter(apt => 
    new Date(apt.date).toDateString() === new Date().toDateString()
  )

  const upcomingAppointments = filteredAppointments.filter(apt => 
    new Date(apt.date) > new Date() && apt.status !== "COMPLETED" && apt.status !== "CANCELLED"
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Citas Médicas</h1>
          <p className="text-gray-600 mt-2">
            Gestiona todas las citas médicas del hospital
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nueva Cita
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Programar Nueva Cita</DialogTitle>
              <DialogDescription>
                Complete el formulario para programar una nueva cita médica.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Paciente</label>
                  <select className="w-full p-2 border rounded-md">
                    <option value="">Seleccionar paciente...</option>
                    <option value="1">María González López</option>
                    <option value="2">Juan Pérez Martínez</option>
                    <option value="3">Ana López Sánchez</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium">Médico</label>
                  <select className="w-full p-2 border rounded-md">
                    <option value="">Seleccionar médico...</option>
                    <option value="1">Dr. Roberto García</option>
                    <option value="2">Dra. Ana Silva</option>
                    <option value="3">Dr. Carlos Mendoza</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium">Fecha</label>
                  <Input type="date" />
                </div>
                <div>
                  <label className="text-sm font-medium">Hora</label>
                  <Input type="time" />
                </div>
                <div>
                  <label className="text-sm font-medium">Duración (min)</label>
                  <Input type="number" defaultValue="30" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Motivo de la cita</label>
                <Input placeholder="Describa el motivo de la cita" />
              </div>
              <div>
                <label className="text-sm font-medium">Notas adicionales</label>
                <textarea 
                  className="w-full p-2 border rounded-md" 
                  rows={3}
                  placeholder="Información adicional sobre la cita..."
                />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline">Cancelar</Button>
                <Button>Programar Cita</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Stats */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Buscar citas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary">
            Total: {appointments.length}
          </Badge>
          <Badge variant="outline">
            Hoy: {todayAppointments.length}
          </Badge>
          <Badge variant="outline">
            Próximas: {upcomingAppointments.length}
          </Badge>
        </div>
      </div>

      {/* Today's Appointments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Citas de Hoy
          </CardTitle>
        </CardHeader>
        <CardContent>
          {todayAppointments.length > 0 ? (
            <div className="space-y-3">
              {todayAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(appointment.status)}
                      <Badge className={getStatusColor(appointment.status)}>
                        {getStatusText(appointment.status)}
                      </Badge>
                    </div>
                    <div>
                      <div className="font-medium">{appointment.patientName}</div>
                      <div className="text-sm text-gray-500">Dr. {appointment.doctorName}</div>
                    </div>
                    <div className="text-sm">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {appointment.time}
                      </div>
                      <div className="text-gray-500">{appointment.reason}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline">
                      <Phone className="h-3 w-3 mr-1" />
                      Llamar
                    </Button>
                    <Button size="sm">
                      Ver
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No hay citas programadas para hoy
            </div>
          )}
        </CardContent>
      </Card>

      {/* All Appointments Table */}
      <Card>
        <CardHeader>
          <CardTitle>Todas las Citas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha y Hora</TableHead>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Médico</TableHead>
                  <TableHead>Motivo</TableHead>
                  <TableHead>Duración</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="w-[100px]">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAppointments.map((appointment) => (
                  <TableRow key={appointment.id}>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-medium">
                          {new Date(appointment.date).toLocaleDateString('es-ES')}
                        </div>
                        <div className="text-gray-500 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {appointment.time}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <div>
                          <div className="font-medium">{appointment.patientName}</div>
                          <div className="text-sm text-gray-500">{appointment.patientPhone}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">Dr. {appointment.doctorName}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{appointment.reason}</div>
                      {appointment.notes && (
                        <div className="text-xs text-gray-500 mt-1">
                          {appointment.notes.substring(0, 30)}...
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{appointment.duration} min</div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(appointment.status)}>
                        {getStatusText(appointment.status)}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Acciones</DropdownMenuLabel>
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            Ver detalles
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Cancelar
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}