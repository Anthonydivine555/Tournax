'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import MatchCard from '@/components/MatchCard'
import EmptyState from '@/components/EmptyState'
import SkeletonCard from '@/components/SkeletonCard'
import { currentUser, matchHistory, matches } from '@/data/mockData'
import { Trophy, Target, TrendingUp, Swords, Award, Calendar, Hash, User, ChevronRight, Star, Zap, Shield } from 'lucide-react'

export default function ProfilePage() {
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  const myMatches = matches.filter(m => 
    m.playerA.id === currentUser.id || m.playerB.id === currentUser.id
  )

  const winStreak = 3 // Mock calculation
  const bestWin = matchHistory.reduce((best, match) => match.earnings > best ? match.earnings : best, 0)

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <Sidebar />

      <main className="lg:ml-64 pt-16 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Profile Header */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 mb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--brand-400)] to-[var(--brand-600)] flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-[rgba(255,90,31,0.2)]">
                {currentUser.avatar}
              </div>
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">{currentUser.name}</h1>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    @{currentUser.username}
                  </span>
                  <span className="flex items-center gap-1">
                    <Hash className="w-4 h-4" />
                    {currentUser.dreamLeagueId}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Joined Jan 2026
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500/20 to-amber-600/20 border border-amber-500/30">
                <Award className="w-5 h-5 text-amber-400" />
                <span className="text-sm font-semibold text-amber-400">{currentUser.stats.rank}</span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex mb-6 bg-white/5 rounded-xl w-fit">
            {['overview', 'stats', 'history', 'achievements'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 md:px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                  activeTab === tab 
                    ? 'bg-[var(--brand-600)] text-white' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="glass-card rounded-xl p-6 animate-pulse h-24" />
                ))}
              </div>
              <div className="glass-card rounded-xl p-8 animate-pulse h-64" />
            </div>
          ) : (
            <>
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="glass-card rounded-xl p-5 text-center hover-lift">
                      <Trophy className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-white">{currentUser.stats.totalWins}</p>
                      <p className="text-xs text-slate-400">Total Wins</p>
                    </div>
                    <div className="glass-card rounded-xl p-5 text-center hover-lift">
                      <Swords className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-white">{currentUser.stats.matchesPlayed}</p>
                      <p className="text-xs text-slate-400">Matches Played</p>
                    </div>
                    <div className="glass-card rounded-xl p-5 text-center hover-lift">
                      <Target className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-white">{currentUser.stats.winRate}%</p>
                      <p className="text-xs text-slate-400">Win Rate</p>
                    </div>
                    <div className="glass-card rounded-xl p-5 text-center hover-lift">
                      <TrendingUp className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-white">${currentUser.stats.earnings.toLocaleString()}</p>
                      <p className="text-xs text-slate-400">Total Earnings</p>
                    </div>
                  </div>

                  {/* Rank Progress */}
                  <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-white">Rank Progress</h3>
                      <span className="text-sm text-[var(--brand-400)] font-medium">{currentUser.stats.rankPoints} RP</span>
                    </div>
                    <div className="relative mb-2">
                      <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-[var(--brand-400)] to-[var(--brand-600)] transition-all"
                          style={{ width: '65%' }}
                        />
                      </div>
                    </div>
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Diamond</span>
                      <span>Champion (3000 RP)</span>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="glass-card rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-white">Recent Matches</h3>
                      <button 
                        onClick={() => setActiveTab('history')}
                        className="text-sm text-[var(--brand-400)] hover:text-[var(--brand-300)] flex items-center gap-1 transition-colors"
                      >
                        View All <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {myMatches.length > 0 ? (
                      <div className="space-y-3">
                        {myMatches.slice(0, 3).map(match => (
                          <MatchCard key={match.id} match={match} />
                        ))}
                      </div>
                    ) : (
                      <EmptyState 
                        type="calendar"
                        title="No Recent Matches"
                        description="Your recent match activity will appear here."
                      />
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'stats' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="glass-card rounded-xl p-6">
                      <h4 className="text-sm font-semibold text-white mb-4">Win/Loss Ratio</h4>
                      <div className="flex items-center gap-4">
                        <div className="relative w-32 h-32">
                          <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="rgba(255,255,255,0.1)"
                              strokeWidth="3"
                            />
                            <path
                              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              fill="none"
                              stroke="#10b981"
                              strokeWidth="3"
                              strokeDasharray={`${currentUser.stats.winRate}, 100`}
                            />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-xl font-bold text-white">{currentUser.stats.winRate}%</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-500" />
                            <span className="text-sm text-slate-400">{currentUser.stats.totalWins} Wins</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <span className="text-sm text-slate-400">{currentUser.stats.totalLosses} Losses</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="glass-card rounded-xl p-6">
                      <h4 className="text-sm font-semibold text-white mb-4">Performance Stats</h4>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-slate-400">Win Streak</span>
                            <span className="text-white font-medium">{winStreak} matches</span>
                          </div>
                          <div className="h-2 bg-white/10 rounded-full">
                            <div className="h-full bg-emerald-500 rounded-full" style={{ width: '60%' }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-slate-400">Best Win</span>
                            <span className="text-amber-400 font-medium">${bestWin.toLocaleString()}</span>
                          </div>
                          <div className="h-2 bg-white/10 rounded-full">
                            <div className="h-full bg-amber-500 rounded-full" style={{ width: '80%' }} />
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-slate-400">Avg. Score</span>
                            <span className="text-white font-medium">3.2 goals</span>
                          </div>
                          <div className="h-2 bg-white/10 rounded-full">
                            <div className="h-full bg-blue-500 rounded-full" style={{ width: '70%' }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card rounded-xl p-6">
                    <h4 className="text-sm font-semibold text-white mb-4">Monthly Performance</h4>
                    <div className="grid grid-cols-7 gap-2">
                      {Array.from({ length: 28 }).map((_, i) => {
                        const intensity = Math.random()
                        return (
                          <div 
                            key={i}
                            className={`aspect-square rounded-lg transition-all hover:scale-110 ${
                              intensity > 0.7 ? 'bg-emerald-500' :
                              intensity > 0.4 ? 'bg-emerald-500/50' :
                              'bg-white/10'
                            }`}
                            title={`Day ${i + 1}: ${intensity > 0.7 ? 'High' : intensity > 0.4 ? 'Medium' : 'Low'} activity`}
                          />
                        )
                      })}
                    </div>
                    <div className="flex items-center gap-4 mt-4 text-xs text-slate-500">
                      <span>Less</span>
                      <div className="flex gap-1">
                        <div className="w-3 h-3 rounded bg-white/10" />
                        <div className="w-3 h-3 rounded bg-emerald-500/50" />
                        <div className="w-3 h-3 rounded bg-emerald-500" />
                      </div>
                      <span>More</span>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'history' && (
                <div className="glass-card rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Match History</h3>

                  {matchHistory.length > 0 ? (
                    <div className="space-y-3">
                      {matchHistory.map((match) => (
                        <div key={match.id} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                            match.result === 'win' ? 'bg-emerald-500/10' : 'bg-red-500/10'
                          }`}>
                            {match.result === 'win' ? (
                              <Trophy className="w-5 h-5 text-emerald-400" />
                            ) : (
                              <Swords className="w-5 h-5 text-red-400" />
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium text-white">vs {match.opponent}</p>
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                                match.result === 'win' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                              }`}>
                                {match.result.toUpperCase()}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-slate-500">
                              <span>{match.tournament}</span>
                              <span>•</span>
                              <span>{new Date(match.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className="text-sm font-semibold text-white">{match.score}</p>
                            {match.earnings > 0 && (
                              <p className="text-xs text-amber-400">+${match.earnings.toLocaleString()}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <EmptyState 
                      type="calendar"
                      title="No Match History"
                      description="Your completed matches will appear here."
                    />
                  )}
                </div>
              )}

              {activeTab === 'achievements' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    { icon: Trophy, title: 'First Victory', desc: 'Win your first match', unlocked: true, color: 'from-amber-500/20 to-amber-600/20' },
                    { icon: Zap, title: 'Win Streak', desc: 'Win 5 matches in a row', unlocked: true, color: 'from-blue-500/20 to-blue-600/20' },
                    { icon: Star, title: 'Rising Star', desc: 'Reach Platinum rank', unlocked: true, color: 'from-purple-500/20 to-purple-600/20' },
                    { icon: Shield, title: 'Veteran', desc: 'Play 100 matches', unlocked: false, color: 'from-slate-500/20 to-slate-600/20' },
                    { icon: TrendingUp, title: 'Big Earner', desc: 'Earn $10,000 total', unlocked: true, color: 'from-[var(--brand-400)]/20 to-[var(--brand-600)]/20' },
                    { icon: Award, title: 'Champion', desc: 'Reach Champion rank', unlocked: false, color: 'from-slate-500/20 to-slate-600/20' },
                  ].map((achievement, i) => {
                    const Icon = achievement.icon
                    return (
                      <div 
                        key={i} 
                        className={`glass-card rounded-xl p-6 transition-all ${
                          achievement.unlocked ? 'hover-lift' : 'opacity-50'
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${achievement.color} flex items-center justify-center mb-4`}>
                          <Icon className={`w-6 h-6 ${achievement.unlocked ? 'text-white' : 'text-slate-500'}`} />
                        </div>
                        <h4 className="text-sm font-semibold text-white mb-1">{achievement.title}</h4>
                        <p className="text-xs text-slate-400">{achievement.desc}</p>
                        {achievement.unlocked && (
                          <span className="inline-block mt-3 px-2 py-1 rounded-full bg-[rgba(255,90,31,0.2)] text-[var(--brand-400)] text-[10px] font-medium">
                            Unlocked
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  )
}
