import React,{useEffect} from 'react'
export default function ScrollyContainer({chapters,onActive}) {
  useEffect(()=>{
    const observer=new IntersectionObserver(entries=>{
      const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0]
      if(visible) onActive(Number(visible.target.dataset.chapter))
    },{threshold:[0.25,0.5,0.75]})
    document.querySelectorAll('[data-chapter]').forEach(el=>observer.observe(el))
    return ()=>observer.disconnect()
  },[onActive])
  return <div className="story">{chapters.map((c,i)=><article className="story-card" data-chapter={i} key={c.title}><span className="chapter">BAB {i+1}</span><h2>{c.title}</h2><p>{c.text}</p></article>)}</div>
}
