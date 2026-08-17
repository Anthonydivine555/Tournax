'use client'

import { Wallet, ArrowUpRight, ArrowDownRight, TrendingUp } from 'lucide-react'

export default function WalletCard({ balance, change = 0 }) {
  const isPositive = change >= 0

  return (
    <div className="glass-card rounded-xl p-6 hover-lift">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[rgba(255,90,31,0.2)] flex items-center justify-center">
            <Wallet className="w-5 h-5 text-[var(--brand-400)]" />
          </div>
          <div>
            <p className="text-sm text-slate-400">Total Balance</p>
            <h3 className="text-2xl font-bold text-white">${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</h3>
          </div>
        </div>
        <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
          isPositive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {isPositive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
          {isPositive ? '+' : ''}{change}%
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[var(--brand-600)] hover:bg-[var(--brand)] text-white text-sm font-medium transition-all shadow-lg hover:shadow-[var(--brand)]/25">
          <ArrowDownRight className="w-4 h-4" />
          Deposit
        </button>
        <button className="flex items-center justify-center gap-2 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-all border border-white/10">
          <ArrowUpRight className="w-4 h-4" />
          Withdraw
        </button>
      </div>
    </div>
  )
}
