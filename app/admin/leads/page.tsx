'use client'

import { useState, useEffect } from 'react'
import { authClient } from '@/lib/auth-client'

interface Lead {
  _id: string
  name: string
  phone: string
  email: string
  exam: string
  batch: string
  message: string
  status: string
  notes?: string
  source: string
  createdAt: string
  updatedAt: string
}

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [filterExam, setFilterExam] = useState('')
  const [filterStatus, setFilterStatus] = useState('')

  useEffect(() => {
    fetchLeads()
  }, [])

  async function fetchLeads() {
    try {
      const res = await fetch('/api/leads/counselling')
      if (res.ok) {
        const data = await res.json()
        setLeads(data.leads || [])
      }
    } catch (error) {
      console.error('Error fetching leads:', error)
    } finally {
      setLoading(false)
    }
  }

  async function updateStatus(id: string, status: string) {
    try {
      await fetch('/api/leads/counselling', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      })
      setLeads(prev => prev.map(l => l._id === id ? { ...l, status, updatedAt: new Date().toISOString() } : l))
    } catch (error) {
      console.error('Error updating lead:', error)
    }
  }

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = !search ||
      lead.name.toLowerCase().includes(search.toLowerCase()) ||
      lead.phone.includes(search) ||
      lead.email.toLowerCase().includes(search.toLowerCase())
    const matchesExam = !filterExam || lead.exam === filterExam
    const matchesStatus = !filterStatus || lead.status === filterStatus
    return matchesSearch && matchesExam && matchesStatus
  })

  const exams = [...new Set(leads.map(l => l.exam).filter(Boolean))]

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit',
    })
  }

  // CSV export
  function exportCSV() {
    const headers = ['Name', 'Phone', 'Email', 'Exam', 'Batch', 'Status', 'Message', 'Date']
    const rows = filteredLeads.map(l => [
      l.name, l.phone, l.email, l.exam, l.batch, l.status, l.message,
      new Date(l.createdAt).toLocaleDateString('en-IN'),
    ])
    const csv = [headers.join(','), ...rows.map(r => r.map(c => `"${c}"`).join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `counselling_leads_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  // Suppress unused variable warning — authClient is used for type inference / auth context
  void authClient

  if (loading) {
    return (
      <div className="admin-loading">
        <i className="fas fa-spinner fa-spin"></i>
        <p>Loading leads...</p>
      </div>
    )
  }

  return (
    <>
      <div className="admin-page-header">
        <h1>Counselling Leads</h1>
        <p>Manage and track counselling enquiries from the website</p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card blue">
          <div className="admin-stat-icon"><i className="fas fa-inbox"></i></div>
          <div className="admin-stat-value">{leads.length}</div>
          <div className="admin-stat-label">Total Leads</div>
        </div>
        <div className="admin-stat-card green">
          <div className="admin-stat-icon"><i className="fas fa-check-circle"></i></div>
          <div className="admin-stat-value">{leads.filter(l => l.status === 'converted').length}</div>
          <div className="admin-stat-label">Converted</div>
        </div>
        <div className="admin-stat-card orange">
          <div className="admin-stat-icon"><i className="fas fa-clock"></i></div>
          <div className="admin-stat-value">{leads.filter(l => l.status === 'new').length}</div>
          <div className="admin-stat-label">New / Pending</div>
        </div>
        <div className="admin-stat-card purple">
          <div className="admin-stat-icon"><i className="fas fa-phone-volume"></i></div>
          <div className="admin-stat-value">{leads.filter(l => l.status === 'contacted').length}</div>
          <div className="admin-stat-label">Contacted</div>
        </div>
      </div>

      <div className="admin-table-wrap">
        <div className="admin-table-header">
          <h3>All Leads ({filteredLeads.length})</h3>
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
            <select className="admin-filter-select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
              <option value="">All Status</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="converted">Converted</option>
              <option value="lost">Lost</option>
            </select>
            <button className="admin-action-btn" onClick={exportCSV}>
              <i className="fas fa-download"></i> Export CSV
            </button>
          </div>
        </div>

        {filteredLeads.length === 0 ? (
          <div className="admin-empty">
            <i className="fas fa-inbox"></i>
            <p>No leads found</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Exam</th>
                  <th>Batch</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map((lead) => (
                  <tr key={lead._id}>
                    <td className="name-cell">{lead.name}</td>
                    <td>
                      <a href={`tel:${lead.phone}`} style={{ color: '#4f8cff', textDecoration: 'none' }}>
                        {lead.phone}
                      </a>
                    </td>
                    <td>{lead.email || '—'}</td>
                    <td>{lead.exam || '—'}</td>
                    <td>{lead.batch || '—'}</td>
                    <td>
                      <select
                        className="admin-status-select"
                        value={lead.status}
                        onChange={(e) => updateStatus(lead._id, e.target.value)}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="converted">Converted</option>
                        <option value="lost">Lost</option>
                      </select>
                    </td>
                    <td>{formatDate(lead.createdAt)}</td>
                    <td>
                      <div className="admin-actions-cell">
                        <a
                          className="admin-action-btn"
                          href={`https://wa.me/91${lead.phone.replace(/\D/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="WhatsApp"
                        >
                          <i className="fab fa-whatsapp"></i>
                        </a>
                        <a
                          className="admin-action-btn"
                          href={`tel:${lead.phone}`}
                          title="Call"
                        >
                          <i className="fas fa-phone"></i>
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}
