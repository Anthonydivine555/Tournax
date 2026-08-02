'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import Toast from '@/components/Toast'
import Modal from '@/components/Modal'
import { matches, currentUser } from '@/data/mockData'
import { ArrowLeft, Clock, User, Upload, Send, ShieldAlert, CheckCircle, XCircle, Swords, AlertTriangle } from 'lucide-react'

export default function MatchPage() {
  const params = useParams()
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [disputeModalOpen, setDisputeModalOpen] = useState(false)
  const [confirmModalOpen, setConfirmModalOpen] = useState(false)
  const [scoreA, setScoreA] = useState('')
  const [scoreB, setScoreB] = useState('')
  const [screenshot, setScreenshot] = useState(null)
  const [disputeReason, setDisputeReason] = useState('')

  const match = matches.find(m => m.id === params.id) || matches[0]

  const isPlayerA = match.playerA.id === currentUser.id
  const opponent = isPlayerA ? match.playerB : match.playerA
  const myScore = isPlayerA ? scoreA : scoreB
  const opponentScore = isPlayerA ? scoreB : scoreA

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [])

  const handleSubmitResult = (e) => {
    e.preventDefault()
    setToast({ message: 'Result submitted successfully! Awaiting opponent confirmation.', type: 'success' })
  }

  const handleConfirmResult = () => {
    setConfirmModalOpen(false)
    setToast({ message: 'Result confirmed! Match completed.', type: 'success' })
  }

  const handleDispute = () => {
    setDisputeModalOpen(false)
    setToast({ message: 'Dispute filed. Our team will review within 24 hours.', type: 'warning' })
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setScreenshot(file.name)
      setToast({ message: `Screenshot "${file.name}" uploaded successfully`, type: 'success' })
    }
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <Sidebar />

      <main className="lg:ml-64 pt-16 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back Link */}
          <Link href="/dashboard" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-emerald-400 transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>

          {loading ? (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-8 animate-pulse h-64" />
              <div className="glass-card rounded-xl p-8 animate-pulse h-48" />
            </div>
          ) : (
            <>
              {/* Match Header */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 mb-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 text-xs font-medium border border-amber-500/30">
                    {match.round}
                  </span>
                  <div className="flex items-center gap-2 text-sm text-slate-400">
                    <Clock className="w-4 h-4" />
                    Deadline: {new Date(match.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex-1 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center text-white text-xl font-bold mx-auto mb-3">
                      {currentUser.avatar}
                    </div>
                    <p className="text-lg font-semibold text-white">{currentUser.name}</p>
                    <p className="text-sm text-emerald-400">You</p>
                  </div>

                  <div className="px-6">
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-2">
                      <Swords className="w-7 h-7 text-slate-400" />
                    </div>
                    <p className="text-xs text-slate-500 text-center uppercase tracking-wider">VS</p>
                  </div>

                  <div className="flex-1 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xl font-bold mx-auto mb-3">
                      {opponent.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                    </div>
                    <p className="text-lg font-semibold text-white">{opponent.name}</p>
                    <p className="text-sm text-slate-400">Opponent</p>
                  </div>
                </div>
              </div>

              {/* Submit Result */}
              <div className="glass-card rounded-2xl p-6 sm:p-8 mb-6">
                <h3 className="text-xl font-semibold text-white mb-6">Submit Match Result</h3>

                <form onSubmit={handleSubmitResult} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Your Score</label>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        value={scoreA}
                        onChange={(e) => setScoreA(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-center text-2xl font-bold placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">Opponent Score</label>
                      <input
                        type="number"
                        min="0"
                        max="20"
                        value={scoreB}
                        onChange={(e) => setScoreB(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-center text-2xl font-bold placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                        placeholder="0"
                      />
                    </div>
                  </div>

                  {/* Screenshot Upload */}
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Upload Screenshot (Required)</label>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="screenshot-upload"
                      />
                      <label 
                        htmlFor="screenshot-upload"
                        className="flex items-center justify-center gap-2 w-full py-4 rounded-xl border-2 border-dashed border-white/20 hover:border-emerald-500/50 bg-white/5 hover:bg-emerald-500/5 text-slate-400 hover:text-emerald-400 transition-all cursor-pointer"
                      >
                        <Upload className="w-5 h-5" />
                        {screenshot ? screenshot : 'Click to upload match screenshot'}
                      </label>
                    </div>
                    <p className="text-xs text-slate-500 mt-2">Upload a screenshot showing the final match score for verification.</p>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-all hover:shadow-lg hover:shadow-emerald-500/25 flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Submit Result
                  </button>
                </form>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button 
                  onClick={() => setConfirmModalOpen(true)}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-emerald-500/10 border border-white/10 hover:border-emerald-500/30 text-white transition-all"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  Confirm Opponent Result
                </button>
                <button 
                  onClick={() => setDisputeModalOpen(true)}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 text-white transition-all"
                >
                  <ShieldAlert className="w-5 h-5 text-red-400" />
                  File Dispute
                </button>
              </div>

              {/* Match Rules */}
              <div className="glass-card rounded-xl p-6 mt-6">
                <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  Match Rules
                </h4>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span>
                    Both players must submit results within the deadline.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span>
                    Screenshots are mandatory for result verification.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span>
                    Disputes must be filed within 2 hours of result submission.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span>
                    Unplayed matches result in disqualification for both players.
                  </li>
                </ul>
              </div>
            </>
          )}
        </div>
      </main>

      {/* Confirm Modal */}
      <Modal 
        isOpen={confirmModalOpen} 
        onClose={() => setConfirmModalOpen(false)} 
        title="Confirm Opponent Result"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-400">
            Are you sure you want to confirm the result submitted by your opponent? 
            This action cannot be undone.
          </p>
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3">
            <p className="text-sm text-emerald-400">
              By confirming, you agree that the match result is accurate and fair.
            </p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setConfirmModalOpen(false)}
              className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all border border-white/10"
            >
              Cancel
            </button>
            <button 
              onClick={handleConfirmResult}
              className="flex-1 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition-all hover:shadow-lg hover:shadow-emerald-500/25"
            >
              Confirm Result
            </button>
          </div>
        </div>
      </Modal>

      {/* Dispute Modal */}
      <Modal 
        isOpen={disputeModalOpen} 
        onClose={() => setDisputeModalOpen(false)} 
        title="File Dispute"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-sm text-slate-400">
            Please provide a detailed reason for your dispute. Our moderation team will review 
            your case within 24 hours.
          </p>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Reason for Dispute</label>
            <select 
              value={disputeReason}
              onChange={(e) => setDisputeReason(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-emerald-500/50 mb-3"
            >
              <option value="">Select a reason...</option>
              <option value="incorrect_score">Incorrect score submitted</option>
              <option value="no_match">Match was not played</option>
              <option value="cheating">Suspected cheating</option>
              <option value="no_show">Opponent did not show up</option>
              <option value="other">Other reason</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Additional Details</label>
            <textarea
              rows={4}
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 resize-none"
              placeholder="Describe what happened during the match..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Evidence (Optional)</label>
            <div className="relative">
              <input
                type="file"
                accept="image/*,video/*"
                className="hidden"
                id="dispute-evidence"
              />
              <label 
                htmlFor="dispute-evidence"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-dashed border-white/20 hover:border-red-500/50 bg-white/5 hover:bg-red-500/5 text-slate-400 hover:text-red-400 transition-all cursor-pointer"
              >
                <Upload className="w-5 h-5" />
                Upload evidence (screenshot/video)
              </label>
            </div>
          </div>

          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
            <p className="text-sm text-red-400">
              False disputes may result in penalties including account suspension.
            </p>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={() => setDisputeModalOpen(false)}
              className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-all border border-white/10"
            >
              Cancel
            </button>
            <button 
              onClick={handleDispute}
              className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-medium transition-all hover:shadow-lg hover:shadow-red-500/25"
            >
              File Dispute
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
