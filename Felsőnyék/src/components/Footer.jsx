import React from 'react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="pb-10">
      <div className="container">
        <div className="glass flex flex-col md:flex-row items-center md:items-start justify-between gap-6 px-6 py-8 md:px-10 md:py-10">
          <div className="space-y-2 text-center md:text-left">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-200/70">Felsőnyék-Fürgedi Vadásztársaság</p>
            <p className="text-2xl font-semibold text-white">Felelős vadgazdálkodás a Tolnai-dombságban.</p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-slate-200/75">
            <a href="/imprint" className="hover:text-white transition-colors">
              Impresszum
            </a>
            <span className="hidden md:block text-slate-200/40">|</span>
            <a href="/documents" className="hover:text-white transition-colors">
              Dokumentumok
            </a>
            <span className="hidden md:block text-slate-200/40">|</span>
            <a href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </a>
          </div>
        </div>
        <div className="mt-6 text-center text-xs text-slate-300/60">
          © {currentYear} Felsőnyék-Fürgedi Vadásztársaság · Minden jog fenntartva
        </div>
      </div>
    </footer>
  )
}
