import { useEffect, useState } from 'react'
import Footer from './components/Footer.tsx'
import Header from './components/Header.tsx'
import Hero from './components/Hero.tsx'
import Masters from './components/Masters.tsx'
import Quiet from './components/Quiet.tsx'
import RequestForm from './components/RequestForm.tsx'
import Services from './components/Services.tsx'
import Visit from './components/Visit.tsx'
import Works from './components/Works.tsx'

export default function App() {
  const [service, setService] = useState('')

  // Мягкое появление блоков с data-show
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) {
        e.target.classList.add('shown')
        observer.unobserve(e.target)
      }
    }, { rootMargin: '0px 0px -15%' })
    document.querySelectorAll('[data-show]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip" href="#main">К содержанию</a>
      <Header />
      <main id="main">
        <Hero />
        <Quiet />
        <Services onPick={setService} />
        <Visit />
        <Masters />
        <Works />
        <RequestForm service={service} onServiceChange={setService} />
      </main>
      <Footer />
    </>
  )
}
