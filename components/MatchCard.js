'use client'

import Link from 'next/link'
import { Swords, Clock, CheckCircle, XCircle, Minus } from 'lucide-react'

export default function MatchCard({ match, showActions = false }) {
  const isPending = match.status === 'pending'
  const isCompleted = match.status === 'completed'
  const isUpcoming = match.status === 'upcoming'

  const getStatusIcon = () => {
    if (isCompleted) return <CheckCircle className="w-4 h-4 text-emerald-400" />
    if (isPending) return <Clock className="w-4 h-4 text-amber-400" />
    return <Minus className="w-4 h-4 text-slate-500" />
  }

  const getStatusText = () => {
    if (isCompleted) return 'Completed'
    if (isPending) return 'In Progress'
    return 'Upcoming'
  }

  const getStatusColor = () => {
    if (isCompleted) return 'text-emerald-400'
    if (isPending) return 'text-amber-400'
    return 'text-slate-500'
  }

  return (
    <div className="glass-card rounded-xl p-4 hover-lift">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{match.round}</span>
        <div className={`flex items-center gap-1.5 text-xs font-medium ${getStatusColor()}`}>
          {getStatusIcon()}
          {getStatusText()}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex-1 text-center">
          <p className="text-sm font-semibold text-white max-sm:w-20 max-sm:truncate">{match.playerA.name}</p>
          {isCompleted && (
            <p className={`text-lg font-bold mt-1 ${match.winner === match.playerA.id ? 'text-[var(--brand-400)]' : 'text-slate-400'}`}>
              {match.playerA.score}
            </p>
          )}
        </div>

        <div className="px-4">
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
            <Swords className="w-5 h-5 text-slate-400" />
          </div>
        </div>

        <div className="flex-1 text-center">
          <p className="text-sm font-semibold text-white max-sm:w-20 max-sm:truncate">{match.playerB.name}</p>
          {isCompleted && (
            <p className={`text-lg font-bold mt-1 ${match.winner === match.playerB.id ? 'text-[var(--brand-400)]' : 'text-slate-400'}`}>
              {match.playerB.score}
            </p>
          )}
        </div>
      </div>

      {showActions && isPending && (
        <div className="mt-4 pt-3 border-t border-white/5 flex gap-2">
          <Link 
            href={`/match/${match.id}`}
            className="flex-1 text-center py-2 rounded-lg bg-[var(--brand-600)] hover:bg-[var(--brand-400)] text-white text-sm font-medium transition-all"
          >
            Submit Result
          </Link>
        </div>
      )}

      {isUpcoming && (
        <div className="mt-3 pt-3 border-t border-white/5 text-center">
          <p className="text-xs text-slate-500">
            Deadline: {new Date(match.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
      )}
    </div>
  )
}
