import { useState, useEffect } from 'react'
import type { Status, Subscription } from './types'
import SubscriptionList from './components/SubscriptionList'
import StatsCards from './components/StatsCards'
import RevenueChart from './components/RevenueChart'
import TierDistribution from './components/TierDistribution'

const API = 'http://localhost:4000/api/subscriptions'

export default function App() {
  const [subs, setSubs] = useState<Subscription[]>([])
  const [filter, setFilter] = useState<Status | 'all'>('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(API)
      .then(r => r.json())
      .then(data => { setSubs(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const handleCancel = async (id: string) => {
    const res = await fetch(API + '/' + id + '/cancel', { method: 'PATCH' })
    const updated = await res.json()
    setSubs(prev => prev.map(s => s._id === id ? updated : s))
  }

  const handleReactivate = async (id: string) => {
    const res = await fetch(API + '/' + id + '/reactivate', { method: 'PATCH' })
    const updated = await res.json()
    setSubs(prev => prev.map(s => s._id === id ? updated : s))
  }

  const filtered = filter === 'all' ? subs : subs.filter(s => s.status === filter)

  if (loading) return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center">
      <p className="text-gray-400">Loading...</p>
    </div>
  )

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="bg-gray-900 border-b border-purple-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center font-bold text-sm">T</div>
            <h1 className="text-xl font-bold">Subscription Dashboard</h1>
          </div>
          <span className="text-gray-400 text-sm">Channel: WenhuiStreams</span>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <StatsCards subs={subs} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RevenueChart subs={subs} />
          <TierDistribution subs={subs} />
        </div>
        <div>
          <div className="flex gap-2 mb-4">
            {(["all", "active", "cancelled", "expired"] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={"px-4 py-1.5 rounded-full text-sm font-medium transition-colors " + (filter === f ? "bg-purple-600 text-white" : "bg-gray-800 text-gray-400 hover:bg-gray-700")}>
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <SubscriptionList subs={filtered} onCancel={handleCancel} onReactivate={handleReactivate} />
        </div>
      </main>
    </div>
  )
}
