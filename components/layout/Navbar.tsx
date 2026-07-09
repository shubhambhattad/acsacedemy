'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import gsap from 'gsap'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const spansRef = useRef<(HTMLSpanElement | null)[]>([])
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleMenu = () => {
    const next = !menuOpen
    setMenuOpen(next)
    const spans = spansRef.current
    if (next) {
      gsap.to(spans[0], { rotate: 45, y: 7, duration: 0.3 })
      gsap.to(spans[1], { opacity: 0, duration: 0.2 })
      gsap.to(spans[2], { rotate: -45, y: -7, duration: 0.3 })
    } else {
      spans.forEach(s => s && gsap.to(s, { rotate: 0, y: 0, opacity: 1, duration: 0.3 }))
    }
  }

  const closeMenu = () => {
    if (!menuOpen) return
    setMenuOpen(false)
    spansRef.current.forEach(s => s && gsap.to(s, { rotate: 0, y: 0, opacity: 1, duration: 0.3 }))
  }

  const showScrolled = !isHome || scrolled

  return (
    <header className={`navbar${showScrolled ? ' scrolled' : ''}`} id="navbar">
      <nav className="nav-container">
        <Link href="/" className="nav-logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Image src="/images/logo.jpeg" alt="ACS Academy" className="nav-logo-img" width={160} height={50} priority />
        </Link>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
          <li><Link href="/" className="nav-link" onClick={closeMenu}>Home</Link></li>
          <li><Link href="/about" className="nav-link" onClick={closeMenu}>About Us</Link></li>
          <li className="dropdown">
            <Link href="/courses" className="nav-link" onClick={closeMenu}>Courses <i className="fas fa-chevron-down"></i></Link>
            <div className="dropdown-menu">
              <Link href="/courses" onClick={closeMenu}>Banking Exams</Link>
              <Link href="/courses" onClick={closeMenu}>SSC &amp; Govt</Link>
              <Link href="/courses" onClick={closeMenu}>MBA Entrance</Link>
              <Link href="/courses" onClick={closeMenu}>Defence</Link>
              <Link href="/courses" onClick={closeMenu}>Law Entrance</Link>
              <Link href="/courses" onClick={closeMenu}>MCA / IT</Link>
              <Link href="/courses" onClick={closeMenu}>CUET / BBA</Link>
            </div>
          </li>
          <li><Link href="/assessment" className="nav-link" onClick={closeMenu}>Free Test</Link></li>
          <li><Link href="/courses" className="nav-link" onClick={closeMenu}>Test Series</Link></li>
          <li><Link href="/success-stories" className="nav-link" onClick={closeMenu}>Success Stories</Link></li>
          <li><Link href="/faculty" className="nav-link" onClick={closeMenu}>Faculty</Link></li>
          <li><Link href="/blog" className="nav-link" onClick={closeMenu}>Blogs</Link></li>
          <li><Link href="/youtube" className="nav-link" onClick={closeMenu}>YouTube</Link></li>
          <li><Link href="/contact" className="nav-link" onClick={closeMenu}>Contact</Link></li>
        </ul>

        <div className="nav-actions">
          <a href="tel:+918149895185" className="nav-phone"><i className="fas fa-phone"></i> +91 81498 95185</a>
          <Link href="/#counselling" className="btn-enroll magnetic" onClick={closeMenu}>Enroll Now</Link>
          <button className={`nav-toggle${menuOpen ? ' open' : ''}`} id="navToggle" aria-label="Menu" onClick={toggleMenu}>
            <span ref={el => { spansRef.current[0] = el }}></span>
            <span ref={el => { spansRef.current[1] = el }}></span>
            <span ref={el => { spansRef.current[2] = el }}></span>
          </button>
        </div>
      </nav>
    </header>
  )
}
