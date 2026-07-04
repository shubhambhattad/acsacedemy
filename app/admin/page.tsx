'use client'

import { useState, useEffect } from 'react'

interface Stats {
  totalLeads: number
  totalAssessments: number
  totalUsers: number
  newLeadsToday: number
}

interface RecentLead {
  _id: string
  name: string
  phone: string
  exam: string
  createdAt: string
}

interface RecentAssessment {
  _id: string
  userInfo: { name: string; targetExam: string }
  results: { pct: number; readiness: string }
  createdAt: string
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ totalLeads: 0, totalAssessments: 0, totalUsers: 0, newLeadsToday: 0 })
  const [recentLeads, setRecentLeads] = useState<RecentLead[]>([])
  const [recentAssessments, setRecentAssessments] = useState<RecentAssessment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [leadsRes, assessmentsRes] = await Promise.all([
          fetch('/api/leads/counselling'),
          fetch('/api/leads/assessment'),
        ])

        if (leadsRes.ok) {
          const leadsData = await leadsRes.json()
          const leads = leadsData.leads || []
          const today = new Date().toDateString()
          const newToday = leads.filter((l: RecentLead) => new Date(l.createdAt).toDateString() === today).length

          setStats(prev => ({ ...prev, totalLeads: leads.length, newLeadsToday: newToday }))
          setRecentLeads(leads.slice(0, 5))
        }

        if (assessmentsRes.ok) {
          const assessmentsData = await assessmentsRes.json()
          const submissions = assessmentsData.submissions || []
          setStats(prev => ({ ...prev, totalAssessments: submissions.length }))
          setRecentAssessments(submissions.slice(0, 5))
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  function timeAgo(dateStr: string) {
    const diff = Date.now() - new Date(dateStr).getTime()
    const mins = Math.floor(diff / 60000)
    if (mins < 1) return 'Just now'
    if (mins < 60) return `${mins}m ago`
    const hours = Math.floor(mins / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  if (loading) {
    return (
      <div className="admin-loading">
        <i className="fas fa-spinner fa-spin"></i>
        <p>Loading dashboard...</p>
      </div>
    )
  }

  return (
    <>
      <div className="admin-page-header">
        <h1>Dashboard</h1>
        <p>Overview of your academy&apos;s CRM and user data</p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card blue">
          <div className="admin-stat-icon"><i className="fas fa-phone-alt"></i></div>
          <div className="admin-stat-value">{stats.totalLeads}</div>
          <div className="admin-stat-label">Total Counselling Leads</div>
        </div>
        <div className="admin-stat-card green">
          <div className="admin-stat-icon"><i className="fas fa-chart-bar"></i></div>
          <div className="admin-stat-value">{stats.totalAssessments}</div>
          <div className="admin-stat-label">Assessment Submissions</div>
        </div>
        <div className="admin-stat-card orange">
          <div className="admin-stat-icon"><i className="fas fa-bell"></i></div>
          <div className="admin-stat-value">{stats.newLeadsToday}</div>
          <div className="admin-stat-label">New Leads Today</div>
        </div>
        <div className="admin-stat-card purple">
          <div className="admin-stat-icon"><i className="fas fa-users"></i></div>
          <div className="admin-stat-value">{stats.totalUsers}</div>
          <div className="admin-stat-label">Registered Users</div>
        </div>
      </div>

      <div className="admin-recent-grid">
        <div className="admin-recent-card">
          <h3><i className="fas fa-phone-alt"></i> Recent Counselling Leads</h3>
          <div className="admin-recent-list">
            {recentLeads.length === 0 ? (
              <div className="admin-empty">
                <i className="fas fa-inbox"></i>
                <p>No leads yet</p>
              </div>
            ) : (
              recentLeads.map((lead) => (
                <div key={lead._id} className="admin-recent-item">
                  <div className="icon"><i className="fas fa-user"></i></div>
                  <div className="info">
                    <div className="name">{lead.name}</div>
                    <div className="detail">{lead.phone} • {lead.exam || 'No exam selected'}</div>
                  </div>
                  <div className="time">{timeAgo(lead.createdAt)}</div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="admin-recent-card">
          <h3><i className="fas fa-chart-bar"></i> Recent Assessments</h3>
          <div className="admin-recent-list">
            {recentAssessments.length === 0 ? (
              <div className="admin-empty">
                <i className="fas fa-inbox"></i>
                <p>No assessments yet</p>
              </div>
            ) : (
              recentAssessments.map((a) => (
                <div key={a._id} className="admin-recent-item">
                  <div className="icon"><i className="fas fa-chart-line"></i></div>
                  <div className="info">
                    <div className="name">{a.userInfo?.name || 'Unknown'}</div>
                    <div className="detail">
                      {a.userInfo?.targetExam || 'N/A'} • {a.results?.pct ?? 0}% — {a.results?.readiness || 'N/A'}
                    </div>
                  </div>
                  <div className="time">{timeAgo(a.createdAt)}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  )
}
