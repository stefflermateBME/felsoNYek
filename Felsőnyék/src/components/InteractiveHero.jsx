import React from 'react'

export default function InteractiveHero({ title, subtitle, image = '/webvadfotok/20230501_074719.jpg' }) {
  return (
    <section className="hero relative mb-8">
      <img src={image} alt="Tolnai-dombsági tájkép" className="w-full object-cover max-h-[520px]" loading="lazy" />
      <div className="overlay" aria-hidden="true" />
      <div className="container absolute inset-0 flex items-center">
        <div className="text-white max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-extrabold drop-shadow-lg site-title">{title}</h1>
          <p className="mt-3 text-lg">{subtitle}</p>
          <div className="mt-5 flex gap-3">
            <a href="/membership" className="btn-accent">
              Csatlakozás
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
