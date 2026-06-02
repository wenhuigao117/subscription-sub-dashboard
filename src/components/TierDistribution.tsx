import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import type { Subscription } from '../types'

interface Props { subs: Subscription[] }
const COLORS = ['#a855f7', '#7c3aed', '#4c1d95']

export default function TierDistribution({ subs }: Props) {
  const active = subs.filter(s => s.status === 'active')
  const data = ['Tier 1', 'Tier 2', 'Tier 3'].map(tier => ({
    name: tier, value: active.filter(s => s.tier === tier).length
  })).filter(d => d.value > 0)
  return (
    <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
      <h2 className="text-lg font-semibold mb-4">Tier Distribution</h2>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151' }} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
