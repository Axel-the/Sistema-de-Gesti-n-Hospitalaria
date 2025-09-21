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
  Download,
  CreditCard,
  Receipt,
  DollarSign,
  TrendingUp,
  AlertCircle
} from "lucide-react"

interface InvoiceItem {
  id: string
  serviceName: string
  quantity: number
  price: number
  subtotal: number
}

interface Invoice {
  id: string
  patientName: string
  date: string
  total: number
  status: "PENDING" | "PAID" | "CANCELLED" | "REFUNDED"
  paymentMethod?: string
  items: InvoiceItem[]
  notes?: string
}

const mockInvoices: Invoice[] = [
  {
    id: "1",
    patientName: "María Fernández Quispe",
    date: "2024-01-15",
    total: 450.00,
    status: "PAID",
    paymentMethod: "Tarjeta de Crédito",
    items: [
      { id: "1", serviceName: "Consulta General", quantity: 1, price: 180.00, subtotal: 180.00 },
      { id: "2", serviceName: "Análisis de Sangre", quantity: 1, price: 120.00, subtotal: 120.00 },
      { id: "3", serviceName: "Electrocardiograma", quantity: 1, price: 150.00, subtotal: 150.00 }
    ],
    notes: "Pago completado exitosamente"
  },
  {
    id: "2",
    patientName: "Juan Carlos García",
    date: "2024-01-14",
    total: 320.00,
    status: "PENDING",
    items: [
      { id: "1", serviceName: "Consulta Cardiológica", quantity: 1, price: 220.00, subtotal: 220.00 },
      { id: "2", serviceName: "Prueba de Esfuerzo", quantity: 1, price: 100.00, subtotal: 100.00 }
    ]
  },
  {
    id: "3",
    patientName: "Rosa López Mendoza",
    date: "2024-01-13",
    total: 680.00,
    status: "PAID",
    paymentMethod: "Transferencia Bancaria",
    items: [
      { id: "1", serviceName: "Control Prenatal", quantity: 1, price: 200.00, subtotal: 200.00 },
      { id: "2", serviceName: "Ultrasonido", quantity: 1, price: 280.00, subtotal: 280.00 },
      { id: "3", serviceName: "Análisis de Orina", quantity: 1, price: 80.00, subtotal: 80.00 },
      { id: "4", serviceName: "Vacunas", quantity: 2, price: 60.00, subtotal: 120.00 }
    ]
  },
  {
    id: "4",
    patientName: "Miguel Torres",
    date: "2024-01-12",
    total: 285.00,
    status: "CANCELLED",
    items: [
      { id: "1", serviceName: "Consulta de Diabetes", quantity: 1, price: 180.00, subtotal: 180.00 },
      { id: "2", serviceName: "Hemoglobina Glicosilada", quantity: 1, price: 105.00, subtotal: 105.00 }
    ],
    notes: "Factura cancelada por solicitud del paciente"
  }
]

