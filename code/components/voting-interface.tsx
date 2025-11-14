"use client"

import { useState } from "react"
import { Heart, ThumbsUp } from "lucide-react"
import Image from "next/image"

interface Candidate {
  id: number
  name: string
  party: string
  description: string
  visionMission: {
    vision: string
    mission: string
  }
  color: string
  votes: number
  photo: string
}

const CANDIDATES: Candidate[] = [
  {
    id: 1,
    name: "Pemimpin Hijau",
    party: "Partai Progresif",
    description: "Fokus pada pembangunan berkelanjutan dan inovasi",
    visionMission: {
      vision: "Membangun masa depan yang berkelanjutan dan hijau untuk generasi mendatang",
      mission: "Memprioritaskan inovasi teknologi ramah lingkungan dan pemberdayaan masyarakat lokal",
    },
    color: "from-green-400 to-green-600",
    votes: 1243,
    photo: "/professional-candidate-photo-green.jpg",
  },
  {
    id: 2,
    name: "Pemimpin Visioner",
    party: "Partai Maju",
    description: "Komitmen terhadap kemajuan ekonomi dan sosial",
    visionMission: {
      vision: "Mewujudkan ekonomi yang inklusif dan bermartabat bagi semua lapisan masyarakat",
      mission: "Meningkatkan kesejahteraan ekonomi melalui investasi pendidikan dan infrastruktur",
    },
    color: "from-emerald-400 to-emerald-600",
    votes: 987,
    photo: "/professional-candidate-photo-emerald.jpg",
  },
  {
    id: 3,
    name: "Pemimpin Terpercaya",
    party: "Partai Harmoni",
    description: "Keseimbangan antara tradisi dan modernitas",
    visionMission: {
      vision: "Menciptakan harmoni sosial dengan menghormati nilai tradisional dan pelayanan modern",
      mission: "Memperkuat kohesi masyarakat melalui pelayanan publik yang transparan dan akuntabel",
    },
    color: "from-teal-400 to-teal-600",
    votes: 856,
    photo: "/professional-candidate-photo-teal.jpg",
  },
]

interface VotingInterfaceProps {
  onVoteSubmit: (candidateId: number) => void
  hasVoted: boolean
}

