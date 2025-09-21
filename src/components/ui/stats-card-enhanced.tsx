"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { LucideIcon } from "lucide-react"
import { motion } from "framer-motion"

interface StatsCardEnhancedProps {
  title: string
  value: string | number
  description?: string
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  change?: string
  action?: {
    label: string
    onClick: () => void
  }
  color?: "blue" | "green" | "red" | "purple" | "orange"
  className?: string
}

const colorVariants = {
  blue: {
    bg: "bg-blue-50",
    icon: "text-blue-600",
    border: "border-blue-200",
    trend: "text-blue-600"
  },
  green: {
    bg: "bg-green-50",
    icon: "text-green-600",
    border: "border-green-200",
    trend: "text-green-600"
  },
  red: {
    bg: "bg-red-50",
    icon: "text-red-600",
    border: "border-red-200",
    trend: "text-red-600"
  },
  purple: {
    bg: "bg-purple-50",
    icon: "text-purple-600",
    border: "border-purple-200",
    trend: "text-purple-600"
  },
  orange: {
    bg: "bg-orange-50",
    icon: "text-orange-600",
    border: "border-orange-200",
    trend: "text-orange-600"
  }
}

export function StatsCardEnhanced({
  title,
  value,
  description,
  icon: Icon,
  trend,
  change,
  action,
  color = "blue",
  className = ""
}: StatsCardEnhancedProps) {
  const colors = colorVariants[color]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={className}
    >
      <Card className="hover:shadow-lg transition-shadow duration-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-gray-700">
            {title}
          </CardTitle>
          <div className={`p-2 rounded-lg ${colors.bg}`}>
            <Icon className={`h-5 w-5 ${colors.icon}`} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-gray-900">
              {value}
            </div>
            
            {description && (
              <p className="text-xs text-gray-500">
                {description}
              </p>
            )}
            
            <div className="flex items-center justify-between">
              {trend && (
                <div className={`flex items-center text-xs ${trend.isPositive ? colors.trend : 'text-red-600'}`}>
                  <span>{trend.isPositive ? '+' : ''}{trend.value}%</span>
                  <span className="ml-1">desde el mes pasado</span>
                </div>
              )}
              
              {change && (
                <Badge variant="outline" className="text-xs">
                  {change}
                </Badge>
              )}
            </div>
            
            {action && (
              <Button
                variant="ghost"
                size="sm"
                onClick={action.onClick}
                className="w-full mt-3 text-xs"
              >
                {action.label}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}