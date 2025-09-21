"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DataTable } from "@/components/ui/data-table"
import { SearchFilter } from "@/components/ui/search-filter"
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Plus,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Download,
  Filter,
  Search
} from "lucide-react"
import { motion } from "framer-motion"

interface Patient {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  gender: "MALE" | "FEMALE" | "OTHER"
  bloodType?: string
  address?: string
  isActive: boolean
  createdAt: string
  lastVisit?: string
}

const mockPatients: Patient[] = [
  {
    id: "1",
    firstName: "María",
    lastName: "Fernández Quispe",
    email: "maria.fernandez@email.com",
    phone: "+51 987-654-321",
    dateOfBirth: "1985-03-15",
    gender: "FEMALE",
    bloodType: "O+",
    address: "Av. Arequipa 123, Lima",
    isActive: true,
    createdAt: "2024-01-15",
    lastVisit: "2024-01-15"
  },
  {
    id: "2",
    firstName: "Juan",
    lastName: "Carlos García",
    email: "juan.garcia@email.com",
    phone: "+51 954-321-765",
    dateOfBirth: "1978-07-22",
    gender: "MALE",
    bloodType: "A+",
    address: "Calle Pardo 456, Arequipa",
    isActive: true,
    createdAt: "2024-01-14",
    lastVisit: "2024-01-14"
  },
  {
    id: "3",
    firstName: "Ana",
    lastName: "Rosa López Mendoza",
    email: "ana.lopez@email.com",
    phone: "+51 912-345-678",
    dateOfBirth: "1992-11-08",
    gender: "FEMALE",
    bloodType: "B+",
    address: "Jr. de la Unión 789, Cusco",
    isActive: true,
    createdAt: "2024-01-13",
    lastVisit: "2024-01-13"
  },
  {
    id: "4",
    firstName: "Carlos",
    lastName: "Miguel Torres",
    email: "carlos.torres@email.com",
    phone: "+51 923-456-789",
    dateOfBirth: "1965-05-30",
    gender: "MALE",
    bloodType: "AB+",
    address: "Av. Ejército 321, Trujillo",
    isActive: false,
    createdAt: "2024-01-12",
    lastVisit: "2024-01-10"
  }
]

const getGenderText = (gender: string) => {
  switch (gender) {
    case "MALE": return "Masculino"
    case "FEMALE": return "Femenino"
    case "OTHER": return "Otro"
    default: return gender
  }
}

const getAge = (dateOfBirth: string) => {
  const birth = new Date(dateOfBirth)
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  return age
}

