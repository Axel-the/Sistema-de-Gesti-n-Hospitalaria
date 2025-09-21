"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Mail, Phone, Calendar } from "lucide-react"
import Link from "next/link"

interface Patient {
  id: string
  name: string
  email: string
  phone: string
  lastVisit: string
}

const mockPatients: Patient[] = [
  {
    id: "1",
    name: "María González López",
    email: "maria.gonzalez@email.com",
    phone: "+52 555-123-4567",
    lastVisit: "2024-01-15"
  },
  {
    id: "2",
    name: "Juan Pérez Martínez",
    email: "juan.perez@email.com",
    phone: "+52 555-987-6543",
    lastVisit: "2024-01-14"
  },
  {
    id: "3",
    name: "Ana López Sánchez",
    email: "ana.lopez@email.com",
    phone: "+52 555-456-7890",
    lastVisit: "2024-01-13"
  },
  {
    id: "4",
    name: "Carlos Rodríguez Gómez",
    email: "carlos.rodriguez@email.com",
    phone: "+52 555-789-0123",
    lastVisit: "2024-01-12"
  }
]

export function RecentPatients() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" />
          Pacientes Recientes
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockPatients.map((patient) => (
            <div key={patient.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex-1">
                <div className="font-medium mb-1">{patient.name}</div>
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Mail className="h-3 w-3" />
                    {patient.email}
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="h-3 w-3" />
                    {patient.phone}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    Última visita: {new Date(patient.lastVisit).toLocaleDateString('es-ES')}
                  </div>
                </div>
              </div>
              <Button size="sm" variant="outline">
                Ver
              </Button>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t">
          <Link href="/pacientes">
            <Button variant="outline" className="w-full">
              Ver todos los pacientes
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}