"use client"

import Link from "next/link"
import { Vote, BarChart3, Lock, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-accent text-primary-foreground sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary-foreground flex items-center justify-center">
              <Vote className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-2xl font-bold">E-Vote System</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-foreground mb-4">Sistem Pemilihan Digital Terpercaya</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Platform e-voting yang aman, transparan, dan mudah digunakan untuk pemilihan digital modern
          </p>
        </div>

        {/* Route Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {/* User Card */}
          <Link href="/user">
            <div className="bg-card border-2 border-border rounded-2xl p-8 hover:border-primary hover:shadow-lg transition-all duration-300 cursor-pointer group h-full">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Vote className="w-8 h-8 text-primary-foreground" />
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-2">Mode Pemilih</h3>
              <p className="text-muted-foreground mb-6">
                Masuk sebagai pemilih untuk memberikan suara Anda kepada kandidat pilihan
              </p>

              <ul className="space-y-2 mb-8">
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Antarmuka interaktif yang user-friendly
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Lihat detail visi dan misi kandidat
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Hasil pemilihan real-time
                </li>
              </ul>

              <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                Masuk ke Pemilihan
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>

          {/* Admin Card */}
          <Link href="/dashboard/admin">
            <div className="bg-card border-2 border-border rounded-2xl p-8 hover:border-accent hover:shadow-lg transition-all duration-300 cursor-pointer group h-full">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BarChart3 className="w-8 h-8 text-primary-foreground" />
              </div>

              <h3 className="text-2xl font-bold text-foreground mb-2">Dashboard Admin</h3>
              <p className="text-muted-foreground mb-6">
                Kelola dan monitor pemilihan dengan analytics real-time dan kontrol penuh
              </p>

              <ul className="space-y-2 mb-8">
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Dashboard analytics komprehensif
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Visualisasi data real-time dengan grafik
                </li>
                <li className="flex items-center gap-2 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                  Kontrol dan manajemen pemilihan
                </li>
              </ul>

              <div className="flex items-center gap-2 text-accent font-semibold group-hover:gap-3 transition-all">
                Akses Dashboard
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        </div>

        {/* Features Section */}
        <div className="bg-card border border-border rounded-2xl p-12 mb-12">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Fitur Utama</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Lock className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Keamanan Tingkat Tinggi</h4>
              <p className="text-sm text-muted-foreground">
                Enkripsi end-to-end dan verifikasi identitas berlapis untuk melindungi data
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-6 h-6 text-accent" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Real-Time Analytics</h4>
              <p className="text-sm text-muted-foreground">
                Monitor hasil pemilihan secara langsung dengan visualisasi data yang jelas
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mx-auto mb-4">
                <Vote className="w-6 h-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">Transparent & Fair</h4>
              <p className="text-sm text-muted-foreground">
                Proses yang transparan dengan audit trail lengkap untuk kepercayaan publik
              </p>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="text-center text-muted-foreground text-sm">
          <p>E-Vote System v1.0 - Sistem Pemilihan Digital yang Aman dan Terpercaya</p>
        </div>
      </main>
    </div>
  )
}
