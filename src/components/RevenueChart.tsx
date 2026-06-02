import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import type { Subscription } from '../types'

interface Props { subs: Subscription[] }

export default function RevenueChart({ subs }: Props) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']
  const base2 = subs.filter(s => s.status === 'active').reduce((sum, s) => sum + s.monthlyPrice, 0)
  const data = months.map((month, i) => ({ month, revenue: +(base2 * (0.7 + i * 0.06)).toFixed(2) }))
  return (
    <div className="bg-gray-900 rounded-xl p-5 border border-gray-800">
      <h2 className="text-lg font-semibold mb-4">Monthly Revenue Trend</h2>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="month" stroke="#6b7280" />
          <YAxis stroke="#6b7280" tickFormatter={(v) => '$' + v} />
          <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151' }}
            formatter={(v) => ['$' + v, 'Revenue']} />
          <Line type="monotone" dataKey="revenue" stroke="#a855f7" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
