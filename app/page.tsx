import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
const SpendingChart = dynamic(() => import('../components/SpendingChart'), { ssr: false })

export default function DashboardPage() {
  const [summary, setSummary] = useState<any>(null)

  useEffect(() => {
    // placeholder for loading summary
    setSummary([{ name: 'Food', value: 120 }, { name: 'Travel', value: 300 }])
  }, [])

  return (
    <main className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Boost Receipts — Dashboard</h1>
      {summary ? <SpendingChart data={summary} /> : <p>Loading...</p>}
    </main>
  )
}
