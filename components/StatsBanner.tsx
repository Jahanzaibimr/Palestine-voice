export default function StatsBanner() {
  const stats = [
    { value: '45,000+', label: 'Lives lost' },
    { value: '1.9M+', label: 'Displaced' },
    { value: '70%', label: 'Women & children' },
    { value: '500+', label: 'Days of siege' },
  ]

  return (
    <div className="w-full border-y border-white/8 py-5 mb-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto px-6">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display text-2xl font-bold text-[#EF4444]">{s.value}</p>
            <p className="text-xs text-white/35 mt-1 tracking-wide">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