export default function PatientsPage() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients)
  const [loading, setLoading] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const columns = [
    {
      key: "firstName" as const,
      label: "Paciente",
      render: (value: string, row: Patient) => (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="h-4 w-4 text-blue-600" />
          </div>
          <div>
            <div className="font-medium">
              {row.firstName} {row.lastName}
            </div>
            <div className="text-sm text-gray-500 flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {row.address?.substring(0, 20)}...
            </div>
          </div>
        </div>
      ),
      sortable: true
    },
    {
      key: "email" as const,
      label: "Contacto",
      render: (value: string, row: Patient) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-sm">
            <Mail className="h-3 w-3" />
            {row.email}
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-500">
            <Phone className="h-3 w-3" />
            {row.phone}
          </div>
        </div>
      )
    },
    {
      key: "dateOfBirth" as const,
      label: "Edad/Género",
      render: (value: string, row: Patient) => (
        <div className="text-sm">
          <div>{getAge(row.dateOfBirth)} años</div>
          <div className="text-gray-500">{getGenderText(row.gender)}</div>
        </div>
      ),
      sortable: true
    },
    {
      key: "bloodType" as const,
      label: "Tipo Sangre",
      render: (value: string) => (
        <Badge variant="outline">
          {value || 'N/A'}
        </Badge>
      ),
      filterable: true
    },
    {
      key: "isActive" as const,
      label: "Estado",
      render: (value: boolean) => (
        <Badge variant={value ? "default" : "secondary"}>
          {value ? "Activo" : "Inactivo"}
        </Badge>
      ),
      filterable: true
    },
    {
      key: "createdAt" as const,
      label: "Registrado",
      render: (value: string) => (
        <div className="text-sm text-gray-500 flex items-center gap-1">
          <Calendar className="h-3 w-3" />
          {new Date(value).toLocaleDateString('es-PE')}
        </div>
      ),
      sortable: true
    }
  ]

  const filterOptions = [
    {
      label: "Tipo de Sangre",
      value: "bloodType",
      options: [
        { label: "A+", value: "A+" },
        { label: "A-", value: "A-" },
        { label: "B+", value: "B+" },
        { label: "B-", value: "B-" },
        { label: "AB+", value: "AB+" },
        { label: "AB-", value: "AB-" },
        { label: "O+", value: "O+" },
        { label: "O-", value: "O-" }
      ]
    },
    {
      label: "Género",
      value: "gender",
      options: [
        { label: "Masculino", value: "MALE" },
        { label: "Femenino", value: "FEMALE" },
        { label: "Otro", value: "OTHER" }
      ]
    },
    {
      label: "Estado",
      value: "isActive",
      options: [
        { label: "Activo", value: "true" },
        { label: "Inactivo", value: "false" }
      ]
    }
  ]

  const handleSearch = (query: string) => {
    console.log("Searching:", query)
    // Aquí iría la lógica de búsqueda real
  }

  const handleFilter = (filters: Record<string, any>) => {
    console.log("Filtering:", filters)
    // Aquí iría la lógica de filtrado real
  }

  const handleExport = () => {
    console.log("Exporting patients data")
    // Aquí iría la lógica de exportación
  }

  const handleRowClick = (patient: Patient) => {
    console.log("Row clicked:", patient)
    // Aquí iría la lógica para ver detalles del paciente
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    
    const formData = new FormData(e.currentTarget)
    const patientData = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      dateOfBirth: formData.get("dateOfBirth") as string,
      gender: formData.get("gender") as string,
      bloodType: formData.get("bloodType") as string,
      address: formData.get("address") as string,
      emergencyContact: formData.get("emergencyContact") as string
    }

    try {
      // Simular API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newPatient: Patient = {
        id: Date.now().toString(),
        ...patientData,
        isActive: true,
        createdAt: new Date().toISOString()
      }
      
      setPatients([newPatient, ...patients])
      setIsDialogOpen(false)
      
      // Mostrar notificación de éxito
      console.log("Paciente creado exitosamente")
    } catch (error) {
      console.error("Error al crear paciente:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Pacientes</h1>
          <p className="text-gray-600 mt-2">
            Gestiona la información de todos los pacientes
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Paciente
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Registrar Nuevo Paciente</DialogTitle>
              <DialogDescription>
                Complete el formulario para registrar un nuevo paciente en el sistema.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">Nombre</Label>
                  <Input id="firstName" name="firstName" placeholder="Nombre" required />
                </div>
                <div>
                  <Label htmlFor="lastName">Apellido</Label>
                  <Input id="lastName" name="lastName" placeholder="Apellido" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="email@ejemplo.com" />
                </div>
                <div>
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" name="phone" placeholder="+51 987-654-321" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="dateOfBirth">Fecha de Nacimiento</Label>
                  <Input id="dateOfBirth" name="dateOfBirth" type="date" required />
                </div>
                <div>
                  <Label htmlFor="gender">Género</Label>
                  <Select name="gender" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MALE">Masculino</SelectItem>
                      <SelectItem value="FEMALE">Femenino</SelectItem>
                      <SelectItem value="OTHER">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="bloodType">Tipo de Sangre</Label>
                  <Select name="bloodType">
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar..." />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">No especificado</SelectItem>
                      <SelectItem value="A+">A+</SelectItem>
                      <SelectItem value="A-">A-</SelectItem>
                      <SelectItem value="B+">B+</SelectItem>
                      <SelectItem value="B-">B-</SelectItem>
                      <SelectItem value="AB+">AB+</SelectItem>
                      <SelectItem value="AB-">AB-</SelectItem>
                      <SelectItem value="O+">O+</SelectItem>
                      <SelectItem value="O-">O-</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="emergencyContact">Contacto de Emergencia</Label>
                  <Input id="emergencyContact" name="emergencyContact" placeholder="Nombre y teléfono" />
                </div>
              </div>
              <div>
                <Label htmlFor="address">Dirección</Label>
                <Input id="address" name="address" placeholder="Dirección completa" />
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit" disabled={loading}>
                  {loading ? "Guardando..." : "Guardar Paciente"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </motion.div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <User className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{patients.length}</div>
                <div className="text-sm text-gray-600">Total Pacientes</div>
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
                <div className="text-2xl font-bold">{patients.filter(p => p.isActive).length}</div>
                <div className="text-sm text-gray-600">Pacientes Activos</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {patients.filter(p => p.lastVisit && new Date(p.lastVisit) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}
                </div>
                <div className="text-sm text-gray-600">Visitantes Recientes</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Filter className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {new Set(patients.map(p => p.bloodType).filter(Boolean)).size}
                </div>
                <div className="text-sm text-gray-600">Tipos de Sangre</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* DataTable */}
      <Card>
        <CardHeader>
          <CardTitle>Lista de Pacientes</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable
            data={patients}
            columns={columns}
            loading={loading}
            onRowClick={handleRowClick}
            onSearch={handleSearch}
            onFilter={handleFilter}
            onExport={handleExport}
            filterOptions={filterOptions}
          />
        </CardContent>
      </Card>
    </div>
  )
}