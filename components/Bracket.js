'use client'

import { Trophy, ChevronRight } from 'lucide-react'

export default function Bracket({ matches, tournament }) {
  // Group matches by round
  const rounds = ['Round of 16', 'Quarter Final', 'Semi Final', 'Final']
  const matchesByRound = {}

  rounds.forEach(round => {
    matchesByRound[round] = matches.filter(m => m.round === round)
  })

  const getPlayerDisplay = (player, isWinner) => {
    if (!player.name) return <span className="text-slate-600">TBD</span>
    return (
      <span className={`text-sm font-medium ${isWinner ? 'text-[var(--brand-400)]' : 'text-white'}`}>
        {player.name}
      </span>
    )
  }

  const getScoreDisplay = (score, isWinner) => {
    if (score === null || score === undefined) return <span className="text-slate-600">-</span>
    return (
      <span className={`text-sm font-bold ${isWinner ? 'text-[var(--brand-400)]' : 'text-slate-400'}`}>
        {score}
      </span>
    )
  }

  return (
    <div className="overflow-x-auto custom-scrollbar pb-4">
      <div className="flex gap-8 min-w-max px-4">
        {rounds.map((round, roundIndex) => {
          const roundMatches = matchesByRound[round] || []
          const isLastRound = roundIndex === rounds.length - 1

          return (
            <div key={round} className="flex flex-col gap-4">
              <div className="text-center mb-2">
                <h4 className="text-sm font-semibold text-slate-300">{round}</h4>
                <p className="text-xs text-slate-500">{roundMatches.length} matches</p>
              </div>

              <div className={`flex flex-col gap-4 ${isLastRound ? 'justify-center' : ''}`}>
                {roundMatches.length > 0 ? (
                  roundMatches.map((match) => {
                    const playerAWon = match.winner === match.playerA.id
                    const playerBWon = match.winner === match.playerB.id
                    const isCompleted = match.status === 'completed'

                    return (
                      <div key={match.id} className="w-56">
                        <div className="glass-card rounded-lg overflow-hidden">
                          <div className={`p-3 border-b border-white/5 flex items-center justify-between ${
                            isCompleted && playerAWon ? 'bg-[rgba(255,90,31,0.08)]' : ''
                          }`}>
                            <div className="flex-1 min-w-0">
                              {getPlayerDisplay(match.playerA, playerAWon && isCompleted)}
                            </div>
                            <div className="ml-2">
                              {getScoreDisplay(match.playerA.score, playerAWon && isCompleted)}
                            </div>
                          </div>
                          <div className={`p-3 flex items-center justify-between ${
                            isCompleted && playerBWon ? 'bg-[rgba(255,90,31,0.08)]' : ''
                          }`}>
                            <div className="flex-1 min-w-0">
                              {getPlayerDisplay(match.playerB, playerBWon && isCompleted)}
                            </div>
                            <div className="ml-2">
                              {getScoreDisplay(match.playerB.score, playerBWon && isCompleted)}
                            </div>
                          </div>
                        </div>

                        {!isLastRound && (
                          <div className="flex justify-center mt-2">
                            <ChevronRight className="w-4 h-4 text-slate-600" />
                          </div>
                        )}
                      </div>
                    )
                  })
                ) : (
                  <div className="w-56">
                    <div className="glass-card rounded-lg p-6 text-center">
                      <p className="text-sm text-slate-500">No matches yet</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
