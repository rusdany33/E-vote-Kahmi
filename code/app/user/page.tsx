"use client"

import { useState } from "react"
import { CheckCircle2, Lock } from "lucide-react"
import { voteController } from "@/lib/controllers/vote-controller"
import VotingInterface from "@/components/voting-interface"
import VotingHeader from "@/components/voting-header"
import VotingStats from "@/components/voting-stats"

export default function UserVotingPage() {
  const [hasVoted, setHasVoted] = useState(false)
  const [selectedCandidate, setSelectedCandidate] = useState<number | null>(null)

  const handleVoteSubmit = (candidateId: number) => {
    try {
      const result = voteController.submitVote(candidateId)
      setSelectedCandidate(candidateId)
      setHasVoted(true)

      // Reset after 5 seconds
      setTimeout(() => {
        setHasVoted(false)
        setSelectedCandidate(null)
      }, 5000)
    } catch (error) {
      console.error("Error submitting vote:", error)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      {/* Header */}
      <VotingHeader />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Side - Voting Interface */}
          <div className="lg:col-span-2">
            <div className="animate-slide-up">
              <VotingInterface onVoteSubmit={handleVoteSubmit} hasVoted={hasVoted} />
            </div>
          </div>

          {/* Right Side - Stats and Info */}
          <div className="space-y-6">
            <VotingStats />

            {/* Info Card */}
            <div className="bg-card border border-border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              <h3 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5" />
                Keamanan Data
              </h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                  <span>Enkripsi end-to-end untuk semua data</span>
                </li>
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                  <span>Verifikasi identitas berlapis</span>
                </li>
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                  <span>Audit trail yang transparan</span>
                </li>
              </ul>
            </div>

            {/* Status Card */}
            {hasVoted && selectedCandidate && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 shadow-lg animate-scale-in">
                <div className="flex items-center gap-3 mb-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                  <h4 className="font-semibold text-green-900">Suara Tercatat!</h4>
                </div>
                <p className="text-sm text-green-700">
                  Terima kasih telah berpartisipasi dalam pemilihan ini. Suara Anda telah berhasil tercatat.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
