"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Calendar,
  Clock,
  User,
  FileText,
  CreditCard,
  Bell,
  CheckCircle,
  AlertCircle,
  Info
} from "lucide-react"
import { motion } from "framer-motion"

interface ActivityItem {
  id: string
  type: "appointment" | "patient" | "record" | "invoice" | "system"
  title: string
  description: string
  user: string
  timestamp: string
  status?: "success" | "warning" | "error" | "info"
  action?: {
    label: string
    onClick: () => void
  }
}

interface ActivityFeedProps {
  activities: ActivityItem[]
  maxItems?: number
  className?: string
}

const getActivityIcon = (type: ActivityItem["type"]) => {
  switch (type) {
    case "appointment":
      return Calendar
    case "patient":
      return User
    case "record":
      return FileText
    case "invoice":
      return CreditCard
    case "system":
      return Bell
    default:
      return Info
  }
}

const getStatusIcon = (status?: ActivityItem["status"]) => {
  switch (status) {
    case "success":
      return CheckCircle
    case "warning":
      return AlertCircle
    case "error":
      return AlertCircle
    case "info":
      return Info
    default:
      return null
  }
}

const getStatusColor = (status?: ActivityItem["status"]) => {
  switch (status) {
    case "success":
      return "text-green-600 bg-green-100"
    case "warning":
      return "text-yellow-600 bg-yellow-100"
    case "error":
      return "text-red-600 bg-red-100"
    case "info":
      return "text-blue-600 bg-blue-100"
    default:
      return ""
  }
}

const getTypeColor = (type: ActivityItem["type"]) => {
  switch (type) {
    case "appointment":
      return "bg-blue-100 text-blue-700"
    case "patient":
      return "bg-green-100 text-green-700"
    case "record":
      return "bg-purple-100 text-purple-700"
    case "invoice":
      return "bg-orange-100 text-orange-700"
    case "system":
      return "bg-gray-100 text-gray-700"
    default:
      return "bg-gray-100 text-gray-700"
  }
}

export function ActivityFeed({ activities, maxItems = 10, className = "" }: ActivityFeedProps) {
  const displayActivities = activities.slice(0, maxItems)

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 1) return "Ahora mismo"
    if (diffInMinutes < 60) return `Hace ${diffInMinutes} min`
    
    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `Hace ${diffInHours} h`
    
    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `Hace ${diffInDays} d`
    
    return date.toLocaleDateString('es-ES')
  }

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Actividad Reciente
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {displayActivities.map((activity, index) => {
            const Icon = getActivityIcon(activity.type)
            const StatusIcon = getStatusIcon(activity.status)
            
            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-gray-50 transition-colors"
              >
                <div className="flex-shrink-0">
                  <div className={`p-2 rounded-lg ${getTypeColor(activity.type)}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-gray-900">
                      {activity.title}
                    </h4>
                    <div className="flex items-center space-x-2">
                      {StatusIcon && (
                        <div className={`p-1 rounded-full ${getStatusColor(activity.status)}`}>
                          <StatusIcon className="h-3 w-3" />
                        </div>
                      )}
                      <span className="text-xs text-gray-500">
                        {formatTimestamp(activity.timestamp)}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mt-1">
                    {activity.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs">
                          {activity.user.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs text-gray-500">
                        {activity.user}
                      </span>
                    </div>
                    
                    {activity.action && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={activity.action.onClick}
                        className="text-xs h-6"
                      >
                        {activity.action.label}
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
        
        {activities.length > maxItems && (
          <div className="mt-4 pt-4 border-t">
            <Button variant="outline" className="w-full">
              Ver toda la actividad
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}