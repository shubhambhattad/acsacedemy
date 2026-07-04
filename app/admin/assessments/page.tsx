'use client'

import { useState, useEffect } from 'react'

interface AssessmentSubmission {
  _id: string
  userInfo: {
    name: string
    mobile: string
    email: string
    city: string
    qualification: string
    targetExam: string
    challenge: string
  }
  results: {
    score: number
    maxScore: number
    pct: number
    readiness: string
    readinessColor: string
    correct: number
    wrong: number
    skipped: number
    subjectScores: Record<string, { correct: number; wrong: number; skipped: number; max: number; score: number; pct: number }>
  } | null
  createdAt: string
}

export default function AssessmentsPage() {
  const [submissions, setSubmissions] = useState<AssessmentSubmission[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterExam, setFilterExam] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/leads/assessment')
        if (res.ok) {
          const data = await res.json()
          setSubmissions(data.submissions || [])
        }
      } catch (error) {
        console.error('Error fetching assessments:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const filtered = submissions.filter(s => {
    const matchesSearch = !search ||
      s.userInfo?.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.userInfo?.mobile?.includes(search) ||
      s.userInfo?.email?.toLowerCase().includes(search.toLowerCase())
    const matchesExam = !filterExam || s.userInfo?.targetExam === filterExam
    return matchesSearch && matchesExam
  })

  const exams = [...new Set(submissions.map(s => s.userInfo?.targetExam).filter(Boolean))]

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
    })
  }

  function getScoreColor(pct: number) {
    if (pct >= 67) return '#1fa64a'
    if (pct >= 34) return '#f7931e'
    return '#ff4757'
  }

  if (loading) {
    return (
      <div className="admin-loading">
        <i className="fas fa-spinner fa-spin"></i>
        <p>Loading assessments...</p>
      </div>
    )
  }

  return (
    <>
      <div className="admin-page-header">
        <h1>Assessment Submissions</h1>
        <p>View all assessment test results from website visitors</p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card blue">
          <div className="admin-stat-icon"><i className="fas fa-file-alt"></i></div>
          <div className="admin-stat-value">{submissions.length}</div>
          <div className="admin-stat-label">Total Submissions</div>
        </div>
        <div className="admin-stat-card green">
          <div className="admin-stat-icon"><i className="fas fa-trophy"></i></div>
          <div className="admin-stat-value">
            {submissions.filter(s => s.results && s.results.readiness === 'Advanced').length}
          </div>
          <div className="admin-stat-label">Advanced Level</div>
        </div>
        <div className="admin-stat-card orange">
          <div className="admin-stat-icon"><i className="fas fa-chart-line"></i></div>
          <div className="admin-stat-value">
            {submissions.filter(s => s.results && s.results.readiness === 'Intermediate').length}
          </div>
          <div className="admin-stat-label">Intermediate Level</div>
        </div>
        <div className="admin-stat-card purple">
          <div className="admin-stat-icon"><i className="fas fa-seedling"></i></div>
          <div className="admin-stat-value">
            {submissions.filter(s => s.results && s.results.readiness === 'Beginner').length}
          </div>
          <div className="admin-stat-label">Beginner Level</div>
        </div>
      </div>

      <div className="admin-table-wrap">
        <div className="admin-table-header">
          <h3>All Submissions ({filtered.length})</h3>
          <div className="admin-table-actions">
            <div className="admin-search-wrap">
              <i className="fas fa-search"></i>
              <input
                className="admin-search-input"
                placeholder="Search by name, phone, email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select className="admin-filter-select" value={filterExam} onChange={(e) => setFilterExam(e.target.value)}>
              <option value="">All Exams</option>
              {exams.map(e => <option key={e} value={e}>{e}</option>)}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="admin-empty">
            <i className="fas fa-inbox"></i>
            <p>No submissions found</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th></th>
                  <th>Name</th>
                  <th>Mobile</th>
                  <th>Email</th>
                  <th>Target Exam</th>
                  <th>Score</th>
                  <th>Level</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => {
                  const isExpanded = expandedId === s._id
                  return (
                    <>
                      <tr key={s._id}>
                        <td>
                          <button
                            className="admin-action-btn"
                            onClick={() => setExpandedId(isExpanded ? null : s._id)}
                            title="View details"
                          >
                            <i className={`fas fa-chevron-${isExpanded ? 'up' : 'down'}`}></i>
                          </button>
                        </td>
                        <td className="name-cell">{s.userInfo?.name || '—'}</td>
                        <td>
                          <a href={`tel:${s.userInfo?.mobile}`} style={{ color: '#4f8cff', textDecoration: 'none' }}>
                            {s.userInfo?.mobile || '—'}
                          </a>
                        </td>
                        <td>{s.userInfo?.email || '—'}</td>
                        <td>{s.userInfo?.targetExam || '—'}</td>
                        <td>
                          {s.results ? (
                            <div className="score-indicator">
                              <div className="score-bar">
                                <div
                                  className="score-bar-fill"
                                  style={{ width: `${s.results.pct}%`, background: getScoreColor(s.results.pct) }}
                                />
                              </div>
                              <span className="admin-score-text" style={{ color: getScoreColor(s.results.pct) }}>
                                {s.results.pct}%
                              </span>
                            </div>
                          ) : '—'}
                        </td>
                        <td>
                          {s.results ? (
                            <span className={`status-badge ${s.results.readiness.toLowerCase()}`}>
                              {s.results.readiness}
                            </span>
                          ) : '—'}
                        </td>
                        <td>{formatDate(s.createdAt)}</td>
                        <td>
                          <div className="admin-actions-cell">
                            <a
                              className="admin-action-btn"
                              href={`https://wa.me/91${(s.userInfo?.mobile || '').replace(/\D/g, '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="WhatsApp"
                            >
                              <i className="fab fa-whatsapp"></i>
                            </a>
                            <a className="admin-action-btn" href={`tel:${s.userInfo?.mobile}`} title="Call">
                              <i className="fas fa-phone"></i>
                            </a>
                          </div>
                        </td>
                      </tr>
                      {isExpanded && s.results && (
                        <tr key={`${s._id}-detail`}>
                          <td colSpan={9} style={{ padding: '1rem 1.5rem', background: 'rgba(255,255,255,0.015)' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                              <div>
                                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Student Info</div>
                                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
                                  <div><strong>City:</strong> {s.userInfo?.city || '—'}</div>
                                  <div><strong>Qualification:</strong> {s.userInfo?.qualification || '—'}</div>
                                  <div><strong>Challenge:</strong> {s.userInfo?.challenge || '—'}</div>
                                </div>
                              </div>
                              <div>
                                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Score Breakdown</div>
                                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>
                                  <div>✅ Correct: <strong>{s.results.correct}</strong></div>
                                  <div>❌ Wrong: <strong>{s.results.wrong}</strong></div>
                                  <div>⏭️ Skipped: <strong>{s.results.skipped}</strong></div>
                                  <div>📊 Marks: <strong>{s.results.score}/{s.results.maxScore}</strong></div>
                                </div>
                              </div>
                              <div>
                                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Subject-wise</div>
                                {s.results.subjectScores && Object.entries(s.results.subjectScores).map(([subject, data]) => (
                                  <div key={subject} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', minWidth: '80px' }}>{subject}</span>
                                    <div className="score-bar" style={{ flex: 1 }}>
                                      <div className="score-bar-fill" style={{ width: `${data.pct}%`, background: getScoreColor(data.pct) }} />
                                    </div>
                                    <span style={{ fontSize: '0.7rem', color: getScoreColor(data.pct), minWidth: '30px' }}>{data.pct}%</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}
