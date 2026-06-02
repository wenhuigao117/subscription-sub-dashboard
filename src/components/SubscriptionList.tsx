import type { Subscription } from '../types'

interface Props {
  subs: Subscription[]
  onCancel: (id: string) => void
  onReactivate: (id: string) => void
}

const tierColors: Record<string, string> = {
  'Tier 1': 'bg-purple-900 text-purple-300',
  'Tier 2': 'bg-indigo-900 text-indigo-300',
  'Tier 3': 'bg-pink-900 text-pink-300',
}

const statusColors: Record<string, string> = {
  active: 'text-green-400',
  cancelled: 'text-red-400',
  expired: 'text-gray-400',
}

export default function SubscriptionList({ subs, onCancel, onReactivate }: Props) {
  if (subs.length === 0) return <div className="text-center text-gray-500 py-12">No subscriptions found.</div>
  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-800 text-gray-400">
          <tr>{['User','Tier','Status','Since','Renewal','Price','Gifted','Action'].map(h => (
            <th key={h} className="px-4 py-3 text-left font-medium">{h}</th>
          ))}</tr>
        </thead>
        <tbody className="divide-y divide-gray-800">
          {subs.map(s => (
            <tr key={s._id} className="hover:bg-gray-800 transition-colors">
              <td className="px-4 py-3 font-medium">{s.username}</td>
              <td className="px-4 py-3"><span className={"px-2 py-0.5 rounded text-xs font-medium " + tierColors[s.tier]}>{s.tier}</span></td>
              <td className={"px-4 py-3 font-medium " + statusColors[s.status]}>{s.status.charAt(0).toUpperCase() + s.status.slice(1)}</td>
              <td className="px-4 py-3 text-gray-400">{s.startDate}</td>
              <td className="px-4 py-3 text-gray-400">{s.renewalDate}</td>
              <td className="px-4 py-3 text-purple-400 font-medium">${s.monthlyPrice}/mo</td>
              <td className="px-4 py-3">{s.gifted ? '🎁 Yes' : '—'}</td>
              <td className="px-4 py-3">
                {s.status === 'active'
                  ? <button onClick={() => onCancel(s._id)} className="text-xs px-3 py-1 bg-red-900 text-red-300 rounded hover:bg-red-800">Cancel</button>
                  : <button onClick={() => onReactivate(s._id)} className="text-xs px-3 py-1 bg-green-900 text-green-300 rounded hover:bg-green-800">Reactivate</button>
                }
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
