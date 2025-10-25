import React from 'react'

export default function FullHero({
  image = '/webvadfotok/20230501_074719.jpg',
  title,
  subtitle,
  eyebrow = 'Tolnai-dombság • Magyarország',
  badge = '1996 óta'
}) {
  return (
    <header
      className="relative w-full flex items-center py-12 md:py-20 hero"
      style={{
        backgroundImage: `url(${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="overlay" aria-hidden="true" />
      <div className="floating-badge">{badge}</div>
      <div className="container relative z-10">
        <div className="max-w-3xl space-y-4 fade-up show">
          {eyebrow && <span className="section-title">{eyebrow}</span>}
          {title && (
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight drop-shadow-xl text-white">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="text-lg md:text-xl text-slate-100/85 max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </header>
  )
}