const getStatusColor = (status: Invoice["status"]) => {
  switch (status) {
    case "PAID":
      return "bg-green-100 text-green-800"
    case "PENDING":
      return "bg-yellow-100 text-yellow-800"
    case "CANCELLED":
      return "bg-red-100 text-red-800"
    case "REFUNDED":
      return "bg-blue-100 text-blue-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

const getStatusText = (status: Invoice["status"]) => {
  switch (status) {
    case "PAID":
      return "Pagada"
    case "PENDING":
      return "Pendiente"
    case "CANCELLED":
      return "Cancelada"
    case "REFUNDED":
      return "Reembolsada"
    default:
      return status
  }
}

export default function BillingPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices)

  const filteredInvoices = invoices.filter(invoice =>
    invoice.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    invoice.id.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalRevenue = invoices
    .filter(inv => inv.status === "PAID")
    .reduce((sum, inv) => sum + inv.total, 0)

  const pendingRevenue = invoices
    .filter(inv => inv.status === "PENDING")
    .reduce((sum, inv) => sum + inv.total, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Facturación</h1>
          <p className="text-gray-600 mt-2">
            Gestiona las facturas, pagos y reportes financieros
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nueva Factura
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Crear Nueva Factura</DialogTitle>
              <DialogDescription>
                Complete el formulario para generar una nueva factura.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <Tabs defaultValue="basic" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="basic">Básico</TabsTrigger>
                  <TabsTrigger value="services">Servicios</TabsTrigger>
                  <TabsTrigger value="payment">Pago</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basic" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Paciente</label>
                      <select className="w-full p-2 border rounded-md">
                        <option value="">Seleccionar paciente...</option>
                        <option value="1">María Fernández Quispe</option>
                        <option value="2">Juan Carlos García</option>
                        <option value="3">Rosa López Mendoza</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Fecha</label>
                      <Input type="date" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Notas</label>
                    <textarea 
                      className="w-full p-2 border rounded-md" 
                      rows={3}
                      placeholder="Notas adicionales sobre la factura..."
                    />
                  </div>
                </TabsContent>
                
                <TabsContent value="services" className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Agregar Servicios</label>
                    <div className="space-y-2">
                      <div className="grid grid-cols-12 gap-2 text-sm font-medium text-gray-700 p-2 bg-gray-50 rounded">
                        <div className="col-span-6">Servicio</div>
                        <div className="col-span-2">Cant.</div>
                        <div className="col-span-2">Precio</div>
                        <div className="col-span-2">Total</div>
                      </div>
                      <div className="grid grid-cols-12 gap-2">
                        <select className="col-span-6 p-2 border rounded">
                          <option>Consulta General</option>
                          <option>Análisis de Sangre</option>
                          <option>Electrocardiograma</option>
                        </select>
                        <Input type="number" defaultValue="1" className="col-span-2" />
                        <Input type="number" defaultValue="180" className="col-span-2" />
                        <div className="col-span-2 p-2 border bg-gray-50 rounded">S/ 180</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="mt-2">
                      + Agregar otro servicio
                    </Button>
                  </div>
                </TabsContent>
                
                <TabsContent value="payment" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Método de Pago</label>
                      <select className="w-full p-2 border rounded-md">
                        <option value="">Seleccionar método...</option>
                        <option value="cash">Efectivo</option>
                        <option value="card">Tarjeta de Crédito</option>
                        <option value="transfer">Transferencia Bancaria</option>
                        <option value="check">Cheque</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Estado</label>
                      <select className="w-full p-2 border rounded-md">
                        <option value="PENDING">Pendiente</option>
                        <option value="PAID">Pagada</option>
                      </select>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center text-lg font-semibold">
                      <span>Total:</span>
                      <span>S/ 180.00</span>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
              
              <div className="flex justify-end space-x-2 pt-4">
                <Button variant="outline">Cancelar</Button>
                <Button>Generar Factura</Button>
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
            placeholder="Buscar facturas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Badge variant="secondary">
            Total: {invoices.length}
          </Badge>
          <Badge variant="outline">
            Pagadas: {invoices.filter(i => i.status === "PAID").length}
          </Badge>
          <Badge variant="outline">
            Pendientes: {invoices.filter(i => i.status === "PENDING").length}
          </Badge>
        </div>
      </div>

      {/* Revenue Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-green-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">S/ {totalRevenue.toLocaleString('es-PE')}</div>
                <div className="text-sm text-gray-600">Ingresos Totales</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <AlertCircle className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">S/ {pendingRevenue.toLocaleString('es-PE')}</div>
                <div className="text-sm text-gray-600">Por Cobrar</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {invoices.filter(i => i.status === "PAID").length}
                </div>
                <div className="text-sm text-gray-600">Facturas Pagadas</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Receipt className="h-5 w-5" />
            Facturas Recientes
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>N° Factura</TableHead>
                  <TableHead>Paciente</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Servicios</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="w-[100px]">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>
                      <div className="font-medium">#{invoice.id}</div>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium">{invoice.patientName}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {new Date(invoice.date).toLocaleDateString('es-PE')}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {invoice.items.length} servicio{invoice.items.length !== 1 ? 's' : ''}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="font-semibold">
                        S/ {invoice.total.toLocaleString('es-PE')}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(invoice.status)}>
                        {getStatusText(invoice.status)}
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
                            <Download className="h-4 w-4 mr-2" />
                            Descargar PDF
                          </DropdownMenuItem>
                          {invoice.status === "PENDING" && (
                            <>
                              <DropdownMenuItem>
                                <CreditCard className="h-4 w-4 mr-2" />
                                Registrar Pago
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                            </>
                          )}
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            Editar
                          </DropdownMenuItem>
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
    </div>
  )
}