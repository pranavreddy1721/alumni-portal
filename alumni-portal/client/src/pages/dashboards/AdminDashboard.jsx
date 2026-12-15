import { useState, useEffect } from 'react';
import { Users, Hourglass, Briefcase, CalendarDays, UserCheck } from 'lucide-react';
import API from '../../services/api';
import toast from 'react-hot-toast';
import Hero from '../../components/dash/Hero';
import StatTile from '../../components/dash/StatTile';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      API.get('/admin/stats'),
      API.get('/admin/pending-alumni'),
    ]).then(([s, p]) => {
      setStats(s.data.stats);
      setPending(p.data.users);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handleApprove = async (id, approve) => {
    try {
      await API.put(`/admin/users/${id}/approve`, { isApproved: approve });
      toast.success(approve ? 'Alumni approved! ✅' : 'Alumni rejected.');
      setPending((prev) => prev.filter((u) => u._id !== id));
      setStats((prev) => prev ? { ...prev, pendingAlumni: prev.pendingAlumni - 1 } : prev);
    } catch (err) {
      toast.error(err.message || 'Action failed.');
    }
  };

  if (loading) return <div className="dash-loading">Loading dashboard...</div>;

  return (
    <div className="dash page-pad">
      <Hero
        title="Admin dashboard"
        text="Manage your alumni portal."
        stat={{ value: stats?.pendingAlumni || 0, label: 'waiting for approval' }}
      />

      <div className="dash-stats">
        <StatTile dark icon={Users} label="Total Users" value={stats?.totalUsers || 0} order={1} />
        <StatTile icon={Hourglass} label="Pending Approvals" value={stats?.pendingAlumni || 0} badge={stats?.pendingAlumni} order={2} />
        <StatTile icon={Briefcase} label="Active Jobs" value={stats?.totalJobs || 0} order={3} />
        <StatTile icon={CalendarDays} label="Total Events" value={stats?.totalEvents || 0} order={4} />
      </div>

      {pending.length > 0 && (
        <section className="dash-panel rise" style={{ '--i': 5, marginBottom: 18 }}>
          <h2><UserCheck size={18} /> Pending alumni approvals <span className="dash-chip warm">{pending.length}</span></h2>
          {pending.map((u) => (
            <div key={u._id} className="dash-pending">
              <span className="dash-avatar">{u.name[0]}</span>
              <div className="dash-person-body">
                <p className="dash-row-title">{u.name}</p>
                <p className="dash-row-sub">{u.email} · Registered {new Date(u.createdAt).toLocaleDateString('en-IN')}</p>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="dash-btn primary" onClick={() => handleApprove(u._id, true)}>Approve</button>
                <button className="dash-btn danger" onClick={() => handleApprove(u._id, false)}>Reject</button>
              </div>
            </div>
          ))}
        </section>
      )}

      <section className="dash-panel rise" style={{ '--i': 6 }}>
        <h2><Users size={18} /> Recent users</h2>
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>{['Name', 'Role', 'Verified', 'Status', 'Joined'].map((h) => <th key={h}>{h}</th>)}</tr>
            </thead>
            <tbody>
              {(stats?.recentUsers || []).map((u) => (
                <tr key={u._id}>
                  <td>
                    <div className="dash-user">
                      <span className="dash-avatar" style={{ width: 32, height: 32, fontSize: 13 }}>{u.name[0]}</span>
                      <div><strong style={{ fontWeight: 500 }}>{u.name}</strong><small>{u.email}</small></div>
                    </div>
                  </td>
                  <td><span className="dash-chip" style={{ textTransform: 'capitalize' }}>{u.role}</span></td>
                  <td>{u.isEmailVerified ? '✅' : '❌'}</td>
                  <td><span className={`dash-chip ${u.isApproved ? 'ok' : 'warm'}`}>{u.isApproved ? 'Active' : 'Pending'}</span></td>
                  <td style={{ color: 'var(--ink-soft)', fontSize: 12 }}>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
