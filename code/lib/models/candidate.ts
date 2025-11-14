export interface Candidate {
  id: number
  name: string
  party: string
  photo: string
  visi: string
  misi: string[]
  votes?: number
}

export interface Vote {
  id: string
  candidateId: number
  timestamp: number
  verified: boolean
}

export interface VotingStats {
  totalVotes: number
  totalVoters: number
  candidates: Array<{
    id: number
    name: string
    votes: number
    percentage: number
  }>
  timestamp: number
}

// Mock data for candidates
export const candidatesData: Candidate[] = [
  {
    id: 1,
    name: "Ahmad Wijaya",
    party: "Partai Maju Jaya",
    photo: "/professional-candidate-photo-green.jpg",
    visi: "Membangun Indonesia yang Adil, Sejahtera, dan Berkelanjutan",
    misi: [
      "Meningkatkan kesejahteraan rakyat melalui program pendidikan berkualitas",
      "Memperkuat ekonomi lokal dengan memberdayakan UMKM",
      "Menjaga kelestarian lingkungan untuk generasi mendatang",
      "Meningkatkan infrastruktur dan konektivitas digital",
    ],
    votes: 0,
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    party: "Partai Bersatu Merdeka",
    photo: "/professional-candidate-photo-emerald.jpg",
    visi: "Memimpin dengan Transparansi, Integritas, dan Inovasi",
    misi: [
      "Memberantas korupsi melalui sistem pengawasan yang ketat",
      "Meningkatkan kualitas pelayanan publik untuk seluruh rakyat",
      "Mendorong inovasi teknologi di sektor publik",
      "Memprioritaskan kesehatan dan pendidikan untuk semua",
    ],
    votes: 0,
  },
  {
    id: 3,
    name: "Bambang Sutrisno",
    party: "Partai Rakyat Sejahtera",
    photo: "/professional-candidate-photo-teal.jpg",
    visi: "Indonesia Kuat, Rakyat Sejahtera, Masa Depan Cerah",
    misi: [
      "Menciptakan lapangan kerja baru untuk mengurangi pengangguran",
      "Memperkuat pertanian dan industri untuk pertumbuhan ekonomi",
      "Meningkatkan kesejahteraan petani dan nelayan",
      "Membangun infrastruktur yang mendukung mobilitas ekonomi",
    ],
    votes: 0,
  },
]
