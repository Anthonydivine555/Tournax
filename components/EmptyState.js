import { Inbox, Search, Calendar, Trophy } from 'lucide-react'

export default function EmptyState({ type = 'default', title, description, action }) {
  const icons = {
    default: <Inbox className="w-12 h-12 text-slate-600" />,
    search: <Search className="w-12 h-12 text-slate-600" />,
    calendar: <Calendar className="w-12 h-12 text-slate-600" />,
    tournament: <Trophy className="w-12 h-12 text-slate-600" />
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
        {icons[type]}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title || 'Nothing here yet'}</h3>
      <p className="text-sm text-slate-400 max-w-sm mb-6">{description || 'Check back later for updates.'}</p>
      {action}
    </div>
  )
}
