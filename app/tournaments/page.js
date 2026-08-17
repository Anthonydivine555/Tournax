'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import TournamentCard from '@/components/TournamentCard'
import Modal from '@/components/Modal'
import Toast from '@/components/Toast'
import SkeletonCard from '@/components/SkeletonCard'
import EmptyState from '@/components/EmptyState'
import { tournaments } from '@/data/mockData'
import { Search, Filter, SlidersHorizontal, Trophy, Clock, Users, ChevronDown } from 'lucide-react'

export default function TournamentLobbyPage() {
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [sortBy, setSortBy] = useState('startDate')
  const [selectedTournament, setSelectedTournament] = useState(null)
  const [joinModalOpen, setJoinModalOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const filteredTournaments = tournaments.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || t.status === statusFilter
    return matchesSearch && matchesStatus
  }).sort((a, b) => {
    if (sortBy === 'prizePool') return b.prizePool - a.prizePool
    if (sortBy === 'entryFee') return a.entryFee - b.entryFee
    if (sortBy === 'players') return b.currentPlayers - a.currentPlayers
    return new Date(a.startDate) - new Date(b.startDate)
  })

  const handleJoin = (tournament) => {
    setSelectedTournament(tournament)
    setJoinModalOpen(true)
  }

  const confirmJoin = () => {
    setJoinModalOpen(false)
    setToast({ message: `Successfully joined ${selectedTournament.name}!`, type: 'success' })
    setSelectedTournament(null)
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <Sidebar />

      <main className="lg:ml-64 pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">Tournament Lobby</h1>
              <p className="text-slate-400">Find and join competitive tournaments</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <Trophy className="w-4 h-4 text-[var(--brand-400)]" />
              <span>{tournaments.length} tournaments available</span>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="glass-card rounded-xl p-4 mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tournaments..."
                  className="w-full pl-11 pr-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[var(--brand-400)] focus:ring-2 focus:ring-[rgba(255,90,31,0.2)] transition-all"
                />
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-all ${
                    showFilters ? 'bg-[rgba(255,90,31,0.1)] border-[rgba(255,90,31,0.2)] text-[var(--brand-400)]' : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span className="text-sm font-medium">Filters</span>
                </button>
              </div>
            </div>

            {showFilters && (
              <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Status</label>
                  <select 
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[var(--brand-400)]"
                  >
                    <option value="all">All Statuses</option>
                    <option value="waiting">Open</option>
                    <option value="full">Full</option>
                    <option value="ongoing">Live</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Sort By</label>
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[var(--brand-400)]"
                  >
                    <option value="startDate">Start Date</option>
                    <option value="prizePool">Prize Pool</option>
                    <option value="entryFee">Entry Fee</option>
                    <option value="players">Player Count</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button 
                    onClick={() => { setStatusFilter('all'); setSortBy('startDate'); setSearchQuery('') }}
                    className="w-full px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white text-sm font-medium transition-all border border-white/10"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Tournament Grid */}
          {loading ? (
            <SkeletonCard count={6} />
          ) : filteredTournaments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTournaments.map((tournament) => (
                <div key={tournament.id} className="relative">
                  <TournamentCard tournament={tournament} showJoinButton={false} />
                  <div className="absolute bottom-5 right-5">
                    {tournament.status === 'waiting' && tournament.currentPlayers < tournament.maxPlayers ? (
                      <button 
                        onClick={() => handleJoin(tournament)}
                        className="px-4 py-2 rounded-lg bg-[var(--brand-600)] hover:bg-[var(--brand-400)] text-white text-sm font-medium transition-all hover:shadow-lg hover:shadow-[rgba(255,90,31,0.2)]"
                      >
                        Join Now
                      </button>
                    ) : tournament.status === 'full' ? (
                      <span className="px-4 py-2 rounded-lg bg-white/5 text-slate-400 text-sm font-medium cursor-not-allowed">
                        Full
                      </span>
                    ) : (
                      <Link 
                        href={`/tournaments/${tournament.id}`}
                        className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-all"
                      >
                        Watch Live
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState 
              type="search"
              title="No Tournaments Found"
              description="Try adjusting your search or filters to find tournaments."
              action={
                <button 
                  onClick={() => { setStatusFilter('all'); setSearchQuery('') }}
                  className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 transition-colors"
                >
                  Clear Filters
                </button>
              }
            />
          )}
        </div>
      </main>

      {/* Join Modal */}
      <Modal 
        isOpen={joinModalOpen} 
        onClose={() => setJoinModalOpen(false)} 
        title="Join Tournament"
        size="sm"
      >
        {selectedTournament && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h4 className="text-lg font-semibold text-white mb-1">{selectedTournament.name}</h4>
              <p className="text-sm text-slate-400">{selectedTournament.format} • {selectedTournament.gameMode}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-white/5 rounded-lg p-3 text-center">
                <p className="text-xs text-slate-500 mb-1">Entry Fee</p>
                <p className="text-lg font-bold text-white">${selectedTournament.entryFee}</p>
              </div>
              <div className="bg-white/5 rounded-lg p-3 text-center">
                <p className="text-xs text-slate-500 mb-1">Prize Pool</p>
                <p className="text-lg font-bold text-emerald-400">${selectedTournament.prizePool.toLocaleString()}</p>
              </div>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-amber-400">
                <Clock className="w-4 h-4" />
                <span>Starts {new Date(selectedTournament.startDate).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setJoinModalOpen(false)}
                className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all border border-white/10"
              >
                Cancel
              </button>
              <button 
                onClick={confirmJoin}
                className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition-all hover:shadow-lg hover:shadow-emerald-500/25"
              >
                Confirm Join
              </button>
            </div>
          </div>
        )}
      </Modal>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  )
}
