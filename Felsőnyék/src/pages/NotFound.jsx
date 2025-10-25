import React from 'react'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <div className="container py-20 text-center space-y-4">
      <SEO
        title="Oldal nem található"
        description="A kért oldal sajnos nem érhető el. Visszatérhetsz a kezdőlapra vagy választhatsz a menüpontok közül."
        url="/404"
        type="error"
      />
      <h1 className="text-5xl font-bold text-gray-900">404</h1>
      <p className="text-lg text-gray-600">A kért oldal sajnos nem található.</p>
      <a href="/" className="btn">
        Vissza a kezdőlapra
      </a>
    </div>
  )
}
