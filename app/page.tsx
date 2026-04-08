'use client'

import { useState } from 'react'
import { countries, Country, Politician } from '@/lib/data'
import CountryCard from '@/components/CountryCard'
import PoliticianCard from '@/components/PoliticianCard'
import EmailPreview from '@/components/EmailPreview'
import StatsBanner from '@/components/StatsBanner'

export default function Home() {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null)
  const [selectedPol, setSelectedPol] = useState<Politician | null>(null)

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country)
    setSelectedPol(null)
  }

  return (
    <main className="relative min-h-screen z-10">
      {/* Gradient top glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#16a34a]/8 blur-[120px] pointer-events-none" />
      <div className="fixed top-0 right-0 w-[300px] h-[200px] bg-[#EF4444]/5 blur-[100px] pointer-events-none" />

      <div className="max-w-2xl mx-auto px-5 py-14">

        {/* Hero */}
        <div className="text-center mb-10 anim-start animate-fade-up">
          {/* Palestine flag bar */}
          <div className="flex justify-center gap-0.5 mb-6">
            <div className="w-8 h-1.5 rounded-full bg-[#111]" />
            <div className="w-8 h-1.5 rounded-full bg-white/70" />
            <div className="w-8 h-1.5 rounded-full bg-[#16a34a]" />
            <div className="w-8 h-1.5 rounded-full bg-[#EF4444]" />
          </div>

          <p className="text-xs tracking-[0.25em] uppercase text-white/30 mb-3 font-medium">
            Make Your Voice Count
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-[#f0ece4] leading-tight mb-4">
            Demand a<br />
            <span className="text-[#16a34a]">Ceasefire</span> Now
          </h1>
          <p className="text-white/45 text-base leading-relaxed max-w-md mx-auto">
            Email world leaders directly. Pre-written templates in English & Urdu.
            Takes less than 60 seconds.
          </p>
        </div>

        {/* Stats */}
        <div className="anim-start animate-fade-up delay-100">
          <StatsBanner />
        </div>

        {/* Step 1 */}
        <div className="anim-start animate-fade-up delay-200">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-6 rounded-full bg-[#16a34a]/20 border border-[#16a34a]/40 flex items-center justify-center text-[10px] font-bold text-[#4ade80]">
              1
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-white/30">Step 1</p>
              <h2 className="font-display font-semibold text-[#f0ece4] text-lg leading-tight">
                Choose a country
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-10">
            {countries.map((c) => (
              <CountryCard
                key={c.id}
                country={c}
                selected={selectedCountry?.id === c.id}
                onClick={() => handleCountrySelect(c)}
              />
            ))}
          </div>
        </div>

        {/* Step 2 — Politicians */}
        {selectedCountry && (
          <div className="anim-start animate-fade-up mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-6 rounded-full bg-[#16a34a]/20 border border-[#16a34a]/40 flex items-center justify-center text-[10px] font-bold text-[#4ade80]">
                2
              </div>
              <div>
                <p className="text-xs tracking-widest uppercase text-white/30">Step 2</p>
                <h2 className="font-display font-semibold text-[#f0ece4] text-lg leading-tight">
                  Choose a leader to email
                </h2>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              {selectedCountry.politicians.map((pol) => (
                <PoliticianCard
                  key={pol.id}
                  politician={pol}
                  selected={selectedPol?.id === pol.id}
                  onClick={() => setSelectedPol(pol)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Step 3 — Email */}
        {selectedPol && (
          <EmailPreview politician={selectedPol} />
        )}

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-white/8 text-center">
          <p className="text-xs text-white/20 leading-relaxed">
            Built to amplify civilian voices. Share this page to spread awareness.<br />
            Data sourced from UN OCHA and human rights organizations.
          </p>
          <div className="flex justify-center gap-4 mt-4">
            <a
              href="https://www.unrwa.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/25 hover:text-white/50 transition-colors"
            >
              UNRWA →
            </a>
            <a
              href="https://www.amnesty.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/25 hover:text-white/50 transition-colors"
            >
              Amnesty International →
            </a>
            <a
              href="https://www.msf.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/25 hover:text-white/50 transition-colors"
            >
              Médecins Sans Frontières →
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
