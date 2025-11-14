import { CheckCircle2, Lock } from "lucide-react"

export default function VotingHeader() {
  return (
    <header className="bg-gradient-to-r from-primary to-accent text-primary-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-primary-foreground flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">E-Vote</h1>
              <p className="text-primary-foreground/90 text-sm">Sistem Pemilihan Digital Terpercaya</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-primary-foreground/20 px-4 py-2 rounded-lg">
            <Lock className="w-4 h-4" />
            <span className="text-sm font-medium">Terenkripsi</span>
          </div>
        </div>
      </div>
    </header>
  )
}
