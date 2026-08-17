'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import Bracket from '@/components/Bracket'
import MatchCard from '@/components/MatchCard'
import Modal from '@/components/Modal'
import Toast from '@/components/Toast'
import SkeletonCard from '@/components/SkeletonCard'
import { tournaments, matches, users } from '@/data/mockData'
import { Trophy, Users, Clock, ArrowLeft, Wallet, Calendar, MapPin, Gamepad2, Crown, ChevronRight, Swords } from 'lucide-react'

export default function TournamentDetailPage() {
  const params = useParams()
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [joinModalOpen, setJoinModalOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const tournament = tournaments.find(t => t.id === params.id) || tournaments[0]
  const tournamentMatches = matches.filter(m => m.tournamentId === tournament.id)
  const registeredPlayers = tournament.registeredPlayers.map(id => users.find(u => u.id === id) || { id, name: 'Unknown Player', avatar: '??' })

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const isFull = tournament.currentPlayers >= tournament.maxPlayers
  const isWaiting = tournament.status === 'waiting'
  const spotsLeft = tournament.maxPlayers - tournament.currentPlayers
  const fillPercentage = (tournament.currentPlayers / tournament.maxPlayers) * 100

  const handleJoin = () => {
    setJoinModalOpen(true)
  }

  const confirmJoin = () => {
    setJoinModalOpen(false)
    setToast({ message: `Joined ${tournament.name} successfully!`, type: 'success' })
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <Sidebar />

      <main className="lg:ml-64 pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Link */}
          <Link href="/tournaments" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-emerald-400 transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Tournaments
          </Link>

          {loading ? (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-8 animate-pulse h-48" />
              <div className="glass-card rounded-xl p-8 animate-pulse h-64" />
            </div>
          ) : (
            <>
              {/* Tournament Header */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 mb-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        tournament.image === 'championship' ? 'bg-amber-500/20' :
                        tournament.image === 'diamond' ? 'bg-blue-500/20' :
                        tournament.image === 'rookie' ? 'bg-green-500/20' :
                        tournament.image === 'champion' ? 'bg-purple-500/20' :
                        'bg-emerald-500/20'
                      }`}>
                        <Trophy className={`w-7 h-7 ${
                          tournament.image === 'championship' ? 'text-amber-400' :
                          tournament.image === 'diamond' ? 'text-blue-400' :
                          tournament.image === 'rookie' ? 'text-green-400' :
                          tournament.image === 'champion' ? 'text-purple-400' :
                          'text-emerald-400'
                        }`} />
                      </div>
                      <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-white">{tournament.name}</h1>
                        <p className="text-sm text-slate-400">{tournament.organizer}</p>
                      </div>
                    </div>

                    <p className="text-slate-400 mb-4 max-w-2xl">{tournament.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300 flex items-center gap-1">
                        <Gamepad2 className="w-3 h-3" /> {tournament.gameMode}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {tournament.region}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300 flex items-center gap-1">
                        <Crown className="w-3 h-3" /> {tournament.skillLevel}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-1 ${
                        tournament.status === 'ongoing' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                        tournament.status === 'full' ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' :
                        'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                      }`}>
                        <Clock className="w-3 h-3" />
                        {tournament.status === 'ongoing' ? 'Live' : tournament.status === 'full' ? 'Full' : 'Open'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 lg:text-right">
                    <div className="glass-card rounded-xl p-4">
                      <p className="text-xs text-slate-500 mb-1">Prize Pool</p>
                      <p className="text-3xl font-bold text-[var(--brand-400)]">${tournament.prizePool.toLocaleString()}</p>
                    </div>
                    <div className="glass-card rounded-xl p-4">
                      <p className="text-xs text-slate-500 mb-1">Entry Fee</p>
                      <p className="text-xl font-bold text-white">${tournament.entryFee}</p>
                    </div>
                    {isWaiting && !isFull && (
                      <button 
                        onClick={handleJoin}
                        className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-all hover:shadow-lg hover:shadow-emerald-500/25"
                      >
                        Join Tournament
                      </button>
                    )}
                    {isFull && (
                      <span className="px-6 py-3 rounded-xl bg-white/5 text-slate-400 font-semibold text-center">
                        Tournament Full
                      </span>
                    )}
                  </div>
                </div>

                {/* Player Progress */}
                <div className="mt-6 pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-400 flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {tournament.currentPlayers}/{tournament.maxPlayers} players registered
                    </span>
                    <span className="text-slate-500">{spotsLeft} spots remaining</span>
                  </div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all ${
                        fillPercentage >= 90 ? 'bg-amber-500' :
                        fillPercentage >= 70 ? 'bg-emerald-500' :
                        'bg-emerald-600'
                      }`}
                      style={{ width: `${fillPercentage}%` }}
                    />
                  </div>
                  {fillPercentage >= 80 && (
                    <p className="text-xs text-amber-400 mt-2 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Almost full! Register now to secure your spot.
                    </p>
                  )}
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-1 mb-6 bg-white/5 rounded-xl p-1 w-fit">
                {['overview', 'bracket', 'players', 'matches'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                      activeTab === tab 
                        ? 'bg-[var(--brand-600)] text-white' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <div className="glass-card rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">Tournament Details</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 rounded-lg p-4">
                          <p className="text-xs text-slate-500 mb-1">Format</p>
                          <p className="text-sm font-medium text-white">{tournament.format}</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-4">
                          <p className="text-xs text-slate-500 mb-1">Game Mode</p>
                          <p className="text-sm font-medium text-white">{tournament.gameMode}</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-4">
                          <p className="text-xs text-slate-500 mb-1">Start Date</p>
                          <p className="text-sm font-medium text-white">{new Date(tournament.startDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-4">
                          <p className="text-xs text-slate-500 mb-1">End Date</p>
                          <p className="text-sm font-medium text-white">{new Date(tournament.endDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-4">
                          <p className="text-xs text-slate-500 mb-1">Region</p>
                          <p className="text-sm font-medium text-white">{tournament.region}</p>
                        </div>
                        <div className="bg-white/5 rounded-lg p-4">
                          <p className="text-xs text-slate-500 mb-1">Skill Level</p>
                          <p className="text-sm font-medium text-white">{tournament.skillLevel}</p>
                        </div>
                      </div>
                    </div>

                    {tournamentMatches.length > 0 && (
                      <div className="glass-card rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-white mb-4">Recent Matches</h3>
                        <div className="space-y-3">
                          {tournamentMatches.slice(0, 3).map(match => (
                            <MatchCard key={match.id} match={match} />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-6">
                    <div className="glass-card rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">Registered Players</h3>
                      <div className="space-y-3">
                        {registeredPlayers.slice(0, 8).map((player, index) => (
                          <div key={player.id} className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--brand-400)] to-[var(--brand-700)] flex items-center justify-center text-white text-xs font-bold">
                              {player.avatar}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-white truncate">{player.name}</p>
                            </div>
                            <span className="text-xs text-slate-500">#{index + 1}</span>
                          </div>
                        ))}
                        {registeredPlayers.length > 8 && (
                          <p className="text-center text-sm text-slate-500 pt-2">
                            +{registeredPlayers.length - 8} more players
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="glass-card rounded-xl p-6">
                      <h3 className="text-lg font-semibold text-white mb-4">Prize Distribution</h3>
                      <div className="space-y-2">
                        {[
                          { place: '1st Place', prize: tournament.prizePool * 0.5, color: 'text-amber-400' },
                          { place: '2nd Place', prize: tournament.prizePool * 0.3, color: 'text-slate-300' },
                          { place: '3rd Place', prize: tournament.prizePool * 0.15, color: 'text-amber-600' },
                          { place: '4th Place', prize: tournament.prizePool * 0.05, color: 'text-slate-400' }
                        ].map((prize, i) => (
                          <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                            <span className={`text-sm font-medium ${prize.color}`}>{prize.place}</span>
                            <span className="text-sm font-bold text-white">${prize.prize.toLocaleString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'bracket' && (
                <div className="glass-card rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-6">Tournament Bracket</h3>
                  <Bracket matches={tournamentMatches} tournament={tournament} />
                </div>
              )}

              {activeTab === 'players' && (
                <div className="glass-card rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">All Registered Players</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {registeredPlayers.map((player, index) => (
                      <div key={player.id} className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--brand-400)]  to-[var(--brand-600)]  flex items-center justify-center text-white text-sm font-bold">
                          {player.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">{player.name}</p>
                          <p className="text-xs text-slate-500">{player.dreamLeagueId || 'DL-Unknown'}</p>
                        </div>
                        <span className="text-xs text-slate-500">#{index + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'matches' && (
                <div className="space-y-4">
                  {tournamentMatches.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {tournamentMatches.map(match => (
                        <MatchCard key={match.id} match={match} showActions={match.status === 'pending'} />
                      ))}
                    </div>
                  ) : (
                    <div className="glass-card rounded-xl p-12 text-center">
                      <Swords className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-white mb-2">No Matches Yet</h3>
                      <p className="text-sm text-slate-400">Matches will be generated once the tournament starts.</p>
                    </div>
                  )}
                </div>
              )}
            </>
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
        <div className="space-y-4">
          <div className="text-center mb-6">
            <h4 className="text-lg font-semibold text-white mb-1">{tournament.name}</h4>
            <p className="text-sm text-slate-400">{tournament.format} • {tournament.gameMode}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-white/5 rounded-lg p-3 text-center">
              <p className="text-xs text-slate-500 mb-1">Entry Fee</p>
              <p className="text-lg font-bold text-white">${tournament.entryFee}</p>
            </div>
            <div className="bg-white/5 rounded-lg p-3 text-center">
              <p className="text-xs text-slate-500 mb-1">Prize Pool</p>
              <p className="text-lg font-bold text-emerald-400">${tournament.prizePool.toLocaleString()}</p>
            </div>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 mb-4">
            <div className="flex items-center gap-2 text-sm text-amber-400">
              <Wallet className="w-4 h-4" />
              <span>This will deduct ${tournament.entryFee} from your wallet</span>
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
              Confirm & Pay
            </button>
          </div>
        </div>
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
