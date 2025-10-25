import React from 'react'

const Feature = ({title, children}) => (
  <div className="p-6 bg-white/60 rounded-xl shadow">
    <h3 className="font-semibold text-lg">{title}</h3>
    <p className="mt-3 text-sm text-gray-700">{children}</p>
  </div>
)

export default function Features(){
  return (
    <section id="features" className="py-16">
      <div className="grid md:grid-cols-3 gap-6">
        <Feature title="Scout locations">Satellite maps and crowd-sourced notes for every region.</Feature>
        <Feature title="Gear marketplace">Buy and sell used gear with local pickup options.</Feature>
        <Feature title="Community">Share sightings, stories, and schedule trips with others.</Feature>
      </div>
    </section>
  )
}
