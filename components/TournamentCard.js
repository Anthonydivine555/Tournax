'use client'

import Link from 'next/link'
import { Users, Clock, Trophy, ArrowRight } from 'lucide-react'

export default function TournamentCard({ tournament, showJoinButton = true }) {
  const isFull = tournament.currentPlayers >= tournament.maxPlayers
  const isWaiting = tournament.status === 'waiting'
  const isOngoing = tournament.status === 'ongoing'
  const spotsLeft = tournament.maxPlayers - tournament.currentPlayers
  const fillPercentage = (tournament.currentPlayers / tournament.maxPlayers) * 100

  const getStatusColor = () => {
    if (isOngoing) return 'bg-blue-500/20 text-blue-400 border-blue-500/30'
    if (isFull) return 'bg-amber-500/20 text-amber-400 border-amber-500/30'
    return 'text-[var(--brand-300)] bg-[rgba(255,90,31,0.05)] border-[var(--brand-300)]'
  }

  const getStatusText = () => {
    if (isOngoing) return 'Live'
    if (isFull) return 'Full'
    return 'Open'
  }

  return (
    <div className="glass-card rounded-xl p-5 hover-lift group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            tournament.image === 'championship' ? 'bg-amber-500/20' :
            tournament.image === 'diamond' ? 'bg-blue-500/20' :
            tournament.image === 'rookie' ? 'bg-green-500/20' :
            tournament.image === 'champion' ? 'bg-purple-500/20' :
            'bg-emerald-500/20'
          }`}>
            <Trophy className={`w-5 h-5 ${
              tournament.image === 'championship' ? 'text-amber-400' :
              tournament.image === 'diamond' ? 'text-blue-400' :
              tournament.image === 'rookie' ? 'text-green-400' :
              tournament.image === 'champion' ? 'text-purple-400' :
              'text-emerald-400'
            }`} />
          </div>
          <div className="min-h-[60px]">
            <h3 className="font-semibold text-white group-hover:text-[var(--brand-400)] transition-colors">{tournament.name}</h3>
            <p className="text-xs text-slate-400">{tournament.organizer}</p>
          </div>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor()}`}>
          {getStatusText()}
        </span>
      </div>

      <p className="text-sm text-slate-400 mb-4 line-clamp-2 min-h-[40px]">{tournament.description}</p>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-white/5 rounded-lg p-2.5">
          <p className="text-xs text-slate-500 mb-1">Entry Fee</p>
          <p className="text-sm font-semibold text-white">${tournament.entryFee}</p>
        </div>
        <div className="bg-white/5 rounded-lg p-2.5">
          <p className="text-xs text-slate-500 mb-1">Prize Pool</p>
          <p className="text-sm font-semibold text-[var(--brand-400)]">${tournament.prizePool.toLocaleString()}</p>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-slate-400 flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {tournament.currentPlayers}/{tournament.maxPlayers} players
          </span>
          <span className="text-slate-500">{spotsLeft} spots left</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all ${
              fillPercentage >= 90 ? 'bg-amber-500' :
              fillPercentage >= 70 ? 'bg-emerald-500' :
              'bg-[var(--brand-400)]'
            }`}
            style={{ width: `${fillPercentage}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-xs text-slate-500">
          <Clock className="w-3.5 h-3.5" />
          <span>{tournament.format} • {tournament.gameMode}</span>
        </div>

        {showJoinButton && (
          <Link 
            href={`/tournaments/${tournament.id}`}
            className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              isFull 
                ? 'bg-white/5 text-slate-400 cursor-not-allowed' 
                : 'bg-[var(--brand-600)] hover:bg-[var(--brand-400)] text-white hover:shadow-lg hover:shadow-[rgba(255,90,31,0.2)]'
            }`}
          >
            {isFull ? 'Full' : 'Details'}
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
        {!showJoinButton && (
          
          tournament.status === 'waiting' && tournament.currentPlayers < tournament.maxPlayers ? (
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
          )
        )}
      </div>
    </div>
  )
}
