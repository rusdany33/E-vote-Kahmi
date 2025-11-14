"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Vote, BarChart3, LogOut } from "lucide-react"

export default function Navigation() {
  const pathname = usePathname()
  const isAdmin = pathname.startsWith("/dashboard/admin")
  const isUser = pathname.startsWith("/user")

  const navItems = isAdmin
    ? [
        { href: "/dashboard/admin", label: "Dashboard", icon: BarChart3 },
        { href: "/dashboard/admin/results", label: "Hasil", icon: Vote },
      ]
    : [
        { href: "/user", label: "Suara Saya", icon: Vote },
        { href: "/results", label: "Hasil", icon: BarChart3 },
      ]

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <Link
            href={isAdmin ? "/dashboard/admin" : "/user"}
            className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity"
          >
            <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground">
              <Vote className="w-5 h-5" />
            </div>
            <span>E-Vote</span>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* User Section */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">{isAdmin ? "Admin Dashboard" : "Mode Pemilih"}</span>
            <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-muted-foreground hover:bg-secondary transition-colors duration-200">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
