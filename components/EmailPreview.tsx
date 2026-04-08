'use client'

import { useState } from 'react'
import { Politician } from '@/lib/data'
import { getEmailTemplate, Lang } from '@/lib/emails'

interface Props {
  politician: Politician
}

export default function EmailPreview({ politician }: Props) {
  const [lang, setLang] = useState<Lang>('en')
  const [copied, setCopied] = useState(false)

  const template = getEmailTemplate(politician, lang)

  const handleCopy = async () => {
    const full = `Subject: ${template.subject}\n\nTo: ${politician.email}\n\n${template.body}`
    await navigator.clipboard.writeText(full)
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  const handleMailto = () => {
    const url = `mailto:${politician.email}?subject=${encodeURIComponent(template.subject)}&body=${encodeURIComponent(template.body)}`
    window.open(url)
  }

  return (
    <div className="mt-8 animate-fade-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-white/30">Step 3</p>
          <h3 className="font-display font-semibold text-[#f0ece4] mt-0.5">Your Email</h3>
        </div>

        {/* Language toggle */}
        <div className="flex items-center gap-1 p-1 bg-white/5 rounded-xl border border-white/10">
          {(['en', 'ur'] as Lang[]).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 ${
                lang === l
                  ? 'bg-[#16a34a] text-white shadow-sm'
                  : 'text-white/50 hover:text-white/80'
              }`}
            >
              {l === 'en' ? 'English' : 'اردو'}
            </button>
          ))}
        </div>
      </div>

      {/* Email card */}
      <div className={`rounded-2xl border border-white/10 bg-white/5 overflow-hidden ${lang === 'ur' ? 'rtl' : 'ltr'}`}>
        {/* Subject bar */}
        <div className="px-5 py-3.5 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-white/30 uppercase tracking-widest flex-shrink-0">
              {lang === 'ur' ? 'موضوع' : 'Subject'}
            </span>
            <span className="text-sm text-[#f0ece4] font-medium">{template.subject}</span>
          </div>
          <div className="flex items-center gap-3 mt-1.5">
            <span className="text-xs font-medium text-white/30 uppercase tracking-widest flex-shrink-0">
              {lang === 'ur' ? 'بھیجیں' : 'To'}
            </span>
            <span className="text-xs text-[#16a34a]/80 font-mono">{politician.email}</span>
          </div>
        </div>

        {/* Body */}
        <div className="px-5 py-4">
          <pre className={`text-sm text-white/75 leading-7 whitespace-pre-wrap font-body ${lang === 'ur' ? 'text-right' : ''}`}>
            {template.body}
          </pre>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 mt-4">
        <button
          onClick={handleCopy}
          className={`
            flex-1 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2
            ${copied
              ? 'bg-[#16a34a] text-white border border-[#16a34a]'
              : 'bg-[#16a34a] text-white hover:bg-[#15803d] border border-[#16a34a]'
            }
          `}
        >
          {copied ? (
            <>
              <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
                <path d="M1 6L5 10L13 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="3" width="9" height="10" rx="1.5" stroke="white" strokeWidth="1.3"/>
                <path d="M4 3V2.5A1.5 1.5 0 0 1 5.5 1h7A1.5 1.5 0 0 1 14 2.5v7A1.5 1.5 0 0 1 12.5 11H12" stroke="white" strokeWidth="1.3"/>
              </svg>
              Copy Email
            </>
          )}
        </button>

        <button
          onClick={handleMailto}
          className="flex-1 py-3.5 rounded-xl text-sm font-medium border border-white/15 text-white/70 hover:text-white hover:border-white/30 transition-all duration-200 flex items-center justify-center gap-2"
        >
          <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
            <rect x="1" y="1.5" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
            <path d="M1 3.5L7 7.5L13 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          Open in Mail
        </button>
      </div>

      <p className="text-center text-xs text-white/25 mt-3">
        Copy the email and paste it — or open directly in your mail app
      </p>
    </div>
  )
}
