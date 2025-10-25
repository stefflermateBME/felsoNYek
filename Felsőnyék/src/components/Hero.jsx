import React from 'react'

export default function Hero(){
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Find the perfect hunting spot, gear, and partners</h1>
          <p className="mt-6 text-lg text-gray-700">Discover hand-picked locations, track sightings, and connect with fellow hunters — all in one modern app designed for outdoorspeople.</p>
          <div className="mt-8 flex gap-3">
            <button className="bg-teal-600 text-white px-5 py-3 rounded-md shadow">Get started</button>
            <button className="px-5 py-3 rounded-md border">Learn more</button>
          </div>
          <div className="mt-8 flex items-center gap-4 text-sm text-gray-600">
            <div className="w-12 h-12 bg-white rounded-full shadow flex items-center justify-center">🏹</div>
            <div>
              <strong>Trusted by local guides</strong>
              <div className="text-xs">Join thousands of outdoor enthusiasts</div>
            </div>
          </div>
        </div>
        <div className="order-first md:order-last">
          <div className="w-full h-64 md:h-96 bg-[url('https://images.unsplash.com/photo-1526406915895-51e7a3b84f49?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=')] bg-cover bg-center rounded-xl shadow-lg"></div>
        </div>
      </div>
    </section>
  )
}
