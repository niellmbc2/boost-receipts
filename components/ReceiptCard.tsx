export default function ReceiptCard({ receipt }: { receipt: any }) {
  return (
    <div className="p-3 bg-white rounded shadow-sm flex items-center gap-4">
      <img src={receipt.url} alt={receipt.filename} className="w-20 h-20 object-cover rounded" />
      <div>
        <div className="font-medium">{receipt.vendor || 'Unknown vendor'}</div>
        <div className="text-sm text-gray-600">{receipt.amount ? `$${receipt.amount}` : 'No amount'}</div>
      </div>
    </div>
  )
}