export default function VotingInterface({ onVoteSubmit, hasVoted }: VotingInterfaceProps) {
  const [hoveredId, setHoveredId] = useState<number | null>(null)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const [confirmationCandidate, setConfirmationCandidate] = useState<Candidate | null>(null)

  const handleVoteClick = (candidate: Candidate) => {
    setConfirmationCandidate(candidate)
  }

  const handleConfirmVote = (candidateId: number) => {
    setSelectedId(candidateId)
    onVoteSubmit(candidateId)
    setConfirmationCandidate(null)
  }

  const handleCancelVote = () => {
    setConfirmationCandidate(null)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Pilih Pemimpin Anda</h2>
        <p className="text-muted-foreground">
          Pilih satu kandidat di bawah ini. Suara Anda akan tercatat dengan aman dan terjaga kerahasiaannya.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CANDIDATES.map((candidate) => (
          <div
            key={candidate.id}
            onMouseEnter={() => setHoveredId(candidate.id)}
            onMouseLeave={() => setHoveredId(null)}
            className={`group relative overflow-hidden rounded-2xl border-2 cursor-pointer transition-all duration-300 flex flex-col ${
              selectedId === candidate.id
                ? "border-primary shadow-lg scale-105"
                : hoveredId === candidate.id
                  ? "border-accent shadow-md scale-102"
                  : "border-border hover:border-accent/50"
            }`}
          >
            {/* Background Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-r ${candidate.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
            />

            <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-50 overflow-hidden">
              <Image
                src={candidate.photo || "/placeholder.svg"}
                alt={candidate.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />
              {/* Candidate Number Badge */}
              <div
                className={`absolute top-3 left-3 w-12 h-12 rounded-full bg-gradient-to-br ${candidate.color} flex items-center justify-center border-3 border-white shadow-lg`}
              >
                <span className="text-lg font-bold text-white">{candidate.id}</span>
              </div>

              {/* Selection Indicator */}
              {selectedId === candidate.id && (
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-primary border-2 border-white flex items-center justify-center shadow-lg animate-pulse">
                  <Heart className="w-5 h-5 fill-white text-white" />
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="relative p-5 flex-1 flex flex-col">
              {/* Candidate Name and Party */}
              <div className="mb-3">
                <h3 className="text-lg font-bold text-foreground">{candidate.name}</h3>
                <p className="text-xs text-primary font-semibold">{candidate.party}</p>
              </div>

              {/* Description */}
              <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{candidate.description}</p>

              <div
                className={`bg-secondary/50 rounded-lg p-3 mb-4 border border-border/50 transition-all duration-300 ${expandedId === candidate.id ? "max-h-48" : "max-h-0 overflow-hidden"}`}
              >
                <div className="space-y-2">
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1">Visi:</p>
                    <p className="text-xs text-muted-foreground">{candidate.visionMission.vision}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1">Misi:</p>
                    <p className="text-xs text-muted-foreground">{candidate.visionMission.mission}</p>
                  </div>
                </div>
              </div>

              {/* Info Toggle Button */}
              <button
                onClick={() => setExpandedId(expandedId === candidate.id ? null : candidate.id)}
                className="text-xs font-semibold text-primary hover:text-accent transition-colors mb-4"
              >
                {expandedId === candidate.id ? "Sembunyikan Visi & Misi" : "Lihat Visi & Misi"}
              </button>

              {/* Progress Bar */}
              <div className="w-full h-1.5 bg-border rounded-full overflow-hidden mb-3">
                <div
                  className={`h-full bg-gradient-to-r ${candidate.color} transition-all duration-500`}
                  style={{ width: `${(candidate.votes / 1500) * 100}%` }}
                />
              </div>

              {/* Vote Count and Button */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted-foreground">{candidate.votes} suara</span>

                <button
                  onClick={() => handleVoteClick(candidate)}
                  disabled={hasVoted}
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 font-semibold text-white ${
                    selectedId === candidate.id
                      ? "bg-primary shadow-lg scale-110"
                      : hoveredId === candidate.id
                        ? "bg-accent scale-105"
                        : "bg-muted hover:bg-accent"
                  } ${hasVoted && selectedId !== candidate.id ? "opacity-50" : ""} ${
                    hasVoted ? "cursor-not-allowed" : "cursor-pointer hover:shadow-lg"
                  }`}
                >
                  {selectedId === candidate.id ? (
                    <Heart className="w-5 h-5 fill-current" />
                  ) : (
                    <ThumbsUp className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Instructions */}
      <div className="bg-secondary border border-border rounded-xl p-4 mt-6">
        <p className="text-sm text-foreground">
          <span className="font-semibold">Tip:</span> Klik "Lihat Visi & Misi" untuk melihat detail program kandidat,
          lalu klik tombol suara untuk memberikan suara Anda.
        </p>
      </div>

      {confirmationCandidate && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-slide-up">
            {/* Header dengan Gradient */}
            <div className={`bg-gradient-to-r ${confirmationCandidate.color} p-6 text-white`}>
              <h3 className="text-2xl font-bold">Konfirmasi Suara Anda</h3>
              <p className="text-white/80 text-sm mt-1">Pastikan Anda memilih kandidat yang tepat</p>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              {/* Candidate Info */}
              <div className="bg-secondary/50 rounded-lg p-4 border border-border/50">
                <div className="flex gap-4">
                  {/* Photo */}
                  <div className="w-20 h-24 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                    <Image
                      src={confirmationCandidate.photo || "/placeholder.svg"}
                      alt={confirmationCandidate.name}
                      width={80}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-lg font-bold text-white bg-gradient-to-br ${confirmationCandidate.color} w-6 h-6 rounded-full flex items-center justify-center`}
                      >
                        {confirmationCandidate.id}
                      </span>
                      <h4 className="text-lg font-bold text-foreground">{confirmationCandidate.name}</h4>
                    </div>
                    <p className="text-sm font-semibold text-primary mb-2">{confirmationCandidate.party}</p>
                    <p className="text-xs text-muted-foreground">{confirmationCandidate.description}</p>
                  </div>
                </div>
              </div>

              {/* Warning Message */}
              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3">
                <p className="text-sm text-amber-800 dark:text-amber-100">
                  Suara Anda tidak dapat diubah setelah dikonfirmasi. Pastikan Anda yakin dengan pilihan ini.
                </p>
              </div>

              {/* Confirmation Question */}
              <div className="text-center py-2">
                <p className="text-foreground font-semibold">
                  Apakah Anda yakin ingin memberikan suara untuk{" "}
                  <span className="text-primary">{confirmationCandidate.name}</span>?
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-secondary/30 px-6 py-4 flex gap-3">
              <button
                onClick={handleCancelVote}
                className="flex-1 px-4 py-2.5 rounded-lg border border-border bg-white dark:bg-slate-800 text-foreground font-semibold hover:bg-secondary transition-colors duration-200"
              >
                Batal
              </button>
              <button
                onClick={() => handleConfirmVote(confirmationCandidate.id)}
                className={`flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r ${confirmationCandidate.color} text-white font-semibold hover:shadow-lg transition-all duration-200 scale-100 hover:scale-105`}
              >
                Yakin, Pilih Kandidat Ini
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
