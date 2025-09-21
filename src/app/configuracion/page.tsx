"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Settings,
  Bell,
  Shield,
  Database,
  Palette,
  Users,
  Save,
  RefreshCw,
  Download,
  Upload
} from "lucide-react"
import { motion } from "framer-motion"

interface SystemSettings {
  siteName: string
  siteDescription: string
  adminEmail: string
  timezone: string
  language: string
  dateFormat: string
  timeFormat: string
}

interface NotificationSettings {
  emailNotifications: boolean
  smsNotifications: boolean
  appointmentReminders: boolean
  billingAlerts: boolean
  systemUpdates: boolean
  securityAlerts: boolean
}

interface SecuritySettings {
  twoFactorAuth: boolean
  sessionTimeout: number
  passwordExpiry: number
  maxLoginAttempts: number
  requireStrongPassword: boolean
  logRetention: number
}

export default function ConfigurationPage() {
  const [systemSettings, setSystemSettings] = useState<SystemSettings>({
    siteName: "HospitalSys",
    siteDescription: "Sistema de Gestión Hospitalaria",
    adminEmail: "admin@hospitalsys.com",
    timezone: "America/Lima",
    language: "es",
    dateFormat: "DD/MM/YYYY",
    timeFormat: "24h"
  })

  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    emailNotifications: true,
    smsNotifications: false,
    appointmentReminders: true,
    billingAlerts: true,
    systemUpdates: true,
    securityAlerts: true
  })

  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
    twoFactorAuth: false,
    sessionTimeout: 30,
    passwordExpiry: 90,
    maxLoginAttempts: 5,
    requireStrongPassword: true,
    logRetention: 30
  })

  const [loading, setLoading] = useState(false)

  const handleSystemSettingsSave = async () => {
    setLoading(true)
    try {
      // Simular API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log("System settings saved:", systemSettings)
    } catch (error) {
      console.error("Error saving system settings:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleNotificationSettingsSave = async () => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log("Notification settings saved:", notificationSettings)
    } catch (error) {
      console.error("Error saving notification settings:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSecuritySettingsSave = async () => {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      console.log("Security settings saved:", securitySettings)
    } catch (error) {
      console.error("Error saving security settings:", error)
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
      >
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Configuración</h1>
            <p className="text-gray-600 mt-2">
              Personaliza la configuración del sistema según tus necesidades
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline">
              Versión 1.0.0
            </Badge>
            <Badge variant="secondary">
              <RefreshCw className="h-3 w-3 mr-1" />
              Actualizado
            </Badge>
          </div>
        </div>
      </motion.div>

      {/* Configuration Tabs */}
      <Tabs defaultValue="system" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="system" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Sistema
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Notificaciones
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Seguridad
          </TabsTrigger>
          <TabsTrigger value="data" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            Datos
          </TabsTrigger>
        </TabsList>

        {/* System Settings */}
        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Configuración del Sistema
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="siteName">Nombre del Sistema</Label>
                    <Input
                      id="siteName"
                      value={systemSettings.siteName}
                      onChange={(e) => setSystemSettings(prev => ({
                        ...prev,
                        siteName: e.target.value
                      }))}
                      placeholder="Nombre del sistema"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="siteDescription">Descripción</Label>
                    <Input
                      id="siteDescription"
                      value={systemSettings.siteDescription}
                      onChange={(e) => setSystemSettings(prev => ({
                        ...prev,
                        siteDescription: e.target.value
                      }))}
                      placeholder="Descripción del sistema"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="adminEmail">Email del Administrador</Label>
                    <Input
                      id="adminEmail"
                      type="email"
                      value={systemSettings.adminEmail}
                      onChange={(e) => setSystemSettings(prev => ({
                        ...prev,
                        adminEmail: e.target.value
                      }))}
                      placeholder="admin@ejemplo.com"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="timezone">Zona Horaria</Label>
                    <Select 
                      value={systemSettings.timezone}
                      onValueChange={(value) => setSystemSettings(prev => ({
                        ...prev,
                        timezone: value
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="America/Lima">Lima</SelectItem>
                        <SelectItem value="America/Arequipa">Arequipa</SelectItem>
                        <SelectItem value="America/Cusco">Cusco</SelectItem>
                        <SelectItem value="America/Trujillo">Trujillo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="language">Idioma</Label>
                    <Select 
                      value={systemSettings.language}
                      onValueChange={(value) => setSystemSettings(prev => ({
                        ...prev,
                        language: value
                      }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="es">Español</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="pt">Português</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="dateFormat">Formato de Fecha</Label>
                      <Select 
                        value={systemSettings.dateFormat}
                        onValueChange={(value) => setSystemSettings(prev => ({
                          ...prev,
                          dateFormat: value
                        }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                          <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                          <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="timeFormat">Formato de Hora</Label>
                      <Select 
                        value={systemSettings.timeFormat}
                        onValueChange={(value) => setSystemSettings(prev => ({
                          ...prev,
                          timeFormat: value
                        }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="24h">24 horas</SelectItem>
                          <SelectItem value="12h">12 horas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={handleSystemSettingsSave} disabled={loading}>
                  <Save className="h-4 w-4 mr-2" />
                  {loading ? "Guardando..." : "Guardar Cambios"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Configuración de Notificaciones
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">Notificaciones por Email</Label>
                    <p className="text-sm text-gray-500">Recibir notificaciones importantes por correo electrónico</p>
                  </div>
                  <Switch
                    checked={notificationSettings.emailNotifications}
                    onCheckedChange={(checked) => setNotificationSettings(prev => ({
                      ...prev,
                      emailNotifications: checked
                    }))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">Notificaciones por SMS</Label>
                    <p className="text-sm text-gray-500">Recibir alertas importantes por mensaje de texto</p>
                  </div>
                  <Switch
                    checked={notificationSettings.smsNotifications}
                    onCheckedChange={(checked) => setNotificationSettings(prev => ({
                      ...prev,
                      smsNotifications: checked
                    }))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">Recordatorios de Citas</Label>
                    <p className="text-sm text-gray-500">Enviar recordatorios automáticos para citas médicas</p>
                  </div>
                  <Switch
                    checked={notificationSettings.appointmentReminders}
                    onCheckedChange={(checked) => setNotificationSettings(prev => ({
                      ...prev,
                      appointmentReminders: checked
                    }))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">Alertas de Facturación</Label>
                    <p className="text-sm text-gray-500">Notificar sobre pagos pendientes y facturas</p>
                  </div>
                  <Switch
                    checked={notificationSettings.billingAlerts}
                    onCheckedChange={(checked) => setNotificationSettings(prev => ({
                      ...prev,
                      billingAlerts: checked
                    }))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">Actualizaciones del Sistema</Label>
                    <p className="text-sm text-gray-500">Notificar sobre actualizaciones y mantenimiento</p>
                  </div>
                  <Switch
                    checked={notificationSettings.systemUpdates}
                    onCheckedChange={(checked) => setNotificationSettings(prev => ({
                      ...prev,
                      systemUpdates: checked
                    }))}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-medium">Alertas de Seguridad</Label>
                    <p className="text-sm text-gray-500">Notificar sobre eventos de seguridad importantes</p>
                  </div>
                  <Switch
                    checked={notificationSettings.securityAlerts}
                    onCheckedChange={(checked) => setNotificationSettings(prev => ({
                      ...prev,
                      securityAlerts: checked
                    }))}
                  />
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={handleNotificationSettingsSave} disabled={loading}>
                  <Save className="h-4 w-4 mr-2" />
                  {loading ? "Guardando..." : "Guardar Cambios"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Configuración de Seguridad
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-medium">Autenticación de Dos Factores</Label>
                      <p className="text-sm text-gray-500">Requerir 2FA para todos los usuarios</p>
                    </div>
                    <Switch
                      checked={securitySettings.twoFactorAuth}
                      onCheckedChange={(checked) => setSecuritySettings(prev => ({
                        ...prev,
                        twoFactorAuth: checked
                      }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="sessionTimeout">Tiempo de Espera de Sesión (minutos)</Label>
                    <Input
                      id="sessionTimeout"
                      type="number"
                      value={securitySettings.sessionTimeout}
                      onChange={(e) => setSecuritySettings(prev => ({
                        ...prev,
                        sessionTimeout: parseInt(e.target.value)
                      }))}
                      min="5"
                      max="240"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="passwordExpiry">Expiración de Contraseña (días)</Label>
                    <Input
                      id="passwordExpiry"
                      type="number"
                      value={securitySettings.passwordExpiry}
                      onChange={(e) => setSecuritySettings(prev => ({
                        ...prev,
                        passwordExpiry: parseInt(e.target.value)
                      }))}
                      min="30"
                      max="365"
                    />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="maxLoginAttempts">Máximo de Intentos de Login</Label>
                    <Input
                      id="maxLoginAttempts"
                      type="number"
                      value={securitySettings.maxLoginAttempts}
                      onChange={(e) => setSecuritySettings(prev => ({
                        ...prev,
                        maxLoginAttempts: parseInt(e.target.value)
                      }))}
                      min="3"
                      max="10"
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-base font-medium">Requerir Contraseña Fuerte</Label>
                      <p className="text-sm text-gray-500">Exigir contraseñas con caracteres especiales</p>
                    </div>
                    <Switch
                      checked={securitySettings.requireStrongPassword}
                      onCheckedChange={(checked) => setSecuritySettings(prev => ({
                        ...prev,
                        requireStrongPassword: checked
                      }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="logRetention">Retención de Logs (días)</Label>
                    <Input
                      id="logRetention"
                      type="number"
                      value={securitySettings.logRetention}
                      onChange={(e) => setSecuritySettings(prev => ({
                        ...prev,
                        logRetention: parseInt(e.target.value)
                      }))}
                      min="7"
                      max="365"
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <Button onClick={handleSecuritySettingsSave} disabled={loading}>
                  <Save className="h-4 w-4 mr-2" />
                  {loading ? "Guardando..." : "Guardar Cambios"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Management */}
        <TabsContent value="data">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5" />
                  Respaldo de Datos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Último Respaldo</span>
                    <Badge variant="secondary">Hace 2 horas</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Próximo Respaldo</span>
                    <Badge variant="outline">En 22 horas</Badge>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Button className="w-full" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Descargar Respaldo Manual
                  </Button>
                  <Button className="w-full">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Realizar Respaldo Ahora
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Importación de Datos
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">
                  Importa pacientes, citas o historiales desde archivos CSV o Excel
                </p>
                
                <div className="space-y-2">
                  <Button className="w-full" variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    Importar Pacientes
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Palette className="h-4 w-4 mr-2" />
                    Importar Citas
                  </Button>
                  <Button className="w-full" variant="outline">
                    <Database className="h-4 w-4 mr-2" />
                    Importar Historiales
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}