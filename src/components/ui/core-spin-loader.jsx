'use client'

import React, { useState, useEffect } from 'react'

export function CoreSpinLoader() {
  const [loadingText, setLoadingText] = useState('Başlatılıyor')

  useEffect(() => {
    const states = ['Güvenlik Duvarı Aktif...', 'Sistemler Kontrol Ediliyor...', 'Veri Füzyonu Başlıyor...', 'Şifreleme Tamamlandı...', 'Ortam Hazır.']
    let i = 0
    const interval = setInterval(() => {
      i = (i + 1) % states.length
      setLoadingText(states[i])
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-[200px] gap-8">
      <div className="relative w-20 h-20 flex items-center justify-center">

        {/* Base Glow */}
        <div className="absolute inset-0 rounded-full blur-xl animate-pulse bg-violet-500/20" />

        {/* Outer Dashed Ring */}
        <div className="absolute inset-0 rounded-full border border-dashed border-violet-500/40 animate-[spin_10s_linear_infinite]" />

        {/* Main Arc */}
        <div className="absolute inset-1 rounded-full border-2 border-transparent border-t-violet-500 shadow-[0_0_10px_rgba(139,92,246,0.4)] animate-[spin_2s_linear_infinite]" />

        {/* Reverse Arc */}
        <div className="absolute inset-3 rounded-full border-2 border-transparent border-b-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.4)] animate-[spin_3s_linear_infinite_reverse]" />

        {/* Inner Fast Ring */}
        <div className="absolute inset-5 rounded-full border border-transparent border-l-white/50 animate-[spin_1s_ease-in-out_infinite]" />

        {/* Orbital Dot */}
        <div className="absolute inset-0 animate-[spin_4s_linear_infinite]">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-violet-400 shadow-[0_0_6px_rgba(167,139,250,0.8)]" />
        </div>

        {/* Center Core */}
        <div className="absolute w-2 h-2 rounded-full animate-pulse bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
      </div>

      {/* Text */}
      <div className="flex flex-col items-center gap-1 h-8 justify-center">
        <span
          key={loadingText}
          className="text-[10px] font-medium tracking-[0.3em] uppercase text-violet-200/70 animate-in fade-in slide-in-from-bottom-2 duration-500"
        >
          {loadingText}
        </span>
      </div>
    </div>
  )
}
