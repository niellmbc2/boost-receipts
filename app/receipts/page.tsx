'use client'
import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabaseClient'
import ReceiptCard from '../../components/ReceiptCard'

export default function ReceiptsPage() {
  const [files, setFiles] = useState<any[]>([])

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from('receipts').select('*').order('created_at', { ascending: false })
      setFiles(data || [])
    }
    load()
  }, [])

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const key = `${Date.now()}_${file.name}`
    const { error } = await supabase.storage.from('receipts').upload(key, file)
    if (error) {
      console.error('Upload error', error)
      return
    }
    const { data } = supabase.storage.from('receipts').getPublicUrl(key)
    const url = (data as any).publicUrl
    await supabase.from('receipts').insert([{ filename: file.name, url }])
    const { data: newList } = await supabase.from('receipts').select('*').order('created_at', { ascending: false })
    setFiles(newList || [])
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-3">Receipts</h2>
      <input type="file" accept="image/*,application/pdf" onChange={handleUpload} />
      <div className="mt-4 space-y-2">
        {files.map((r: any) => (
          <ReceiptCard key={r.id} receipt={r} />
        ))}
      </div>
    </div>
  )
}
