"use client"

import { useState, useEffect } from "react"
import Navigation from "@/components/navigation"
import { voteController } from "@/lib/controllers/vote-controller"
import { Download, RefreshCw } from "lucide-react"
import type { VotingStats } from "@/lib/models/candidate"

export default function ResultsPage() {
  const [votingStats, setVotingStats] = useState<VotingStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadResults()
    const interval = setInterval(loadResults, 2000)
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
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    )
  }

  const totalVotes = votingStats?.totalVotes || 0
  const candidates = votingStats?.candidates || []

  return (
    <div className="min-h-screen bg-linear-to-br from-background via-secondary to-background">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Hasil Pemilihan</h1>
            <p className="text-muted-foreground">Laporan komprehensif hasil perolehan suara</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg hover:bg-secondary transition-colors">
              <RefreshCw className="w-4 h-4" />
              Segarkan
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
              <Download className="w-4 h-4" />
              Unduh Laporan
            </button>
          </div>
        </div>

        {/* Results Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {candidates.map((candidate) => (
            <div
              key={candidate.id}
              className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-bold text-foreground">{candidate.name}</h3>
                  <span className="text-2xl font-bold text-primary">#{candidate.id}</span>
                </div>
                <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                  <div
                    className="h-full bg-linear-to-r from-primary to-accent transition-all duration-300"
                    style={{ width: `${candidate.percentage}%` }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Perolehan Suara</span>
                  <span className="text-2xl font-bold text-primary">{candidate.votes}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Persentase</span>
                  <span className="text-xl font-semibold text-accent">{candidate.percentage.toFixed(2)}%</span>
                </div>
                <div className="pt-3 border-t border-border flex gap-2">
                  <button className="flex-1 px-3 py-2 text-sm bg-secondary hover:bg-secondary/80 rounded-lg transition-colors font-medium">
                    Detail
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <div className="mt-8 bg-card border border-border rounded-xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-foreground mb-6">Ringkasan Hasil</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-muted-foreground mb-2">Total Suara Tercatat</p>
              <p className="text-4xl font-bold text-primary">{totalVotes}</p>
            </div>
            <div className="text-center">
              <p className="text-muted-foreground mb-2">Kandidat Terdepan</p>
              <p className="text-2xl font-bold text-foreground">
                {candidates.length > 0
                  ? candidates.reduce((prev, current) => (prev.votes > current.votes ? prev : current)).name
                  : "N/A"}
              </p>
            </div>
            <div className="text-center">
              <p className="text-muted-foreground mb-2">Margin Kemenangan</p>
              <p className="text-2xl font-bold text-accent">
                {candidates.length >= 2
                  ? Math.abs(
                    candidates
                      .sort((a, b) => b.votes - a.votes)
                      .slice(0, 2)
                      .reduce((acc, cur) => acc - cur.votes, 0) // ✅ acc dimulai dari number
                  )
                  : 0}

              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
