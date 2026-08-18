'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import Modal from '@/components/Modal'
import Toast from '@/components/Toast'
import SkeletonCard from '@/components/SkeletonCard'
import EmptyState from '@/components/EmptyState'
import { adminUsers, tournaments, disputes } from '@/data/mockData'
import { Users, Swords, ShieldAlert, Search, Filter, ChevronDown, CheckCircle, XCircle, Clock, Eye, Ban, UserCheck } from 'lucide-react'

export default function AdminPage() {
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('users')
  const [searchQuery, setSearchQuery] = useState('')
  const [toast, setToast] = useState(null)
  const [selectedItem, setSelectedItem] = useState(null)
  const [actionModalOpen, setActionModalOpen] = useState(false)
  const [actionType, setActionType] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const filteredUsers = adminUsers.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredTournaments = tournaments.filter(t =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredDisputes = disputes.filter(d =>
    d.reason.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAction = (item, action) => {
    setSelectedItem(item)
    setActionType(action)
    setActionModalOpen(true)
  }

  const confirmAction = () => {
    setActionModalOpen(false)
    const messages = {
      suspend: `User ${selectedItem?.name} suspended successfully`,
      activate: `User ${selectedItem?.name} activated successfully`,
      resolve: 'Dispute resolved successfully',
      reject: 'Dispute rejected',
      delete: 'Tournament deleted'
    }
    setToast({ message: messages[actionType] || 'Action completed', type: actionType === 'suspend' || actionType === 'reject' ? 'warning' : 'success' })
    setSelectedItem(null)
  }

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-[rgba(255,90,31,0.2)] text-[var(--brand-400)] border-[rgba(255,90,31,0.3)]',
      suspended: 'bg-red-500/20 text-red-400 border-red-500/30',
      pending: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      under_review: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      resolved: 'bg-[rgba(255,90,31,0.2)] text-[var(--brand-400)] border-[rgba(255,90,31,0.3)]',
      open: 'bg-red-500/20 text-red-400 border-red-500/30'
    }
    return styles[status] || styles.active
  }

  const tabs = [
    { id: 'users', label: 'Users', icon: Users, count: adminUsers.length },
    { id: 'tournaments', label: 'Tournaments', icon: Swords, count: tournaments.length },
    { id: 'disputes', label: 'Disputes', icon: ShieldAlert, count: disputes.length }
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <Sidebar />

      <main className="lg:ml-64 pt-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1">Admin Panel</h1>
              <p className="text-slate-400">Manage users, tournaments, and disputes</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[rgba(255,90,31,0.1)] border border-[rgba(255,90,31,0.2)]">
              <UserCheck className="w-4 h-4 text-[var(--brand-400)]" />
              <span className="text-sm text-[var(--brand-400)] font-medium">Admin Access</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 bg-white/5 rounded-xl p-1 w-fit">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.id 
                      ? 'bg-[var(--brand-600)] text-white' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                    activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-400'
                  }`}>
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Search */}
          <div className="glass-card rounded-xl p-4 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search ${activeTab}...`}
                className="w-full pl-11 pr-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[var(--brand-400)] focus:ring-2 focus:ring-[rgba(255,90,31,0.2)] transition-all"
              />
            </div>
          </div>

          {loading ? (
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="glass-card rounded-xl p-4 animate-pulse h-16" />
              ))}
            </div>
          ) : (
            <>
              {/* Users Table */}
              {activeTab === 'users' && (
                <div className="glass-card rounded-xl overflow-hidden">
                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/5">
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">User</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Dream League ID</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Role</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Tournaments</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Joined</th>
                          <th className="text-right px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {filteredUsers.map((user) => (
                          <tr key={user.id} className="hover:bg-white/5 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--brand-400)] to-[var(--brand-600)] flex items-center justify-center text-white text-xs font-bold">
                                  {user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                                </div>
                                <div>
                                  <p className="text-sm font-medium text-white">{user.name}</p>
                                  <p className="text-xs text-slate-500">@{user.username}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-400">{user.dreamLeagueId}</td>
                            <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${
                                user.role === 'admin' ? 'bg-purple-500/20 text-purple-400' :
                                user.role === 'moderator' ? 'bg-blue-500/20 text-blue-400' :
                                'bg-white/10 text-slate-400'
                              }`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadge(user.status)}`}>
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-400">{user.tournaments}</td>
                            <td className="px-6 py-4 text-sm text-slate-400">
                              {new Date(user.joinDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button 
                                  onClick={() => handleAction(user, user.status === 'active' ? 'suspend' : 'activate')}
                                  className={`p-2 rounded-lg transition-colors ${
                                    user.status === 'active' 
                                      ? 'hover:bg-red-500/10 text-slate-400 hover:text-red-400' 
                                      : 'hover:bg-emerald-500/10 text-slate-400 hover:text-emerald-400'
                                  }`}
                                  title={user.status === 'active' ? 'Suspend' : 'Activate'}
                                >
                                  {user.status === 'active' ? <Ban className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                                </button>
                                <button className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors" title="View Details">
                                  <Eye className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {filteredUsers.length === 0 && (
                    <EmptyState type="search" title="No users found" description="Try adjusting your search." />
                  )}
                </div>
              )}

              {/* Tournaments Table */}
              {activeTab === 'tournaments' && (
                <div className="glass-card rounded-xl overflow-hidden">
                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/5">
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Tournament</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Players</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Prize Pool</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Start Date</th>
                          <th className="text-right px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {filteredTournaments.map((tournament) => (
                          <tr key={tournament.id} className="hover:bg-white/5 transition-colors">
                            <td className="px-6 py-4">
                              <div>
                                <p className="text-sm font-medium text-white">{tournament.name}</p>
                                <p className="text-xs text-slate-500">{tournament.organizer} • {tournament.format}</p>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadge(tournament.status)}`}>
                                {tournament.status === 'ongoing' ? 'Live' : tournament.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-400">
                              {tournament.currentPlayers}/{tournament.maxPlayers}
                            </td>
                            <td className="px-6 py-4 text-sm font-medium text-emerald-400">
                              ${tournament.prizePool.toLocaleString()}
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-400">
                              {new Date(tournament.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors" title="Edit">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => handleAction(tournament, 'delete')}
                                  className="p-2 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
                                  title="Delete"
                                >
                                  <XCircle className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {filteredTournaments.length === 0 && (
                    <EmptyState type="search" title="No tournaments found" description="Try adjusting your search." />
                  )}
                </div>
              )}

              {/* Disputes Table */}
              {activeTab === 'disputes' && (
                <div className="glass-card rounded-xl overflow-hidden">
                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/5">
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Dispute ID</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Reported By</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Reason</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                          <th className="text-left px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Date</th>
                          <th className="text-right px-6 py-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {filteredDisputes.map((dispute) => (
                          <tr key={dispute.id} className="hover:bg-white/5 transition-colors">
                            <td className="px-6 py-4">
                              <p className="text-sm font-mono text-slate-300">{dispute.id}</p>
                              <p className="text-xs text-slate-500">Match: {dispute.matchId}</p>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[var(--brand-400)] to-[var(--brand-600)] flex items-center justify-center text-white text-[10px] font-bold">
                                  {dispute.reportedBy.substring(0, 2).toUpperCase()}
                                </div>
                                <span className="text-sm text-slate-400">{dispute.reportedBy}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <p className="text-sm text-white max-w-xs truncate">{dispute.reason}</p>
                              <p className="text-xs text-slate-500">vs {dispute.reportedAgainst}</p>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusBadge(dispute.status)}`}>
                                {dispute.status.replace('_', ' ')}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-400">
                              {new Date(dispute.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <button 
                                  onClick={() => handleAction(dispute, 'resolve')}
                                  className="p-2 rounded-lg hover:bg-emerald-500/10 text-slate-400 hover:text-emerald-400 transition-colors"
                                  title="Resolve"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => handleAction(dispute, 'reject')}
                                  className="p-2 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
                                  title="Reject"
                                >
                                  <XCircle className="w-4 h-4" />
                                </button>
                                <button className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors" title="View Details">
                                  <Eye className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {filteredDisputes.length === 0 && (
                    <EmptyState type="search" title="No disputes found" description="Try adjusting your search." />
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </main>

      {/* Action Confirmation Modal */}
      <Modal 
        isOpen={actionModalOpen} 
        onClose={() => setActionModalOpen(false)} 
        title="Confirm Action"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-400">
            Are you sure you want to {actionType} {selectedItem?.name || selectedItem?.id}?
          </p>

          {actionType === 'suspend' && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
              <p className="text-sm text-red-400">This will prevent the user from accessing the platform.</p>
            </div>
          )}

          {actionType === 'resolve' && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3">
              <p className="text-sm text-emerald-400">This will mark the dispute as resolved and notify both parties.</p>
            </div>
          )}

          <div className="flex gap-3">
            <button 
              onClick={() => setActionModalOpen(false)}
              className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all border border-white/10"
            >
              Cancel
            </button>
            <button 
              onClick={confirmAction}
              className={`flex-1 py-3 rounded-xl font-medium transition-all hover:shadow-lg ${
                actionType === 'suspend' || actionType === 'reject' || actionType === 'delete'
                  ? 'bg-red-600 hover:bg-red-500 text-white hover:shadow-red-500/25'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white hover:shadow-emerald-500/25'
              }`}
            >
              Confirm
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
