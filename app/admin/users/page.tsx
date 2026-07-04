'use client'

import { useState, useEffect, useCallback } from 'react'
import { authClient } from '@/lib/auth-client'

interface User {
  id: string
  name: string
  email: string
  role: string | null
  banned: boolean | null
  createdAt: string
  image?: string | null
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  const fetchUsers = useCallback(async () => {
    try {
      const res = await authClient.admin.listUsers({
        query: {
          limit: 100,
        },
      })
      if (res.data) {
        setUsers(res.data.users as unknown as User[])
      }
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  async function handleBan(userId: string) {
    try {
      await authClient.admin.banUser({ userId })
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, banned: true } : u))
    } catch (error) {
      console.error('Error banning user:', error)
    }
  }

  async function handleUnban(userId: string) {
    try {
      await authClient.admin.unbanUser({ userId })
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, banned: false } : u))
    } catch (error) {
      console.error('Error unbanning user:', error)
    }
  }

  async function handleSetRole(userId: string, role: 'admin' | 'user') {
    try {
      await authClient.admin.setRole({ userId, role })
      setUsers(prev => prev.map(u => u.id === userId ? { ...u, role } : u))
    } catch (error) {
      console.error('Error setting role:', error)
    }
  }

  const filtered = users.filter(u => {
    if (!search) return true
    return (
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
    )
  })

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
    })
  }

  if (loading) {
    return (
      <div className="admin-loading">
        <i className="fas fa-spinner fa-spin"></i>
        <p>Loading users...</p>
      </div>
    )
  }

  return (
    <>
      <div className="admin-page-header">
        <h1>User Management</h1>
        <p>Manage registered admin and user accounts</p>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card blue">
          <div className="admin-stat-icon"><i className="fas fa-users"></i></div>
          <div className="admin-stat-value">{users.length}</div>
          <div className="admin-stat-label">Total Users</div>
        </div>
        <div className="admin-stat-card purple">
          <div className="admin-stat-icon"><i className="fas fa-user-shield"></i></div>
          <div className="admin-stat-value">{users.filter(u => u.role === 'admin').length}</div>
          <div className="admin-stat-label">Admins</div>
        </div>
        <div className="admin-stat-card green">
          <div className="admin-stat-icon"><i className="fas fa-user-check"></i></div>
          <div className="admin-stat-value">{users.filter(u => !u.banned).length}</div>
          <div className="admin-stat-label">Active Users</div>
        </div>
        <div className="admin-stat-card orange">
          <div className="admin-stat-icon"><i className="fas fa-user-slash"></i></div>
          <div className="admin-stat-value">{users.filter(u => u.banned).length}</div>
          <div className="admin-stat-label">Banned Users</div>
        </div>
      </div>

      <div className="admin-table-wrap">
        <div className="admin-table-header">
          <h3>All Users ({filtered.length})</h3>
          <div className="admin-table-actions">
            <div className="admin-search-wrap">
              <i className="fas fa-search"></i>
              <input
                className="admin-search-input"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="admin-empty">
            <i className="fas fa-users"></i>
            <p>No users found</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user) => (
                  <tr key={user.id}>
                    <td className="name-cell">{user.name || '—'}</td>
                    <td>{user.email}</td>
                    <td>
                      <select
                        className="admin-status-select"
                        value={user.role || 'user'}
                        onChange={(e) => handleSetRole(user.id, e.target.value as 'admin' | 'user')}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td>
                      <span className={`status-badge ${user.banned ? 'banned' : 'active'}`}>
                        {user.banned ? 'Banned' : 'Active'}
                      </span>
                    </td>
                    <td>{formatDate(user.createdAt)}</td>
                    <td>
                      <div className="admin-actions-cell">
                        {user.banned ? (
                          <button className="admin-action-btn" onClick={() => handleUnban(user.id)} title="Unban user">
                            <i className="fas fa-user-check"></i>
                          </button>
                        ) : (
                          <button className="admin-action-btn danger" onClick={() => handleBan(user.id)} title="Ban user">
                            <i className="fas fa-user-slash"></i>
                          </button>
                        )}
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
