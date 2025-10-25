import React from 'react'

const formatDate = (value) =>
  new Date(value + 'T00:00:00').toLocaleDateString('hu-HU', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

export default function NewsCard({ item }) {
  return (
    <article
      id={item.id}
      className="rounded-[18px] border border-white/10 bg-white/5 backdrop-blur px-5 py-6 md:px-6 md:py-7 flex flex-col md:flex-row md:items-center md:gap-6 hover:border-white/18 transition-colors"
    >
      {item.image ? (
        <div className="md:w-48 md:flex-shrink-0">
          <img
            loading="lazy"
            src={item.image}
            alt={item.imageAlt}
            className="w-full h-32 md:h-36 object-cover rounded-[14px] border border-white/10"
          />
        </div>
      ) : (
        <div className="md:w-48 md:flex-shrink-0 h-32 md:h-36 rounded-[14px] border border-dashed border-white/10 flex items-center justify-center text-xs uppercase tracking-[0.2em] text-slate-200/60">
          Nincs kép
        </div>
      )}
      <div className="mt-4 md:mt-0 space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-slate-200/60">
          {formatDate(item.date)}
        </p>
        <h2 className="text-xl font-semibold text-white">{item.title}</h2>
        <p className="muted text-sm leading-relaxed">{item.summary}</p>
      </div>
    </article>
  )
}
