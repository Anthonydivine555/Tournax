'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import TournamentCard from '@/components/TournamentCard'
import MatchCard from '@/components/MatchCard'
import WalletCard from '@/components/WalletCard'
import SkeletonCard from '@/components/SkeletonCard'
import EmptyState from '@/components/EmptyState'
import { currentUser, tournaments, matches, notifications } from '@/data/mockData'
import { Trophy, Swords, TrendingUp, Clock, ChevronRight, Bell, Zap, Target, Award } from 'lucide-react'

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  const activeTournaments = tournaments.filter(t => t.status === 'waiting' || t.status === 'ongoing')
  const myMatches = matches.filter(m => 
    m.playerA.id === currentUser.id || m.playerB.id === currentUser.id
  )
  const upcomingMatches = myMatches.filter(m => m.status === 'upcoming' || m.status === 'pending')

  const stats = [
    { 
      label: 'Total Wins', 
      value: currentUser.stats.totalWins, 
      icon: Trophy, 
      color: 'from-amber-500/20 to-amber-600/20',
      iconColor: 'text-amber-400',
      change: '+12%'
    },
    { 
      label: 'Matches Played', 
      value: currentUser.stats.matchesPlayed, 
      icon: Swords, 
      color: 'from-blue-500/20 to-blue-600/20',
      iconColor: 'text-blue-400',
      change: '+5'
    },
    { 
      label: 'Total Earnings', 
      value: `$${currentUser.stats.earnings.toLocaleString()}`, 
      icon: TrendingUp, 
      color: 'from-emerald-500/20 to-emerald-600/20',
      iconColor: 'text-[var(--brand-400)]',
      change: '+$1,200'
    },
    { 
      label: 'Win Rate', 
      value: `${currentUser.stats.winRate}%`, 
      icon: Target, 
      color: 'from-purple-500/20 to-purple-600/20',
      iconColor: 'text-purple-400',
      change: '+2.3%'
    }
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <Sidebar />

      <main className="lg:ml-64 pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Header */}
          <div className="mb-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-white mb-1">
                  Welcome back, <span className="text-[var(--brand-400)]">{currentUser.name.split(' ')[0]}</span>
                </h1>
                <p className="text-slate-400">Here's what's happening in your arena today</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-amber-500/20 border border-amber-500/30">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-medium text-amber-400">{currentUser.stats.rank}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-medium text-white">{currentUser.stats.rankPoints} RP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="glass-card rounded-xl p-6 animate-pulse">
                  <div className="h-4 bg-white/10 rounded w-24 mb-4" />
                  <div className="h-8 bg-white/10 rounded w-16" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 animate-fade-in">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="glass-card rounded-xl p-5 hover-lift">
                    <div className="flex items-center justify-between mb-3">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                        <Icon className={`w-5 h-5 ${stat.iconColor}`} />
                      </div>
                      <span className="text-xs font-medium text-emerald-500">{stat.change}</span>
                    </div>
                    <p className="text-2xl font-bold text-white mb-1">{stat.value}</p>
                    <p className="text-sm text-slate-400">{stat.label}</p>
                  </div>
                )
              })}
            </div>
          )}

          {/* Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Wallet Card */}
            <div className="lg:col-span-1">
              {loading ? (
                <div className="glass-card rounded-xl p-6 animate-pulse h-48" />
              ) : (
                <WalletCard balance={currentUser.balance} change={5.2} />
              )}
            </div>

            {/* Quick Actions */}
            <div className="lg:col-span-2">
              <div className="glass-card rounded-xl p-6 h-full">
                <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <Link href="/tournaments" className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 hover:bg-[rgba(255,90,31,0.2)] border border-white/10 hover:border-[var(--brand-300)] transition-all group">
                    <Swords className="w-6 h-6 text-[var(--brand-400)] group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-white">Join Tournament</span>
                  </Link>
                  <Link href="/wallet" className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 hover:bg-[rgba(255,90,31,0.2)] border border-white/10 hover:border-[var(--brand-300)] transition-all group">
                    <TrendingUp className="w-6 h-6 text-[var(--brand-400)] group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-white">View Wallet</span>
                  </Link>
                  <Link href="/profile" className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 hover:bg-[rgba(255,90,31,0.2)] border border-white/10 hover:border-[var(--brand-300)] transition-all group">
                    <Trophy className="w-6 h-6 text-[var(--brand-400)] group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-white">My Stats</span>
                  </Link>
                  <Link href="/tournaments" className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 hover:bg-[rgba(255,90,31,0.2)] border border-white/10 hover:border-[var(--brand-300)] transition-all group">
                    <Clock className="w-6 h-6 text-[var(--brand-400)] group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium text-white">History</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Active Tournaments */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Active Tournaments</h2>
              <Link href="/tournaments" className="text-sm text-[var(--brand-400)] hover:text-emerald-300 flex items-center gap-1 transition-colors">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {loading ? (
              <SkeletonCard count={3} />
            ) : activeTournaments.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeTournaments.slice(0, 3).map((tournament) => (
                  <TournamentCard key={tournament.id} tournament={tournament} />
                ))}
              </div>
            ) : (
              <EmptyState 
                type="tournament" 
                title="No Active Tournaments" 
                description="Check back later for new tournaments to join."
                action={
                  <Link href="/tournaments" className="px-4 py-2 rounded-lg bg-[var(--brand-400)] text-white text-sm font-medium hover:bg-[var(--brand-600)] transition-colors">
                    Browse All
                  </Link>
                }
              />
            )}
          </div>

          {/* Upcoming Matches */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Your Upcoming Matches</h2>
              <Link href="/profile" className="text-sm text-[var(--brand-400)] hover:text-[var(--brand-600)] flex items-center gap-1 transition-colors">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Array.from({ length: 2 }).map((_, i) => (
                  <div key={i} className="glass-card rounded-xl p-4 animate-pulse h-32" />
                ))}
              </div>
            ) : upcomingMatches.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {upcomingMatches.map((match) => (
                  <MatchCard key={match.id} match={match} showActions />
                ))}
              </div>
            ) : (
              <EmptyState 
                type="calendar" 
                title="No Upcoming Matches" 
                description="Join a tournament to get matched with opponents."
                action={
                  <Link href="/tournaments" className="px-4 py-2 rounded-lg bg-[var(--brand-400)] text-white text-sm font-medium hover:bg-[var(--brand-600)] transition-colors">
                    Find Tournament
                  </Link>
                }
              />
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
