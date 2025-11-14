"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import { voteController } from "@/lib/controllers/vote-controller"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { TrendingUp, Users } from "lucide-react"
import type { VotingStats } from "@/lib/models/candidate"

export default function UserResultsPage() {
  const [votingStats, setVotingStats] = useState<VotingStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadResults()
    const interval = setInterval(loadResults, 3000)
    return () => clearInterval(interval)
  }, [])

  const loadResults = () => {
    const stats = voteController.getResults()
    setVotingStats(stats)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12 text-center">Loading...</div>
      </div>
    )
  }

  const candidates = votingStats?.candidates || []
  const totalVotes = votingStats?.totalVotes || 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Hasil Pemilihan Sementara</h1>
          <p className="text-muted-foreground">Lihat perolehan suara kandidat secara real-time</p>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Suara</p>
                <p className="text-4xl font-bold text-primary">{totalVotes}</p>
              </div>
              <Users className="w-12 h-12 text-primary opacity-20" />
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Partisipasi</p>
                <p className="text-4xl font-bold text-accent">
                  {totalVotes > 0 ? ((totalVotes / 50000) * 100).toFixed(1) : 0}%
                </p>
              </div>
              <TrendingUp className="w-12 h-12 text-accent opacity-20" />
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm mb-8">
          <h2 className="text-xl font-bold text-foreground mb-6">Perolehan Suara</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={candidates}>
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

        {/* Candidate Rankings */}
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold text-foreground mb-6">Peringkat Kandidat</h2>
          <div className="space-y-3">
            {candidates
              .sort((a, b) => b.votes - a.votes)
              .map((candidate, index) => (
                <div
                  key={candidate.id}
                  className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">{candidate.name}</p>
                    <p className="text-sm text-muted-foreground">{candidate.votes} suara</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{candidate.percentage.toFixed(1)}%</p>
                    <div className="w-24 h-2 bg-border rounded-full overflow-hidden mt-1">
                      <div
                        className="h-full bg-primary transition-all duration-300"
                        style={{ width: `${candidate.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <p className="text-sm text-blue-800">
            Hasil ini diperbarui secara real-time. Data yang ditampilkan adalah sementara hingga pemilihan resmi
            ditutup.
          </p>
        </div>
      </main>
    </div>
  )
}
