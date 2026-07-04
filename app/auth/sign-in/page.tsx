'use client'

import { useState } from 'react'
import { signIn } from '@/lib/auth-client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SignInPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await signIn.email({
        email,
        password,
      })
      if (result.error) {
        setError(result.error.message || 'Sign in failed')
      } else {
        router.push('/admin')
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setError('')
    setLoading(true)
    try {
      await signIn.social({
        provider: 'google',
        callbackURL: '/admin',
      })
    } catch (err) {
      console.error(err)
      setError('Google Sign In failed. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-bg-glow g1"></div>
      <div className="auth-bg-glow g2"></div>

      <div className="auth-card glass-card">
        <div className="auth-header">
          <Link href="/" className="auth-logo-link">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.jpeg" alt="ACS Academy" className="auth-logo-img" />
          </Link>
          <h1>Welcome Back</h1>
          <p>Sign in to access the admin dashboard</p>
        </div>

        {error && (
          <div className="auth-error">
            <i className="fas fa-exclamation-circle"></i>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="auth-field">
            <label htmlFor="email">Email Address</label>
            <div className="auth-input-wrap">
              <i className="fas fa-envelope"></i>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@acsacademy.co.in"
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <div className="auth-input-wrap">
              <i className="fas fa-lock"></i>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> Signing in...
              </>
            ) : (
              <>
                <i className="fas fa-sign-in-alt"></i> Sign In
              </>
            )}
          </button>
        </form>

        <div className="auth-divider">or continue with</div>

        <button type="button" onClick={handleGoogleSignIn} className="auth-google-btn" disabled={loading}>
          <i className="fab fa-google"></i> Sign in with Google
        </button>

        <div className="auth-footer">
          <p>Don&apos;t have an account? <Link href="/auth/sign-up">Create Account</Link></p>
          <Link href="/" className="auth-back-link">
            <i className="fas fa-arrow-left"></i> Back to Website
          </Link>
        </div>
      </div>
    </div>
  )
}
