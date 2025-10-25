import React, {useRef, useEffect, useState} from 'react'

export default function Reveal({children, className=''}){
  const ref = useRef()
  const [visible, setVisible] = useState(false)

  useEffect(()=>{
    const el = ref.current
    if(!el) return
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          setVisible(true)
          obs.unobserve(el)
        }
      })
    }, {threshold: 0.12})
    obs.observe(el)
    return ()=> obs.disconnect()
  }, [])

  return (
    <div ref={ref} className={`${className} transition-transform duration-700 ease-out opacity-0 translate-y-6 ${visible? 'opacity-100 translate-y-0' : ''}`}>
      {children}
    </div>
  )
}
