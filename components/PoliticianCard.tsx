'use client'

import { Politician } from '@/lib/data'

interface Props {
  politician: Politician
  selected: boolean
  onClick: () => void
}

export default function PoliticianCard({ politician, selected, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`
        relative w-full text-left px-4 py-3.5 rounded-xl border transition-all duration-200 flex items-center gap-4
        ${selected
          ? 'border-[#16a34a] bg-[#16a34a]/10 shadow-[0_0_0_1px_#16a34a]'
          : 'border-white/10 bg-white/5 hover:bg-white/8 hover:border-white/20'
        }
      `}
    >
      {/* Avatar */}
      <div className={`
        flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center
        text-xs font-semibold tracking-wide
        ${selected ? 'bg-[#16a34a]/30 text-[#4ade80]' : 'bg-white/10 text-white/60'}
      `}>
        {politician.initials}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-display font-semibold text-[#f0ece4] text-sm leading-tight">
          {politician.name}
        </p>
        <p className="text-xs text-white/40 mt-0.5">{politician.role}</p>
        <p className="text-xs text-[#16a34a]/70 mt-1 truncate">{politician.email}</p>
      </div>

      {selected && (
        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#16a34a] flex items-center justify-center">
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      )}
    </button>
  )
}
