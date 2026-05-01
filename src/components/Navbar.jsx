import { useEffect, useState } from 'react'
import { FaBars, FaXmark } from 'react-icons/fa6'
import { navLinks } from '../assets/siteData'
import useActiveSection from '../hooks/useActiveSection'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const activeId = useActiveSection(navLinks.map((link) => link.id))

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)

      const pageHeight = document.documentElement.scrollHeight - window.innerHeight
      const nextProgress = pageHeight > 0 ? (window.scrollY / pageHeight) * 100 : 0
      setProgress(Math.min(100, Math.max(0, nextProgress)))
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setOpen(false)
    }
  }

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <button type="button" className="brand" onClick={() => goTo('home')}>
          FlexCare
          <span>Physiotherapy Clinic</span>
        </button>

        <nav className={`nav-links ${open ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              className={activeId === link.id ? 'active' : ''}
              onClick={() => goTo(link.id)}
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button type="button" className="menu-btn" onClick={() => setOpen((prev) => !prev)} aria-label="Toggle menu">
          {open ? <FaXmark /> : <FaBars />}
        </button>
      </div>

      <div className="scroll-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }}></span>
      </div>
    </header>
  )
}

export default Navbar
