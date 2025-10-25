import React, { useState } from 'react'

function Item({ title, children, index }) {
  const [open, setOpen] = useState(false)
  const panelId = `accordion-panel-${index}`
  const triggerId = `accordion-trigger-${index}`

  return (
    <div className="mb-3 rounded-[16px] border border-white/6 bg-white/5 backdrop-blur transition-all duration-300 hover:border-white/12">
      <button
        type="button"
        id={triggerId}
        aria-controls={panelId}
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left text-slate-100/90 font-medium tracking-wide"
      >
        <span>{title}</span>
        <span className="text-lg select-none" aria-hidden="true">
          {open ? '-' : '+'}
        </span>
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        hidden={!open}
        className="px-4 pb-4 text-sm text-slate-100/75"
      >
        {children}
      </div>
    </div>
  )
}

export default function Accordion({ items }) {
  return (
    <div>
      {items.map((item, index) => (
        <Item key={item.title ?? index} index={index} title={item.title}>
          {item.content}
        </Item>
      ))}
    </div>
  )
}
