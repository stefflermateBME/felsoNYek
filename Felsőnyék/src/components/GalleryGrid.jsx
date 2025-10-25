import React, { useMemo, useState } from 'react'

const defaultAlt = 'Felsőnyék-Fürgedi Vadásztársaság galériaképe'

const normalizeImages = (images) =>
  images.map((item, index) => {
    if (typeof item === 'string') {
      return { src: item, alt: `${defaultAlt} #${index + 1}` }
    }

    const { src, alt } = item
    return {
      src,
      alt: alt || `${defaultAlt} #${index + 1}`
    }
  })

export default function GalleryGrid({ images }) {
  const normalized = useMemo(() => normalizeImages(images), [images])
  const [open, setOpen] = useState(false)
  const [index, setIndex] = useState(0)

  const handleOpen = (position) => {
    setIndex(position)
    setOpen(true)
  }

  const closeModal = () => setOpen(false)
  const showPrev = () => setIndex((current) => (current - 1 + normalized.length) % normalized.length)
  const showNext = () => setIndex((current) => (current + 1) % normalized.length)

  return (
    <div>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {normalized.map((image, i) => (
          <button
            key={image.src}
            type="button"
            onClick={() => handleOpen(i)}
            className="group relative block overflow-hidden rounded-[18px] border border-white/5 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe2a3]"
            aria-label={`Galériakép megnyitása: ${image.alt}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute bottom-3 left-3 text-xs uppercase tracking-[0.3em] text-slate-100/75">
              Megtekintés
            </span>
          </button>
        ))}
      </div>

      {open && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Galéria nagyított nézet"
        >
          <div className="max-w-4xl w-full relative">
            <img
              src={normalized[index].src}
              alt={normalized[index].alt}
              className="w-full h-auto rounded-[24px] shadow-2xl border border-white/10"
            />
            <button
              type="button"
              onClick={closeModal}
              className="absolute top-4 right-4 bg-white/90 rounded-full px-4 py-2 text-sm font-semibold text-slate-900 shadow hover:bg-white"
            >
              Bezárás
            </button>
            <div className="absolute inset-y-0 left-4 flex items-center">
              <button
                type="button"
                onClick={showPrev}
                className="bg-white/90 rounded-full p-3 text-xl text-slate-900 shadow hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe2a3]"
                aria-label="Előző kép"
              >
                ‹
              </button>
            </div>
            <div className="absolute inset-y-0 right-4 flex items-center">
              <button
                type="button"
                onClick={showNext}
                className="bg-white/90 rounded-full p-3 text-xl text-slate-900 shadow hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ffe2a3]"
                aria-label="Következő kép"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
