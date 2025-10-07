'use client'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'

export default function SpendingChart({ data }: { data: any[] }) {
  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042']
  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" outerRadius={80} fill="#8884d8">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
