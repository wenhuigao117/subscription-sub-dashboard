import type { Subscription } from '../types'

interface Props { subs: Subscription[] }

export default function StatsCards({ subs }: Props) {
  const active = subs.filter(s => s.status === 'active')
  const totalRevenue = active.reduce((sum, s) => sum + s.monthlyPrice, 0)
  const gifted = active.filter(s => s.gifted).length
  const tier3 = active.filter(s => s.tier === 'Tier 3').length
  const cards = [
    { label: 'Active Subscribers', value: active.length, color: 'text-green-400' },
    { label: 'Monthly Revenue', value: '$' + totalRevenue.toFixed(2), color: 'text-purple-400' },
    { label: 'Gifted Subs', value: gifted, color: 'text-yellow-400' },
    { label: 'Tier 3 Subs', value: tier3, color: 'text-pink-400' },
  ]
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map(c => (
        <div key={c.label} className="bg-gray-900 rounded-xl p-5 border border-gray-800">
          <p className="text-gray-400 text-sm">{c.label}</p>
          <p className={"text-3xl font-bold mt-1 " + c.color}>{c.value}</p>
        </div>
      ))}
    </div>
  )
}
