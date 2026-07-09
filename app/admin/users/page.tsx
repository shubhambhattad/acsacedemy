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

  // Add User states
  const [isAddOpen, setIsAddOpen] = useState(false)
  const [addName, setAddName] = useState('')
  const [addEmail, setAddEmail] = useState('')
  const [addPassword, setAddPassword] = useState('')
  const [addRole, setAddRole] = useState<'user' | 'admin'>('user')

  // Edit User states
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [editName, setEditName] = useState('')
  const [editEmail, setEditEmail] = useState('')
  const [editRole, setEditRole] = useState<'user' | 'admin'>('user')

  // Delete User states
  const [isDeleteOpen, setIsDeleteOpen] = useState(false)

  // Request status
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)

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

  function handleOpenEdit(user: User) {
    setSelectedUser(user)
    setEditName(user.name || '')
    setEditEmail(user.email)
    setEditRole((user.role as 'admin' | 'user') || 'user')
    setFormError(null)
    setIsEditOpen(true)
  }

  function handleOpenDelete(user: User) {
    setSelectedUser(user)
    setFormError(null)
    setIsDeleteOpen(true)
  }

  async function handleAddSubmit(e: React.FormEvent) {
    e.preventDefault()
    setFormError(null)
    setSubmitting(true)
    try {
      const res = await authClient.admin.createUser({
        email: addEmail,
        password: addPassword,
        name: addName,
        role: addRole,
      })
      if (res.error) {
        setFormError(res.error.message || 'Failed to create user')
      } else {
        setIsAddOpen(false)
        setAddName('')
        setAddEmail('')
        setAddPassword('')
        setAddRole('user')
        fetchUsers()
      }
    } catch (err: any) {
      setFormError(err.message || 'An unexpected error occurred')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleEditSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!selectedUser) return
    setFormError(null)
    setSubmitting(true)
    try {
      const res = await authClient.admin.updateUser({
        userId: selectedUser.id,
        data: {
          name: editName,
          email: editEmail,
          role: editRole,
        },
      })
      if (res.error) {
        setFormError(res.error.message || 'Failed to update user')
      } else {
        setIsEditOpen(false)
        setSelectedUser(null)
        fetchUsers()
      }
    } catch (err: any) {
      setFormError(err.message || 'An unexpected error occurred')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDeleteSubmit() {
    if (!selectedUser) return
    setFormError(null)
    setSubmitting(true)
    try {
      const res = await authClient.admin.removeUser({
        userId: selectedUser.id,
      })
      if (res.error) {
        setFormError(res.error.message || 'Failed to delete user')
      } else {
        setIsDeleteOpen(false)
        setSelectedUser(null)
        fetchUsers()
      }
    } catch (err: any) {
      setFormError(err.message || 'An unexpected error occurred')
    } finally {
      setSubmitting(false)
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
            <button className="admin-btn admin-btn-primary" onClick={() => { setIsAddOpen(true); setFormError(null); }}>
              <i className="fas fa-user-plus"></i> Add User
            </button>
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
                        <button className="admin-action-btn" onClick={() => handleOpenEdit(user)} title="Edit user">
                          <i className="fas fa-edit"></i>
                        </button>
                        {user.banned ? (
                          <button className="admin-action-btn" onClick={() => handleUnban(user.id)} title="Unban user">
                            <i className="fas fa-user-check"></i>
                          </button>
                        ) : (
                          <button className="admin-action-btn danger" onClick={() => handleBan(user.id)} title="Ban user">
                            <i className="fas fa-user-slash"></i>
                          </button>
                        )}
                        <button className="admin-action-btn danger" onClick={() => handleOpenDelete(user)} title="Delete user">
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add User Modal */}
      {isAddOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h3>Add New User</h3>
              <button className="admin-modal-close" onClick={() => setIsAddOpen(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleAddSubmit}>
              <div className="admin-modal-body">
                {formError && (
                  <div className="admin-form-error" style={{ marginBottom: '1rem' }}>
                    <i className="fas fa-exclamation-circle"></i> {formError}
                  </div>
                )}
                <div className="admin-form-group">
                  <label className="admin-form-label">Full Name</label>
                  <input
                    type="text"
                    className="admin-form-input"
                    placeholder="Enter full name"
                    value={addName}
                    onChange={(e) => setAddName(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Email Address</label>
                  <input
                    type="email"
                    className="admin-form-input"
                    placeholder="name@example.com"
                    value={addEmail}
                    onChange={(e) => setAddEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Password</label>
                  <input
                    type="password"
                    className="admin-form-input"
                    placeholder="Minimum 8 characters"
                    value={addPassword}
                    onChange={(e) => setAddPassword(e.target.value)}
                    required
                    minLength={8}
                  />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Role</label>
                  <select
                    className="admin-form-select"
                    value={addRole}
                    onChange={(e) => setAddRole(e.target.value as 'user' | 'admin')}
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn admin-btn-secondary"
                  onClick={() => setIsAddOpen(false)}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary" disabled={submitting}>
                  {submitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i> Creating...
                    </>
                  ) : (
                    'Create User'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {isEditOpen && selectedUser && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h3>Edit User</h3>
              <button className="admin-modal-close" onClick={() => setIsEditOpen(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleEditSubmit}>
              <div className="admin-modal-body">
                {formError && (
                  <div className="admin-form-error" style={{ marginBottom: '1rem' }}>
                    <i className="fas fa-exclamation-circle"></i> {formError}
                  </div>
                )}
                <div className="admin-form-group">
                  <label className="admin-form-label">Full Name</label>
                  <input
                    type="text"
                    className="admin-form-input"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Email Address</label>
                  <input
                    type="email"
                    className="admin-form-input"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="admin-form-group">
                  <label className="admin-form-label">Role</label>
                  <select
                    className="admin-form-select"
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value as 'user' | 'admin')}
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              <div className="admin-modal-footer">
                <button
                  type="button"
                  className="admin-btn admin-btn-secondary"
                  onClick={() => setIsEditOpen(false)}
                  disabled={submitting}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary" disabled={submitting}>
                  {submitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i> Saving...
                    </>
                  ) : (
                    'Save Changes'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete User Modal */}
      {isDeleteOpen && selectedUser && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="admin-modal-header">
              <h3>Delete User</h3>
              <button className="admin-modal-close" onClick={() => setIsDeleteOpen(false)}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="admin-modal-body">
              {formError && (
                <div className="admin-form-error" style={{ marginBottom: '1rem' }}>
                  <i className="fas fa-exclamation-circle"></i> {formError}
                </div>
              )}
              <p style={{ margin: 0, color: 'rgba(255, 255, 255, 0.7)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                Are you sure you want to delete user <strong>{selectedUser.name || selectedUser.email}</strong>?
                This action is permanent and cannot be undone.
              </p>
            </div>
            <div className="admin-modal-footer">
              <button
                type="button"
                className="admin-btn admin-btn-secondary"
                onClick={() => setIsDeleteOpen(false)}
                disabled={submitting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="admin-btn admin-btn-danger"
                onClick={handleDeleteSubmit}
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i> Deleting...
                  </>
                ) : (
                  'Delete User'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
