import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Lock,
  LogOut,
  RefreshCw,
  Users,
  Eye,
  EyeOff,
  ShoppingCart,
  PackageCheck,
  ClipboardList,
  UserPlus,
  Trash2,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import { COMPANY } from '../data/siteContent';

export default function AdminPage({ onNavigate, route = '/admin' }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [analytics, setAnalytics] = useState(null);
  const [staffForm, setStaffForm] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    role: 'viewer',
    department: 'Operations',
  });
  const [staffError, setStaffError] = useState('');
  const [isAddingStaff, setIsAddingStaff] = useState(false);

  const loadAnalytics = useCallback(async (showErrorOnFail = false) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/analytics', {
        credentials: 'include',
      });
      if (res.status === 401) {
        setAnalytics(null);
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (showErrorOnFail) {
          setAuthError(data.error || `Server error (${res.status}) loading analytics.`);
        }
        setAnalytics(null);
        return;
      }
      setAnalytics(data);
      if (data.role === 'viewer' && window.location.pathname !== '/staff') {
        onNavigate('/staff');
      } else if (data.role === 'admin' && window.location.pathname === '/staff') {
        onNavigate('/admin');
      }
    } catch {
      if (showErrorOnFail) {
        setAuthError('Unable to load analytics from server.');
      }
      setAnalytics(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAnalytics(false);
  }, [loadAnalytics, onNavigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(data.error || 'Login failed');
        return;
      }

      setPassword('');
      await loadAnalytics(true);
    } catch {
      setAuthError('Unable to reach the backend server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/logout', {
      method: 'POST',
      credentials: 'include',
    }).catch(() => {});
    setAnalytics(null);
  };

  const handleStatusChange = async (id, nextStatus) => {
    try {
      const res = await fetch(`/api/admin/service-requests/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) return;

      setAnalytics((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          serviceRequests: (prev.serviceRequests || []).map((req) =>
            req.id === id ? { ...req, status: nextStatus } : req
          ),
        };
      });
    } catch {
      // Ignore transient network errors
    }
  };

  const handleAddStaff = async (e) => {
    e.preventDefault();
    setStaffError('');
    setIsAddingStaff(true);
    try {
      const res = await fetch('/api/admin/staff', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(staffForm),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStaffError(data.error || 'Failed to add staff member.');
        return;
      }
      setStaffForm({
        name: '',
        email: '',
        username: '',
        password: '',
        role: 'viewer',
        department: 'Operations',
      });
      await loadAnalytics(false);
    } catch {
      setStaffError('Network error adding staff member.');
    } finally {
      setIsAddingStaff(false);
    }
  };

  const handleToggleStaffActive = async (member) => {
    await fetch(`/api/admin/staff/${member.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ active: !member.active }),
    }).catch(() => {});
    await loadAnalytics(false);
  };

  const handleDeleteStaff = async (id) => {
    await fetch(`/api/admin/staff/${id}`, {
      method: 'DELETE',
      credentials: 'include',
    }).catch(() => {});
    await loadAnalytics(false);
  };

  const formatTime = (iso) => {
    if (!iso) return '—';
    try {
      return new Date(iso).toLocaleString();
    } catch {
      return iso;
    }
  };

  const isStaffRoute = route === '/staff';

  return (
    <section className="relative min-h-[80vh] bg-[#0B1220] bg-tech-grid py-14 sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" aria-hidden="true" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#111C30]/80 px-4 py-2 text-sm font-medium text-[#A8B3C7] transition-colors hover:border-[#3B82F6]/50 hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Website
          </button>

          {analytics && (
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-lg border border-white/10 bg-[#111C30] px-3 py-1.5 text-xs text-[#A8B3C7]">
                Role: <strong className="text-[#22D3EE]">{analytics.role || 'admin'}</strong>
              </span>
              <span className="rounded-lg border border-white/10 bg-[#111C30] px-3 py-1.5 text-xs text-[#A8B3C7]">
                Orders DB: <strong className="text-[#22D3EE]">{analytics.storage}</strong>
              </span>
              <span className="rounded-lg border border-white/10 bg-[#111C30] px-3 py-1.5 text-xs text-[#A8B3C7]">
                Staff DB:{' '}
                <strong className={analytics.mongoConnected ? 'text-[#22D3EE]' : 'text-amber-400'}>
                  {analytics.mongoConnected ? 'mongodb' : 'not set'}
                </strong>
              </span>
              <button
                type="button"
                onClick={loadAnalytics}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#111C30] px-3.5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#3B82F6]/50"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Refresh
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500/20"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Sign Out
              </button>
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="mt-16 flex justify-center">
            <div className="rounded-2xl border border-white/10 bg-[#111C30]/80 px-8 py-6 text-sm text-[#A8B3C7]">
              Checking admin session...
            </div>
          </div>
        ) : !analytics ? (
          /* Admin Login Form */
          <div className="mx-auto mt-12 max-w-md rounded-3xl border border-white/10 bg-[#111C30]/90 p-7 shadow-card sm:p-9">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6]/20 to-[#22D3EE]/15 text-[#22D3EE] border border-[#3B82F6]/30">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h1 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  {isStaffRoute ? 'Staff Login' : 'Admin Login'}
                </h1>
                <p className="text-xs text-[#A8B3C7]">
                  {COMPANY.name} {isStaffRoute ? 'Staff Portal' : 'Analytics Portal'}
                </p>
              </div>
            </div>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label htmlFor="admin-username" className="block text-sm font-medium text-[#F8FAFC]">
                  Username
                </label>
                <input
                  id="admin-username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter admin username"
                  className="mt-1.5 w-full rounded-xl border border-white/10 bg-[#0B1220] px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A8B3C7]/60 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
                />
              </div>

              <div>
                <label htmlFor="admin-password" className="block text-sm font-medium text-[#F8FAFC]">
                  Password
                </label>
                <div className="relative mt-1.5">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full rounded-xl border border-white/10 bg-[#0B1220] px-4 py-3 pr-11 text-sm text-[#F8FAFC] placeholder-[#A8B3C7]/60 focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 flex items-center px-3.5 text-[#A8B3C7] transition-colors hover:text-[#F8FAFC]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {authError && (
                <div className="flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] px-5 py-3 text-sm font-semibold text-[#0B1220] shadow-glow transition-all hover:brightness-110 disabled:opacity-60"
              >
                {isSubmitting ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Admin Dashboard */
          <div className="mt-8 space-y-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#22D3EE]">
                {analytics.role === 'viewer' ? 'Staff Dashboard' : 'Admin Dashboard'}
              </span>
              <h1 className="mt-1 font-display text-3xl font-bold text-[#F8FAFC]">
                Visitor &amp; Cart Analytics
              </h1>
              <p className="mt-1 text-sm text-[#A8B3C7]">
                Signed in as <strong className="text-[#F8FAFC]">{analytics.admin}</strong>
              </p>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              <div className="rounded-2xl border border-white/10 bg-[#111C30]/85 p-5">
                <div className="flex items-center justify-between text-[#A8B3C7]">
                  <span className="text-xs font-medium uppercase tracking-wider">Total Visits</span>
                  <Eye className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                </div>
                <p className="mt-3 font-display text-3xl font-extrabold text-[#F8FAFC]">
                  {analytics.summary.totalVisits}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111C30]/85 p-5">
                <div className="flex items-center justify-between text-[#A8B3C7]">
                  <span className="text-xs font-medium uppercase tracking-wider">Unique Visitors</span>
                  <Users className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                </div>
                <p className="mt-3 font-display text-3xl font-extrabold text-[#F8FAFC]">
                  {analytics.summary.uniqueVisitors}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111C30]/85 p-5">
                <div className="flex items-center justify-between text-[#A8B3C7]">
                  <span className="text-xs font-medium uppercase tracking-wider">
                    Members Added to Cart
                  </span>
                  <ShoppingCart className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                </div>
                <p className="mt-3 font-display text-3xl font-extrabold text-[#F8FAFC]">
                  {analytics.summary.uniqueCartMembers}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#111C30]/85 p-5">
                <div className="flex items-center justify-between text-[#A8B3C7]">
                  <span className="text-xs font-medium uppercase tracking-wider">
                    Total Cart Additions
                  </span>
                  <PackageCheck className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                </div>
                <p className="mt-3 font-display text-3xl font-extrabold text-[#F8FAFC]">
                  {analytics.summary.totalCartAdds}
                </p>
              </div>

              <div className="rounded-2xl border border-[#22D3EE]/30 bg-[#111C30]/85 p-5">
                <div className="flex items-center justify-between text-[#A8B3C7]">
                  <span className="text-xs font-medium uppercase tracking-wider">
                    Service Requests
                  </span>
                  <ClipboardList className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                </div>
                <p className="mt-3 font-display text-3xl font-extrabold text-[#22D3EE]">
                  {analytics.summary.totalServiceRequests ?? 0}
                </p>
              </div>
            </div>

            {/* Service Requests / Orders */}
            <div className="rounded-2xl border border-white/10 bg-[#111C30]/80 p-6">
              <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                Service Requests (Orders)
              </h2>
              {!analytics.serviceRequests || analytics.serviceRequests.length === 0 ? (
                <p className="mt-3 text-sm text-[#A8B3C7]">
                  No service requests submitted yet.
                </p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-[#A8B3C7]">
                        <th className="pb-2.5 pr-4 font-semibold">Ref ID</th>
                        <th className="pb-2.5 pr-4 font-semibold">Customer</th>
                        <th className="pb-2.5 pr-4 font-semibold">Requested Services</th>
                        <th className="pb-2.5 pr-4 font-semibold">Notes</th>
                        <th className="pb-2.5 pr-4 font-semibold">Status</th>
                        <th className="pb-2.5 font-semibold">Submitted</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {analytics.serviceRequests.map((req) => (
                        <tr key={req.id} className="align-top">
                          <td className="py-3 pr-4 font-mono font-semibold text-[#22D3EE]">
                            {req.request_code}
                          </td>
                          <td className="py-3 pr-4">
                            <div className="font-semibold text-[#F8FAFC]">{req.customer_name}</div>
                            <div className="text-[#A8B3C7]">{req.customer_email}</div>
                            {(req.customer_phone || req.company_name) && (
                              <div className="mt-0.5 text-[11px] text-[#A8B3C7]/80">
                                {[req.company_name, req.customer_phone].filter(Boolean).join(' • ')}
                              </div>
                            )}
                          </td>
                          <td className="py-3 pr-4">
                            <div className="flex flex-wrap gap-1.5">
                              {(req.items || []).map((item, idx) => (
                                <span
                                  key={`${req.id}-${idx}`}
                                  className="rounded-md border border-[#3B82F6]/30 bg-[#3B82F6]/10 px-2 py-0.5 text-[11px] font-medium text-[#F8FAFC]"
                                >
                                  {item.name}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="py-3 pr-4 max-w-[220px] text-[#A8B3C7]">
                            {req.notes || '—'}
                          </td>
                          <td className="py-3 pr-4">
                            {analytics.role === 'admin' ? (
                              <select
                                value={req.status || 'pending'}
                                onChange={(e) => handleStatusChange(req.id, e.target.value)}
                                aria-label={`Status for ${req.request_code}`}
                                className="rounded-lg border border-white/15 bg-[#0B1220] px-2.5 py-1.5 text-xs font-medium text-[#F8FAFC] focus:border-[#22D3EE] focus:outline-none"
                              >
                                <option value="pending">Pending</option>
                                <option value="contacted">Contacted</option>
                                <option value="in_progress">In Progress</option>
                                <option value="completed">Completed</option>
                              </select>
                            ) : (
                              <span className="rounded-md border border-white/10 bg-[#0B1220] px-2.5 py-1 text-xs font-medium capitalize text-[#A8B3C7]">
                                {(req.status || 'pending').replace('_', ' ')}
                              </span>
                            )}
                          </td>
                          <td className="py-3 text-[#A8B3C7] whitespace-nowrap">
                            {formatTime(req.created_at)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Staff Management (MongoDB) - Admin Only */}
            {analytics.role === 'admin' && (
              <div className="rounded-2xl border border-white/10 bg-[#111C30]/80 p-6">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                    Staff Management (MongoDB)
                  </h2>
                </div>

                {!analytics.mongoConnected ? (
                  <p className="mt-3 text-sm text-[#A8B3C7]">
                    Add <code className="text-[#22D3EE]">MONGODB_URI</code> in Render Environment
                    Variables to create and manage staff accounts (including read-only{' '}
                    <code className="text-[#22D3EE]">viewer</code> accounts for your team).
                  </p>
                ) : (
                  <div className="mt-5 grid gap-6 lg:grid-cols-12">
                    <form
                      onSubmit={handleAddStaff}
                      className="space-y-3 rounded-2xl border border-white/10 bg-[#0B1220]/70 p-5 lg:col-span-5"
                    >
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
                        <UserPlus className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                        Add Staff Member
                      </div>
                      <input
                        type="text"
                        required
                        placeholder="Full Name"
                        value={staffForm.name}
                        onChange={(e) => setStaffForm((p) => ({ ...p, name: e.target.value }))}
                        className="w-full rounded-xl border border-white/10 bg-[#111C30] px-3.5 py-2 text-xs text-[#F8FAFC] placeholder-[#A8B3C7]/60 focus:border-[#3B82F6] focus:outline-none"
                      />
                      <input
                        type="email"
                        required
                        placeholder="Email Address"
                        value={staffForm.email}
                        onChange={(e) => setStaffForm((p) => ({ ...p, email: e.target.value }))}
                        className="w-full rounded-xl border border-white/10 bg-[#111C30] px-3.5 py-2 text-xs text-[#F8FAFC] placeholder-[#A8B3C7]/60 focus:border-[#3B82F6] focus:outline-none"
                      />
                      <div className="grid grid-cols-2 gap-2.5">
                        <input
                          type="text"
                          required
                          placeholder="Username"
                          value={staffForm.username}
                          onChange={(e) =>
                            setStaffForm((p) => ({ ...p, username: e.target.value }))
                          }
                          className="w-full rounded-xl border border-white/10 bg-[#111C30] px-3.5 py-2 text-xs text-[#F8FAFC] placeholder-[#A8B3C7]/60 focus:border-[#3B82F6] focus:outline-none"
                        />
                        <input
                          type="password"
                          required
                          minLength={6}
                          placeholder="Password (min 6)"
                          value={staffForm.password}
                          onChange={(e) =>
                            setStaffForm((p) => ({ ...p, password: e.target.value }))
                          }
                          className="w-full rounded-xl border border-white/10 bg-[#111C30] px-3.5 py-2 text-xs text-[#F8FAFC] placeholder-[#A8B3C7]/60 focus:border-[#3B82F6] focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <select
                          value={staffForm.role}
                          onChange={(e) => setStaffForm((p) => ({ ...p, role: e.target.value }))}
                          className="w-full rounded-xl border border-white/10 bg-[#111C30] px-3 py-2 text-xs text-[#F8FAFC] focus:border-[#3B82F6] focus:outline-none"
                        >
                          <option value="viewer">Viewer (Read-Only)</option>
                          <option value="admin">Admin (Full Access)</option>
                        </select>
                        <input
                          type="text"
                          placeholder="Department"
                          value={staffForm.department}
                          onChange={(e) =>
                            setStaffForm((p) => ({ ...p, department: e.target.value }))
                          }
                          className="w-full rounded-xl border border-white/10 bg-[#111C30] px-3.5 py-2 text-xs text-[#F8FAFC] placeholder-[#A8B3C7]/60 focus:border-[#3B82F6] focus:outline-none"
                        />
                      </div>
                      {staffError && <p className="text-xs text-rose-400">{staffError}</p>}
                      <button
                        type="submit"
                        disabled={isAddingStaff}
                        className="w-full rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#22D3EE] px-4 py-2.5 text-xs font-semibold text-[#0B1220] hover:brightness-110 disabled:opacity-60"
                      >
                        {isAddingStaff ? 'Adding Staff...' : 'Create Staff Account'}
                      </button>
                    </form>

                    <div className="overflow-x-auto lg:col-span-7">
                      {!analytics.staffList || analytics.staffList.length === 0 ? (
                        <p className="text-sm text-[#A8B3C7]">
                          No staff accounts added in MongoDB yet.
                        </p>
                      ) : (
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="border-b border-white/10 text-[#A8B3C7]">
                              <th className="pb-2.5 pr-3 font-semibold">Staff</th>
                              <th className="pb-2.5 pr-3 font-semibold">Role</th>
                              <th className="pb-2.5 pr-3 font-semibold">Status</th>
                              <th className="pb-2.5 font-semibold">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                            {analytics.staffList.map((member) => (
                              <tr key={member.id}>
                                <td className="py-2.5 pr-3">
                                  <div className="font-semibold text-[#F8FAFC]">{member.name}</div>
                                  <div className="text-[#A8B3C7]">
                                    @{member.username} • {member.department}
                                  </div>
                                </td>
                                <td className="py-2.5 pr-3">
                                  <span className="rounded bg-[#3B82F6]/15 px-2 py-0.5 font-semibold capitalize text-[#22D3EE]">
                                    {member.role}
                                  </span>
                                </td>
                                <td className="py-2.5 pr-3">
                                  <button
                                    type="button"
                                    onClick={() => handleToggleStaffActive(member)}
                                    className={`rounded px-2 py-0.5 font-semibold ${
                                      member.active
                                        ? 'bg-emerald-500/15 text-emerald-300'
                                        : 'bg-white/10 text-[#A8B3C7]'
                                    }`}
                                  >
                                    {member.active ? 'Active' : 'Disabled'}
                                  </button>
                                </td>
                                <td className="py-2.5">
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteStaff(member.id)}
                                    aria-label={`Delete ${member.name}`}
                                    className="rounded p-1 text-[#A8B3C7] hover:bg-rose-500/15 hover:text-rose-400"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Popular Packages */}
            <div className="rounded-2xl border border-white/10 bg-[#111C30]/80 p-6">
              <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                Most Added Packages
              </h2>
              {analytics.topPackages.length === 0 ? (
                <p className="mt-3 text-sm text-[#A8B3C7]">No cart additions recorded yet.</p>
              ) : (
                <div className="mt-4 space-y-3">
                  {analytics.topPackages.map((pkg) => (
                    <div
                      key={pkg.name}
                      className="flex items-center justify-between rounded-xl border border-white/5 bg-[#0B1220]/70 px-4 py-3 text-sm"
                    >
                      <span className="font-medium text-[#F8FAFC]">{pkg.name}</span>
                      <span className="rounded-lg bg-[#22D3EE]/15 px-2.5 py-1 text-xs font-bold text-[#22D3EE]">
                        {pkg.count} add(s)
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Activity Tables */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Recent Cart Events */}
              <div className="rounded-2xl border border-white/10 bg-[#111C30]/80 p-6">
                <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                  Recent Cart Activity
                </h2>
                {analytics.recentCartEvents.length === 0 ? (
                  <p className="mt-3 text-sm text-[#A8B3C7]">No cart events yet.</p>
                ) : (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/10 text-[#A8B3C7]">
                          <th className="pb-2.5 pr-3 font-semibold">Package</th>
                          <th className="pb-2.5 pr-3 font-semibold">Action</th>
                          <th className="pb-2.5 font-semibold">Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {analytics.recentCartEvents.map((ev, idx) => (
                          <tr key={ev.id || idx}>
                            <td className="py-2.5 pr-3 font-medium text-[#F8FAFC]">{ev.item_name}</td>
                            <td className="py-2.5 pr-3">
                              <span
                                className={`rounded px-2 py-0.5 font-semibold ${
                                  ev.action === 'add'
                                    ? 'bg-[#22D3EE]/15 text-[#22D3EE]'
                                    : 'bg-white/10 text-[#A8B3C7]'
                                }`}
                              >
                                {ev.action}
                              </span>
                            </td>
                            <td className="py-2.5 text-[#A8B3C7]">{formatTime(ev.created_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Recent Page Visits */}
              <div className="rounded-2xl border border-white/10 bg-[#111C30]/80 p-6">
                <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                  Recent Page Visits
                </h2>
                {analytics.recentVisits.length === 0 ? (
                  <p className="mt-3 text-sm text-[#A8B3C7]">No visits recorded yet.</p>
                ) : (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-white/10 text-[#A8B3C7]">
                          <th className="pb-2.5 pr-3 font-semibold">Path</th>
                          <th className="pb-2.5 pr-3 font-semibold">Session</th>
                          <th className="pb-2.5 font-semibold">Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {analytics.recentVisits.map((v, idx) => (
                          <tr key={v.id || idx}>
                            <td className="py-2.5 pr-3 font-mono text-[#22D3EE]">{v.path}</td>
                            <td className="py-2.5 pr-3 font-mono text-[#A8B3C7]">
                              {String(v.session_id).slice(0, 8)}…
                            </td>
                            <td className="py-2.5 text-[#A8B3C7]">{formatTime(v.created_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
