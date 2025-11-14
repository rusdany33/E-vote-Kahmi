"use client"

import { BarChart3, Users, TrendingUp, Clock } from "lucide-react"

export default function VotingStats() {
  const stats = [
    {
      label: "Total Pemilih",
      value: "45,230",
      icon: Users,
      color: "text-primary",
    },
    {
      label: "Suara Masuk",
      value: "3,862",
      icon: BarChart3,
      color: "text-accent",
    },
    {
      label: "Partisipasi",
      value: "8.5%",
      icon: TrendingUp,
      color: "text-primary",
    },
    {
      label: "Waktu Tersisa",
      value: "2d 4h",
      icon: Clock,
      color: "text-accent",
    },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-foreground">Statistik Real-Time</h3>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div
              key={idx}
              className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-start justify-between mb-2">
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
