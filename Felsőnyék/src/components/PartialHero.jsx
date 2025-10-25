import React from 'react'

export default function PartialHero({ image = '/webvadfotok/20230717_054135.jpg', children }) {
  return (
    <div className="w-full overflow-hidden rounded-lg mb-8">
      <div className="relative h-56 md:h-72 lg:h-80">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${image})`, filter: 'brightness(0.55)' }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" aria-hidden="true" />
        <div className="absolute inset-0 flex items-center">
          <div className="container">
            <div className="text-white max-w-2xl">{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
