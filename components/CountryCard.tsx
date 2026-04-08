'use client'

import { Country } from '@/lib/data'

interface Props {
  country: Country
  selected: boolean
  onClick: () => void
}

export default function CountryCard({ country, selected, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`
        relative w-full text-left p-5 rounded-2xl border transition-all duration-200
        ${selected
          ? 'border-[#16a34a] bg-[#16a34a]/10 shadow-[0_0_0_1px_#16a34a]'
          : 'border-white/10 bg-white/5 hover:bg-white/8 hover:border-white/20'
        }
      `}
    >
      <div className="flex items-center gap-3">
        <span className="text-3xl">{country.flag}</span>
        <div>
          <p className="font-display font-semibold text-[#f0ece4] text-base leading-tight">
            {country.name}
          </p>
          <p className="text-xs text-white/40 mt-0.5">{country.desc}</p>
        </div>
      </div>
      {selected && (
        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#16a34a] flex items-center justify-center">
          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      )}
    </button>
  )
}
