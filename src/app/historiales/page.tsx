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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Search,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  FileText,
  User,
  Calendar,
  Stethoscope,
  Pill,
  Activity
} from "lucide-react"

interface MedicalRecord {
  id: string
  patientName: string
  doctorName: string
  date: string
  diagnosis: string
  symptoms: string
  treatment: string
  prescription: string
  notes?: string
  followUp?: string
}

const mockMedicalRecords: MedicalRecord[] = [
  {
    id: "1",
    patientName: "María González López",
    doctorName: "Dr. Roberto García",
    date: "2024-01-15",
    diagnosis: "Hipertensión arterial esencial",
    symptoms: "Dolor de cabeza, mareos, fatiga. Presión arterial elevada (150/95 mmHg)",
    treatment: "Cambios en estilo de vida, monitoreo regular de presión arterial",
    prescription: "Losartán 50mg una vez al día, AAS 100mg una vez al día",
    notes: "Paciente responde bien al tratamiento. Recomendar ejercicio regular y dieta baja en sodio.",
    followUp: "2024-02-15"
  },
  {
    id: "2",
    patientName: "Juan Pérez Martínez",
    doctorName: "Dra. Ana Silva",
    date: "2024-01-14",
    diagnosis: "Angina estable",
    symptoms: "Dolor en el pecho con el esfuerzo, mejora con el reposo. Disnea de esfuerzo",
    treatment: "Modificación de actividad física, medicación antianginosa",
    prescription: "Nitroglicerina sublingual al dolor, Metoprolol 50mg dos veces al día",
    notes: "Paciente estable. Recomendar evitar situaciones de estrés y ejercicio intenso.",
    followUp: "2024-02-14"
  },
  {
    id: "3",
    patientName: "Ana López Sánchez",
    doctorName: "Dr. Carlos Mendoza",
    date: "2024-01-13",
    diagnosis: "Embarazo normal de 28 semanas",
    symptoms: "Embarazo saludable, movimientos fetales normales, sin complicaciones",
    treatment: "Control prenatal regular, suplementos vitamínicos",
    prescription: "Ácido fólico 400mcg diario, Hierro 60mg diario",
    notes: "Embarazo progresa normalmente. Peso adecuado, presión arterial normal.",
    followUp: "2024-01-27"
  },
  {
    id: "4",
    patientName: "Carlos Rodríguez Gómez",
    doctorName: "Dr. Roberto García",
    date: "2024-01-12",
    diagnosis: "Diabetes Mellitus tipo 2",
    symptoms: "Polidipsia, poliuria, fatiga. Glucemia en ayunas 180 mg/dL",
    treatment: "Dieta hipocalórica, ejercicio, monitoreo glucémico",
    prescription: "Metformina 850mg dos veces al día",
    notes: "Paciente necesita educación sobre manejo de diabetes. Recomendar consulta con nutricionista.",
    followUp: "2024-02-12"
  }
]

export default function MedicalRecordsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>(mockMedicalRecords)

  const filteredRecords = medicalRecords.filter(record =>
    record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.diagnosis.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Historiales Clínicos</h1>
          <p className="text-gray-600 mt-2">
            Gestiona los registros médicos y historiales clínicos de los pacientes
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Registro
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Crear Nuevo Registro Médico</DialogTitle>
              <DialogDescription>
                Complete el formulario para crear un nuevo registro en el historial clínico.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Tabs defaultValue="basic" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="basic">Básico</TabsTrigger>
                  <TabsTrigger value="diagnosis">Diagnóstico</TabsTrigger>
                  <TabsTrigger value="treatment">Tratamiento</TabsTrigger>
                  <TabsTrigger value="followup">Seguimiento</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basic" className="space-y-4">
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
                  <div>
                    <label className="text-sm font-medium">Fecha</label>
                    <Input type="date" />
                  </div>
                </TabsContent>
                
                <TabsContent value="diagnosis" className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Diagnóstico Principal</label>
                    <Input placeholder="Ingrese el diagnóstico principal" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Síntomas</label>
                    <textarea 
                      className="w-full p-2 border rounded-md" 
                      rows={4}
                      placeholder="Describa los síntomas presentados por el paciente..."
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="treatment" className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Tratamiento</label>
                    <textarea 
                      className="w-full p-2 border rounded-md" 
                      rows={4}
                      placeholder="Describa el tratamiento recomendado..."
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Prescripción</label>
                    <textarea 
                      className="w-full p-2 border rounded-md" 
                      rows={4}
                      placeholder="Ingrese la prescripción médica..."
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="followup" className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Notas Adicionales</label>
                    <textarea 
                      className="w-full p-2 border rounded-md" 
                      rows={4}
                      placeholder="Notas adicionales sobre el paciente..."
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Próxima Consulta</label>
                    <Input type="date" />
                  </div>
                </TabsContent>
              </Tabs>
              
              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline">Cancelar</Button>
                <Button>Guardar Registro</Button>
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
            placeholder="Buscar historiales..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary">
            Total: {medicalRecords.length}
          </Badge>
          <Badge variant="outline">
            Este mes: {medicalRecords.filter(r => 
              new Date(r.date).getMonth() === new Date().getMonth()
            ).length}
          </Badge>
        </div>
      </div>

      {/* Medical Records Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Registros Médicos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Médico</TableHead>
                  <TableHead>Diagnóstico</TableHead>
                  <TableHead>Tratamiento</TableHead>
                  <TableHead>Seguimiento</TableHead>
                  <TableHead className="w-[100px]">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecords.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell>
                      <div className="text-sm">
                        <div className="font-medium">
                          {new Date(record.date).toLocaleDateString('es-ES')}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <div className="font-medium">{record.patientName}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">Dr. {record.doctorName}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm max-w-xs">
                        <div className="font-medium">{record.diagnosis}</div>
                        <div className="text-gray-500 text-xs mt-1">
                          {record.symptoms.substring(0, 50)}...
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm max-w-xs">
                        <div className="flex items-center gap-1">
                          <Stethoscope className="h-3 w-3" />
                          {record.treatment.substring(0, 30)}...
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                          <Pill className="h-3 w-3" />
                          {record.prescription.substring(0, 30)}...
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {record.followUp ? (
                        <div className="text-sm flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(record.followUp).toLocaleDateString('es-ES')}
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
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
                            Eliminar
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

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Activity className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{medicalRecords.length}</div>
                <div className="text-sm text-gray-600">Total Registros</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <User className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {new Set(medicalRecords.map(r => r.patientName)).size}
                </div>
                <div className="text-sm text-gray-600">Pacientes Atendidos</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Stethoscope className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {new Set(medicalRecords.map(r => r.doctorName)).size}
                </div>
                <div className="text-sm text-gray-600">Médicos Activos</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}