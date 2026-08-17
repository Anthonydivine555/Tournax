'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Swords, Wallet, User, Shield, Trophy, Settings, HelpCircle } from 'lucide-react'

export default function Sidebar() {
  const pathname = usePathname()

  const sidebarLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/tournaments', label: 'Tournaments', icon: Swords },
    { href: '/wallet', label: 'Wallet', icon: Wallet },
    { href: '/profile', label: 'Profile', icon: User },
    { href: '/admin', label: 'Admin Panel', icon: Shield },
  ]

  const bottomLinks = [
    { href: '/settings', label: 'Settings', icon: Settings },
    { href: '/help', label: 'Help Center', icon: HelpCircle },
  ]

  return (
    <aside className="hidden lg:flex flex-col w-64 h-screen fixed left-0 top-16 bg-slate-950/50 border-r border-white/5 backdrop-blur-md">
      <div className="flex-1 py-6 px-3 space-y-1">
        {sidebarLinks.map((link) => {
          const Icon = link.icon
          const isActive = pathname === link.href || pathname.startsWith(link.href + '/')
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive 
                  ? 'bg-[rgba(255,90,31,0.1)] border border-[rgba(255,90,31,0.2)] text-[var(--brand-400)]' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Icon className="w-5 h-5" />
              {link.label}
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--brand-400)]" />}
            </Link>
          )
        })}
      </div>

      <div className="p-3 border-t border-white/5 space-y-1">
        {bottomLinks.map((link) => {
          const Icon = link.icon
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all"
            >
              <Icon className="w-5 h-5" />
              {link.label}
            </Link>
          )
        })}
      </div>
    </aside>
  )
}
