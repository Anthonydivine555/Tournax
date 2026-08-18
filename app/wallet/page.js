'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import Toast from '@/components/Toast'
import Modal from '@/components/Modal'
import SkeletonCard from '@/components/SkeletonCard'
import EmptyState from '@/components/EmptyState'
import { currentUser, transactions } from '@/data/mockData'
import { Wallet, ArrowUpRight, ArrowDownRight, TrendingUp, CreditCard, Banknote, Clock, ChevronRight, DollarSign, Activity } from 'lucide-react'

export default function WalletPage() {
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [depositModalOpen, setDepositModalOpen] = useState(false)
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false)
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('credit_card')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  const filteredTransactions = transactions.filter(t => {
    if (filter === 'all') return true
    return t.type === filter
  })

  const handleDeposit = (e) => {
    e.preventDefault()
    setDepositModalOpen(false)
    setToast({ message: `Deposit of $${amount} initiated successfully!`, type: 'success' })
    setAmount('')
  }

  const handleWithdrawal = (e) => {
    e.preventDefault()
    setWithdrawModalOpen(false)
    setToast({ message: `Withdrawal of $${amount} requested. Processing within 24 hours.`, type: 'success' })
    setAmount('')
  }

  const getTransactionIcon = (type) => {
    switch (type) {
      case 'deposit': return <ArrowDownRight className="w-5 h-5 text-emerald-400" />
      case 'withdrawal': return <ArrowUpRight className="w-5 h-5 text-red-400" />
      case 'prize': return <TrendingUp className="w-5 h-5 text-amber-400" />
      case 'entry_fee': return <ArrowUpRight className="w-5 h-5 text-slate-400" />
      default: return <Activity className="w-5 h-5 text-slate-400" />
    }
  }

  const getTransactionColor = (type) => {
    switch (type) {
      case 'deposit': return 'text-emerald-400'
      case 'withdrawal': return 'text-red-400'
      case 'prize': return 'text-amber-400'
      case 'entry_fee': return 'text-slate-400'
      default: return 'text-slate-400'
    }
  }

  const totalDeposits = transactions.filter(t => t.type === 'deposit').reduce((sum, t) => sum + t.amount, 0)
  const totalPrizes = transactions.filter(t => t.type === 'prize').reduce((sum, t) => sum + t.amount, 0)
  const totalFees = Math.abs(transactions.filter(t => t.type === 'entry_fee').reduce((sum, t) => sum + t.amount, 0))
  const totalWithdrawals = Math.abs(transactions.filter(t => t.type === 'withdrawal').reduce((sum, t) => sum + t.amount, 0))

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <Sidebar />

      <main className="lg:ml-64 pt-16 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white mb-1">Wallet</h1>
            <p className="text-slate-400">Manage your funds and view transaction history</p>
          </div>

          {loading ? (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-8 animate-pulse h-48" />
              <div className="glass-card rounded-xl p-8 animate-pulse h-64" />
            </div>
          ) : (
            <>
              {/* Balance Card */}
              <div className="glass-card rounded-2xl p-4 sm:p-8 mb-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[rgba(255,90,31,0.2)] to-[rgba(255,90,31,0.1)] border  border-[rgba(255,90,31,0.2)] flex items-center justify-center">
                      <Wallet className="w-8 h-8 text-[var(--brand-400)]" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 mb-1">Available Balance</p>
                      <h2 className="text-4xl font-bold text-white">
                        ${currentUser.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </h2>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button 
                      onClick={() => setDepositModalOpen(true)}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--brand-600)] hover:bg-[var(--brand-400)] text-white font-semibold transition-all hover:shadow-lg hover:shadow-[rgba(255,90,31,0.2)]"
                    >
                      <ArrowDownRight className="w-5 h-5" />
                      Deposit
                    </button>
                    <button 
                      onClick={() => setWithdrawModalOpen(true)}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold transition-all border border-white/10"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                      Withdraw
                    </button>
                  </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/5">
                  <div className="text-center">
                    <p className="text-xs text-slate-500 mb-1">Total Deposits</p>
                    <p className="text-lg font-semibold text-emerald-400">${totalDeposits.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-slate-500 mb-1">Prize Winnings</p>
                    <p className="text-lg font-semibold text-amber-400">${totalPrizes.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-slate-500 mb-1">Entry Fees</p>
                    <p className="text-lg font-semibold text-slate-400">${totalFees.toLocaleString()}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-slate-500 mb-1">Withdrawn</p>
                    <p className="text-lg font-semibold text-red-400">${totalWithdrawals.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Transaction History */}
              <div className="glass-card rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                  <h3 className="text-lg font-semibold text-white">Transaction History</h3>
                  <div className="flex gap-2 flex-wrap">
                    {['all', 'deposit', 'prize', 'entry_fee', 'withdrawal'].map((f) => (
                      <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize ${
                          filter === f 
                            ? 'bg-[var(--brand-600)] text-white' 
                            : 'bg-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        {f === 'entry_fee' ? 'Fees' : f}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredTransactions.length > 0 ? (
                  <div className="space-y-3">
                    {filteredTransactions.map((tx) => (
                      <div key={tx.id} className="flex items-center gap-4 p-3 md:p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          tx.type === 'deposit' ? 'bg-emerald-500/10' :
                          tx.type === 'prize' ? 'bg-amber-500/10' :
                          tx.type === 'withdrawal' ? 'bg-red-500/10' :
                          'bg-white/5'
                        }`}>
                          {getTransactionIcon(tx.type)}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-medium text-white">{tx.description}</p>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                              tx.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' :
                              tx.status === 'pending' ? 'bg-amber-500/20 text-amber-400' :
                              'bg-red-500/20 text-red-400'
                            }`}>
                              {tx.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-slate-500">
                            <span>{tx.method}</span>
                            <span>•</span>
                            <span>{new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className={`text-sm font-semibold ${getTransactionColor(tx.type)}`}>
                            {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </p>
                          <p className="text-xs text-slate-500">{tx.type === 'entry_fee' ? 'Entry Fee' : tx.type}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState 
                    type="default"
                    title="No Transactions"
                    description="Your transaction history will appear here."
                  />
                )}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Deposit Modal */}
      <Modal 
        isOpen={depositModalOpen} 
        onClose={() => setDepositModalOpen(false)} 
        title="Deposit Funds"
        size="sm"
      >
        <form onSubmit={handleDeposit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Amount</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="number"
                min="10"
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                placeholder="0.00"
              />
            </div>
            <p className="text-xs text-slate-500 mt-1">Minimum deposit: $10.00</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Payment Method</label>
            <div className="space-y-2">
              {[
                { id: 'credit_card', label: 'Credit Card', icon: CreditCard },
                { id: 'paypal', label: 'PayPal', icon: Wallet },
                { id: 'crypto', label: 'Cryptocurrency', icon: Banknote }
              ].map((m) => {
                const Icon = m.icon
                return (
                  <label 
                    key={m.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                      method === m.id 
                        ? 'bg-emerald-500/10 border-emerald-500/30' 
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <input 
                      type="radio" 
                      name="method" 
                      value={m.id}
                      checked={method === m.id}
                      onChange={(e) => setMethod(e.target.value)}
                      className="text-emerald-500 focus:ring-emerald-500"
                    />
                    <Icon className="w-5 h-5 text-slate-400" />
                    <span className="text-sm text-white">{m.label}</span>
                  </label>
                )
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-all hover:shadow-lg hover:shadow-emerald-500/25"
          >
            Proceed to Payment
          </button>
        </form>
      </Modal>

      {/* Withdraw Modal */}
      <Modal 
        isOpen={withdrawModalOpen} 
        onClose={() => setWithdrawModalOpen(false)} 
        title="Withdraw Funds"
        size="sm"
      >
        <form onSubmit={handleWithdrawal} className="space-y-4">
          <div className="bg-white/5 rounded-lg p-4 mb-4">
            <p className="text-sm text-slate-400">Available Balance</p>
            <p className="text-2xl font-bold text-white">${currentUser.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Amount</label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input
                type="number"
                min="50"
                max={currentUser.balance}
                step="0.01"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-[var(--brand-400)] focus:ring-2 focus:ring-[rgba(255,90,31,0.2)] transition-all"
                placeholder="0.00"
              />
            </div>
            <p className="text-xs text-slate-500 mt-1">Minimum withdrawal: $50.00</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Withdrawal Method</label>
            <select className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:[var(--brand-400)]">
              <option>Bank Transfer</option>
              <option>PayPal</option>
              <option>Cryptocurrency</option>
            </select>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
            <p className="text-sm text-amber-400">
              Withdrawals are processed within 24-48 hours. A 2% fee applies.
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[var(--brand-600)] hover:bg-[var(--brand-400)] text-white font-semibold transition-all hover:shadow-lg hover:shadow-[rgba(255,90,31,0.2)]"
          >
            Request Withdrawal
          </button>
        </form>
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
