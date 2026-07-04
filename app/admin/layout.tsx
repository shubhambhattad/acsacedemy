'use client'

import { useState, useEffect } from 'react'
import { useSession, signOut } from '@/lib/auth-client'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import './admin.css'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = useSession()
  const router = useRouter()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    if (!isPending) {
      if (!session) {
        router.push('/auth/sign-in')
      } else if (session.user.role !== 'admin') {
        router.push('/')
      }
    }
  }, [session, isPending, router])

  useEffect(() => {
    setSidebarOpen(false)
  }, [pathname])

  if (isPending) {
    return (
      <div className="admin-layout">
        <div className="admin-main" style={{ marginLeft: 0 }}>
          <div className="admin-loading">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!session || session.user.role !== 'admin') {
    return null
  }

  const handleSignOut = async () => {
    await signOut()
    router.push('/auth/sign-in')
  }

  const navLinks = [
    { href: '/admin', icon: 'fas fa-th-large', label: 'Dashboard' },
    { href: '/admin/leads', icon: 'fas fa-phone-alt', label: 'Counselling Leads' },
    { href: '/admin/assessments', icon: 'fas fa-chart-bar', label: 'Assessments' },
    { href: '/admin/users', icon: 'fas fa-users', label: 'Users' },
  ]

  return (
    <div className="admin-layout">
      <div
        className={`admin-sidebar-overlay${sidebarOpen ? ' open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <aside className={`admin-sidebar${sidebarOpen ? ' open' : ''}`}>
        <div className="admin-sidebar-header">
          <Link href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.jpeg" alt="ACS Academy" />
          </Link>
          <p>Admin Dashboard</p>
        </div>

        <nav className="admin-nav">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`admin-nav-link${pathname === link.href ? ' active' : ''}`}
            >
              <i className={link.icon}></i>
              {link.label}
            </Link>
          ))}

          <div className="admin-nav-divider" />

          <Link href="/" className="admin-nav-link">
            <i className="fas fa-globe"></i>
            View Website
          </Link>
        </nav>

        <div className="admin-sidebar-footer">
          <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginBottom: '0.5rem' }}>
            Signed in as <strong style={{ color: '#fff' }}>{session.user.name}</strong>
          </div>
          <button className="admin-signout-btn" onClick={handleSignOut}>
            <i className="fas fa-sign-out-alt"></i>
            Sign Out
          </button>
        </div>
      </aside>

      <main className="admin-main">
        {children}
      </main>

      <button
        className="admin-mobile-toggle"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label="Toggle sidebar"
      >
        <i className={`fas ${sidebarOpen ? 'fa-times' : 'fa-bars'}`}></i>
      </button>
    </div>
  )
}
