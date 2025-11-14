"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { voteController } from "@/lib/controllers/vote-controller"
import { Users, Vote, TrendingUp, Activity } from "lucide-react"
import type { VotingStats } from "@/lib/models/candidate"

export default function AdminDashboard() {
  const [votingStats, setVotingStats] = useState<VotingStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch initial data
    const stats = voteController.getResults()
    setVotingStats(stats)
    setLoading(false)

    // Set up polling for real-time updates every 2 seconds
    const interval = setInterval(() => {
      const updatedStats = voteController.getResults()
      setVotingStats(updatedStats)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const COLORS = ["#22c55e", "#10b981", "#14b8a6"]

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    )
  }

  const chartData = votingStats?.candidates || []
  const totalVotes = votingStats?.totalVotes || 0

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-secondary to-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard Admin</h1>
          <p className="text-muted-foreground">Monitor pemilihan secara real-time</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Suara</p>
                <p className="text-3xl font-bold text-foreground">{totalVotes}</p>
              </div>
              <Vote className="w-8 h-8 text-primary opacity-50" />
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Pemilih Aktif</p>
                <p className="text-3xl font-bold text-foreground">{totalVotes}</p>
              </div>
              <Users className="w-8 h-8 text-accent opacity-50" />
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Partisipasi</p>
                <p className="text-3xl font-bold text-foreground">
                  {totalVotes > 0 ? ((totalVotes / 50000) * 100).toFixed(1) : 0}%
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600 opacity-50" />
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Status Sistem</p>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  <p className="font-semibold text-green-600">Aktif</p>
                </div>
              </div>
              <Activity className="w-8 h-8 text-green-600 opacity-50" />
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Bar Chart */}
          <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-foreground mb-6">Perolehan Suara Kandidat</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="name" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip
                  contentStyle={{ backgroundColor: "var(--color-card)", border: "1px solid var(--color-border)" }}
                />
                <Bar dataKey="votes" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold text-foreground mb-6">Distribusi Suara</h2>
            <ResponsiveContainer width="100%" height={300}>
  <PieChart>
    <Pie
      data={chartData}
      cx="50%"
      cy="50%"
      labelLine={false}
      label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`}
      outerRadius={80}
      fill="#8884d8"
      dataKey="votes"
    >
      {chartData.map((entry, index) => (
        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
      ))}
    </Pie> {/* ✅ jangan lupa penutupnya */}
    <Tooltip />
  </PieChart>
</ResponsiveContainer>

          </div>
        </div>

        {/* Candidates Results Table */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-foreground mb-6">Detail Perolehan Suara</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground">Kandidat</th>
                  <th className="text-center py-3 px-4 font-semibold text-foreground">Suara</th>
                  <th className="text-center py-3 px-4 font-semibold text-foreground">Persentase</th>
                  <th className="text-center py-3 px-4 font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {chartData.map((candidate) => (
                  <tr key={candidate.id} className="border-b border-border hover:bg-secondary/50 transition-colors">
                    <td className="py-4 px-4 font-medium text-foreground">{candidate.name}</td>
                    <td className="py-4 px-4 text-center">
                      <span className="font-bold text-primary">{candidate.votes}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-32 h-2 bg-border rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary transition-all duration-300"
                            style={{ width: `${candidate.percentage}%` }}
                          />
                        </div>
                        <span className="text-muted-foreground text-xs w-8 text-right">
                          {candidate.percentage.toFixed(1)}%
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-600" />
                        Aktif
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="mt-8 bg-amber-50 border border-amber-200 rounded-xl p-6 flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-amber-900 mb-1">Tindakan Admin</h3>
            <p className="text-sm text-amber-800">Kelola pemilihan dengan fitur admin di bawah ini</p>
          </div>
          <button className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium text-sm">
            Reset Pemilihan
          </button>
        </div>
      </main>
    </div>
  )
}
