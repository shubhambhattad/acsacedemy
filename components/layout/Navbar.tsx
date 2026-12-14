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
            <div className="dropdown-menu dropdown-grouped">
              <span className="dropdown-group-title">Government Exams</span>
              <a href="/courses?cat=banking#courses" onClick={closeMenu}>Banking</a>
              <a href="/courses?cat=ssc#courses" onClick={closeMenu}>SSC</a>
              <a href="/courses?cat=railway#courses" onClick={closeMenu}>Railway (RRB)</a>
              <a href="/courses?cat=insurance#courses" onClick={closeMenu}>Insurance</a>
              <a href="/courses?cat=post#courses" onClick={closeMenu}>Post Office</a>
              <a href="/courses?cat=defence#courses" onClick={closeMenu}>Defence</a>
              <span className="dropdown-group-title">Educational Entrance Exams</span>
              <a href="/courses?cat=mba#courses" onClick={closeMenu}>MBA</a>
              <a href="/courses?cat=integrated#courses" onClick={closeMenu}>BBA + MBA Integrated</a>
              <a href="/courses?cat=law#courses" onClick={closeMenu}>Law</a>
              <a href="/courses?cat=mca#courses" onClick={closeMenu}>MCA</a>
              <a href="/courses?cat=hotel#courses" onClick={closeMenu}>Hotel Management</a>
              <a href="/courses?cat=bba#courses" onClick={closeMenu}>BBA</a>
            </div>
          </li>
          <li><Link href="/assessment" className="nav-link" onClick={closeMenu}>Assessment</Link></li>
          <li><Link href="/success-stories" className="nav-link" onClick={closeMenu}>Success Stories</Link></li>
          <li><Link href="/faculty" className="nav-link" onClick={closeMenu}>Faculty</Link></li>
          <li><Link href="/blog" className="nav-link" onClick={closeMenu}>Blogs</Link></li>
          <li><Link href="/youtube" className="nav-link" onClick={closeMenu}>YouTube</Link></li>
          <li><Link href="/contact" className="nav-link" onClick={closeMenu}>Contact</Link></li>
          <li className="nav-mobile-phones">
            <a href="tel:+918149895185">📞 +91 8149895185</a>
            <a href="tel:+918788775007">📞 +91 8788775007</a>
          </li>
        </ul>

        <div className="nav-actions">
          <div className="nav-phone">
            <a href="tel:+918149895185">📞 +91 8149895185</a>
            <a href="tel:+918788775007">📞 +91 8788775007</a>
          </div>
          <Link href="/#counselling" className="btn-enroll magnetic" onClick={closeMenu}>Enroll Now</Link>
          <button className={`nav-toggle${menuOpen ? ' open' : ''}`} id="navToggle" aria-label="Menu" onClick={toggleMenu}>
            <span ref={el => { spansRef.current[0] = el }}></span>
            <span ref={el => { spansRef.current[1] = el }}></span>
            <span ref={el => { spansRef.current[2] = el }}></span>
          </button>
        </div>
      </nav>
      <style>{`
        .dropdown-menu.dropdown-grouped { display: grid; grid-template-rows: repeat(7, auto); grid-auto-flow: column; min-width: 460px; padding: 14px 6px; }
        .dropdown-group-title { display: block; padding: 6px 20px 8px; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #0B3D91; border-bottom: 1px solid var(--gray-100, #f1f5f9); margin: 0 12px 4px; }
        @media (max-width: 768px) {
          .dropdown-menu.dropdown-grouped { display: block; min-width: 0; padding: 8px 0; }
          .dropdown-group-title { color: inherit; opacity: 0.7; border: 0; margin: 6px 0 0; }
        }
      `}</style>
    </header>
  )
}
