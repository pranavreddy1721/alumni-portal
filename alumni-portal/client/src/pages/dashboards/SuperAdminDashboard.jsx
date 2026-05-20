import { useState, useEffect, useCallback } from 'react';
import API from '../../services/api';
import toast from 'react-hot-toast';

const ROLE_COLORS = { student:'#2563eb', alumni:'#059669', teacher:'#7c3aed', admin:'#d97706', superadmin:'#dc2626' };

function StatCard({ emoji, label, value, color }) {
  return (
    <div style={{ background:'#fff',borderRadius:16,padding:'20px 24px',border:'1px solid #e2e8f0',boxShadow:'0 1px 3px rgba(0,0,0,0.05)' }}>
      <div style={{ width:44,height:44,borderRadius:12,background:`${color}15`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:22,marginBottom:12 }}>{emoji}</div>
      <p style={{ fontSize:28,fontWeight:800,color:'#1e293b',margin:0 }}>{value}</p>
      <p style={{ fontSize:13,color:'#64748b',marginTop:4 }}>{label}</p>
    </div>
  );
}

export default function SuperAdminDashboard() {
  const [stats,     setStats]     = useState(null);
  const [users,     setUsers]     = useState([]);
  const [total,     setTotal]     = useState(0);
  const [pages,     setPages]     = useState(1);
  const [page,      setPage]      = useState(1);
  const [search,    setSearch]    = useState('');
  const [roleFilter,setRoleFilter]= useState('');
  const [loading,   setLoading]   = useState(false);
  const [newAdmin,  setNewAdmin]  = useState({ name:'', email:'', password:'' });
  const [creating,  setCreating]  = useState(false);
  const [showForm,  setShowForm]  = useState(false);
  const [activeTab, setActiveTab] = useState('overview'); // overview | users

  // Stats
  useEffect(() => {
    API.get('/admin/stats').then(r => setStats(r.data.stats)).catch(()=>{});
  }, []);

  // Users — full paginated list
  const fetchUsers = useCallback(async (p=1, s=search, r=roleFilter) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page:p, limit:15 });
      if (s) params.set('search', s);
      if (r) params.set('role', r);
      const res = await API.get(`/admin/users?${params}`);
      setUsers(res.data.users || []);
      setTotal(res.data.total || 0);
      setPages(res.data.pages || 1);
      setPage(p);
    } catch { toast.error('Failed to load users.'); }
    finally { setLoading(false); }
  }, [search, roleFilter]);

  useEffect(() => { if (activeTab==='users') fetchUsers(1); }, [activeTab]); // eslint-disable-line

  // Search debounce
  useEffect(() => {
    if (activeTab !== 'users') return;
    const t = setTimeout(() => fetchUsers(1, search, roleFilter), 350);
    return () => clearTimeout(t);
  }, [search, roleFilter]); // eslint-disable-line

  const handleCreateAdmin = async (e) => {
    e.preventDefault();
    if (!newAdmin.name || !newAdmin.email || !newAdmin.password) { toast.error('All fields required.'); return; }
    setCreating(true);
    try {
      await API.post('/admin/create-admin', newAdmin);
      toast.success('Admin created! ✅');
      setShowForm(false);
      setNewAdmin({ name:'', email:'', password:'' });
      fetchUsers(1);
    } catch (err) { toast.error(err.message || 'Failed to create admin.'); }
    finally { setCreating(false); }
  };

  const toggleActive = async (id) => {
    try {
      const res = await API.put(`/admin/users/${id}/toggle-active`);
      toast.success(res.data.message);
      setUsers(prev => prev.map(u => u._id===id ? {...u, isActive:!u.isActive} : u));
    } catch (err) { toast.error(err.message || 'Failed.'); }
  };

  const deleteUser = async (id, name) => {
    if (!window.confirm(`Delete ${name}? This cannot be undone.`)) return;
    try {
      await API.delete(`/admin/users/${id}`);
      toast.success('User deleted.');
      setUsers(prev => prev.filter(u => u._id!==id));
      setTotal(t => t-1);
    } catch (err) { toast.error(err.message || 'Failed.'); }
  };

  const inp = { width:'100%',padding:'10px 14px',borderRadius:10,border:'1.5px solid #e2e8f0',fontSize:14,outline:'none',boxSizing:'border-box',background:'#f8fafc',color:'#1e293b' };

  const usersByRole = stats?.usersByRole || [];
  const roles = ['student','alumni','teacher','admin','superadmin'];

  const PaginationBtn = ({ p }) => (
    <button onClick={() => fetchUsers(p)}
      style={{ width:36,height:36,borderRadius:8,border:'1.5px solid',fontWeight:700,fontSize:13,cursor:'pointer',
        borderColor:p===page?'#dc2626':'#e2e8f0',
        background:p===page?'#dc2626':'#fff',
        color:p===page?'#fff':'#374151' }}>
      {p}
    </button>
  );

  return (
    <div style={{ padding:24,maxWidth:1200 }}>
      {/* Header */}
      <div style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:24,flexWrap:'wrap',gap:12 }}>
        <div>
          <h1 style={{ fontSize:24,fontWeight:800,color:'#1e293b',margin:0 }}>Super Admin — System Overview 🛡️</h1>
          <p style={{ color:'#64748b',marginTop:6,fontSize:14 }}>Full control over the Alumni Portal.</p>
        </div>
        <button onClick={() => setShowForm(!showForm)}
          style={{ padding:'10px 20px',background:'#dc2626',color:'#fff',border:'none',borderRadius:12,fontWeight:700,fontSize:14,cursor:'pointer',boxShadow:'0 4px 12px rgba(220,38,38,0.3)' }}>
          {showForm ? '✕ Cancel' : '+ Create Admin'}
        </button>
      </div>

      {/* Create Admin Form */}
      {showForm && (
        <div style={{ background:'#fff',borderRadius:16,padding:24,border:'2px solid #fca5a5',marginBottom:24 }}>
          <h3 style={{ margin:'0 0 16px',color:'#1e293b',fontSize:16,fontWeight:700 }}>🛡️ Create New Admin</h3>
          <form onSubmit={handleCreateAdmin}>
            <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:12,marginBottom:14 }} className="form-grid">
              {[{key:'name',label:'Full Name',ph:'Admin Name',type:'text'},{key:'email',label:'Email',ph:'admin@college.edu',type:'email'},{key:'password',label:'Password',ph:'Min 8 chars',type:'password'}].map(f=>(
                <div key={f.key}>
                  <label style={{ display:'block',fontSize:12,fontWeight:600,color:'#374151',marginBottom:6 }}>{f.label}</label>
                  <input type={f.type} value={newAdmin[f.key]} onChange={e=>setNewAdmin({...newAdmin,[f.key]:e.target.value})} placeholder={f.ph} style={inp} />
                </div>
              ))}
            </div>
            <button type="submit" disabled={creating} style={{ padding:'10px 28px',background:'#dc2626',color:'#fff',border:'none',borderRadius:10,fontWeight:700,fontSize:14,cursor:'pointer' }}>
              {creating ? '⏳ Creating...' : '✅ Create Admin'}
            </button>
          </form>
        </div>
      )}

      {/* Stats */}
      <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:16,marginBottom:28 }} className="stats-grid">
        <StatCard emoji="👥" label="Total Users"    value={stats?.totalUsers  || 0} color="#2563eb" />
        <StatCard emoji="💼" label="Active Jobs"    value={stats?.totalJobs   || 0} color="#059669" />
        <StatCard emoji="📅" label="Total Events"   value={stats?.totalEvents || 0} color="#7c3aed" />
        <StatCard emoji="⏳" label="Pending Alumni" value={stats?.pendingAlumni||0} color="#d97706" />
      </div>

      {/* Tabs */}
      <div style={{ display:'flex',gap:4,background:'#f1f5f9',borderRadius:12,padding:4,marginBottom:20,width:'fit-content' }}>
        {[{id:'overview',label:'📊 Overview'},{id:'users',label:'👥 All Users'}].map(t=>(
          <button key={t.id} onClick={()=>setActiveTab(t.id)}
            style={{ padding:'8px 20px',borderRadius:10,border:'none',cursor:'pointer',fontWeight:activeTab===t.id?700:500,fontSize:14,
              background:activeTab===t.id?'#fff':'transparent',
              color:activeTab===t.id?'#1e293b':'#64748b',
              boxShadow:activeTab===t.id?'0 1px 4px rgba(0,0,0,0.1)':'none',transition:'all 0.15s' }}>
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div style={{ display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))',gap:20 }} className="dash-two-col">
          {/* Users by Role */}
          <div style={{ background:'#fff',borderRadius:16,padding:20,border:'1px solid #e2e8f0' }}>
            <h2 style={{ fontSize:16,fontWeight:700,color:'#1e293b',margin:'0 0 20px' }}>📊 Users by Role</h2>
            {roles.map(role => {
              const r = usersByRole.find(x=>x._id===role);
              const count = r?.count || 0;
              const max = Math.max(...usersByRole.map(x=>x.count), 1);
              return (
                <div key={role} style={{ marginBottom:16 }}>
                  <div style={{ display:'flex',justifyContent:'space-between',marginBottom:6 }}>
                    <span style={{ fontSize:13,fontWeight:600,color:'#374151',textTransform:'capitalize' }}>{role}</span>
                    <span style={{ fontSize:13,fontWeight:700,color:'#1e293b' }}>{count}</span>
                  </div>
                  <div style={{ height:8,background:'#f1f5f9',borderRadius:999,overflow:'hidden' }}>
                    <div style={{ height:'100%',width:`${(count/max)*100}%`,background:ROLE_COLORS[role]||'#64748b',borderRadius:999,transition:'width 0.5s' }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Recent Users Preview */}
          <div style={{ background:'#fff',borderRadius:16,padding:20,border:'1px solid #e2e8f0' }}>
            <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16 }}>
              <h2 style={{ fontSize:16,fontWeight:700,color:'#1e293b',margin:0 }}>🕐 Recent Registrations</h2>
              <button onClick={()=>setActiveTab('users')} style={{ fontSize:12,color:'#2563eb',fontWeight:600,background:'none',border:'none',cursor:'pointer' }}>View All →</button>
            </div>
            {(stats?.recentUsers||[]).map(u => (
              <div key={u._id} style={{ display:'flex',alignItems:'center',gap:10,padding:'10px 0',borderBottom:'1px solid #f8fafc' }}>
                <div style={{ width:36,height:36,borderRadius:'50%',background:`${ROLE_COLORS[u.role]||'#64748b'}20`,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,color:ROLE_COLORS[u.role]||'#64748b',fontSize:14,flexShrink:0 }}>{u.name[0]}</div>
                <div style={{ flex:1,minWidth:0 }}>
                  <p style={{ fontWeight:600,color:'#1e293b',fontSize:13,margin:0,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{u.name}</p>
                  <p style={{ color:'#94a3b8',fontSize:11,margin:'2px 0 0',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{u.email}</p>
                </div>
                <span style={{ fontSize:10,color:ROLE_COLORS[u.role]||'#64748b',background:`${ROLE_COLORS[u.role]||'#64748b'}15`,padding:'2px 8px',borderRadius:999,fontWeight:700,textTransform:'capitalize',flexShrink:0 }}>{u.role}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div>
          {/* Search & Filter */}
          <div style={{ display:'flex',gap:10,marginBottom:16,flexWrap:'wrap' }} className="filter-grid">
            <div style={{ position:'relative',flex:1,minWidth:200 }}>
              <span style={{ position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',fontSize:14,color:'#94a3b8' }}>🔍</span>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name or email..."
                style={{ ...inp,paddingLeft:36 }} />
            </div>
            <select value={roleFilter} onChange={e=>setRoleFilter(e.target.value)} style={{ ...inp,width:'auto',minWidth:150 }}>
              <option value="">All Roles</option>
              {roles.map(r=><option key={r} value={r}>{r}</option>)}
            </select>
            <button onClick={()=>{setSearch('');setRoleFilter('');fetchUsers(1,'','');}}
              style={{ padding:'10px 16px',background:'#f8fafc',border:'1.5px solid #e2e8f0',borderRadius:10,fontSize:13,fontWeight:600,color:'#64748b',cursor:'pointer' }}>
              Clear
            </button>
          </div>

          <div style={{ background:'#fff',borderRadius:16,border:'1px solid #e2e8f0',overflow:'hidden' }}>
            <div style={{ padding:'14px 20px',borderBottom:'1px solid #f1f5f9',display:'flex',justifyContent:'space-between',alignItems:'center' }}>
              <span style={{ fontWeight:700,fontSize:15,color:'#1e293b' }}>All Users</span>
              <span style={{ fontSize:13,color:'#64748b' }}>{total} total</span>
            </div>

            {loading ? (
              <div style={{ padding:48,textAlign:'center',color:'#94a3b8' }}>⏳ Loading users...</div>
            ) : users.length === 0 ? (
              <div style={{ padding:48,textAlign:'center',color:'#94a3b8' }}>
                <div style={{ fontSize:40,marginBottom:8 }}>👥</div>
                <p style={{ fontWeight:600,color:'#64748b' }}>No users found</p>
              </div>
            ) : (
              <>
                {/* Mobile: cards */}
                <div className="mobile-only">
                  {users.map(u => (
                    <div key={u._id} style={{ padding:'14px 16px',borderBottom:'1px solid #f8fafc',display:'flex',alignItems:'center',gap:12 }}>
                      <div style={{ width:40,height:40,borderRadius:'50%',background:`${ROLE_COLORS[u.role]||'#64748b'}20`,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,color:ROLE_COLORS[u.role]||'#64748b',fontSize:16,flexShrink:0 }}>{u.name[0]}</div>
                      <div style={{ flex:1,minWidth:0 }}>
                        <div style={{ fontWeight:700,fontSize:13,color:'#1e293b',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{u.name}</div>
                        <div style={{ fontSize:11,color:'#64748b',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{u.email}</div>
                        <div style={{ display:'flex',gap:6,marginTop:4,flexWrap:'wrap' }}>
                          <span style={{ fontSize:10,color:ROLE_COLORS[u.role]||'#64748b',background:`${ROLE_COLORS[u.role]||'#64748b'}15`,padding:'2px 8px',borderRadius:999,fontWeight:700,textTransform:'capitalize' }}>{u.role}</span>
                          <span style={{ fontSize:10,color:u.isActive?'#16a34a':'#dc2626',background:u.isActive?'#dcfce7':'#fee2e2',padding:'2px 8px',borderRadius:999,fontWeight:700 }}>{u.isActive?'Active':'Inactive'}</span>
                        </div>
                      </div>
                      <div style={{ display:'flex',flexDirection:'column',gap:4 }}>
                        <button onClick={()=>toggleActive(u._id)} style={{ padding:'4px 10px',background:u.isActive?'#fef3c7':'#dcfce7',color:u.isActive?'#d97706':'#16a34a',border:'none',borderRadius:6,fontSize:11,fontWeight:700,cursor:'pointer' }}>
                          {u.isActive?'Deactivate':'Activate'}
                        </button>
                        {u.role!=='superadmin' && <button onClick={()=>deleteUser(u._id,u.name)} style={{ padding:'4px 10px',background:'#fee2e2',color:'#dc2626',border:'none',borderRadius:6,fontSize:11,fontWeight:700,cursor:'pointer' }}>Delete</button>}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop: table */}
                <div className="desktop-only" style={{ overflowX:'auto' }}>
                  <table style={{ width:'100%',borderCollapse:'collapse',fontSize:14 }}>
                    <thead>
                      <tr style={{ borderBottom:'2px solid #f1f5f9',background:'#fafafa' }}>
                        {['User','Role','Verified','Status','Joined','Actions'].map(h=>(
                          <th key={h} style={{ textAlign:'left',padding:'10px 14px',color:'#64748b',fontWeight:600,fontSize:11,textTransform:'uppercase',letterSpacing:0.5,whiteSpace:'nowrap' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {users.map(u=>(
                        <tr key={u._id} style={{ borderBottom:'1px solid #f8fafc',transition:'background 0.1s' }}
                          onMouseEnter={e=>e.currentTarget.style.background='#fafafa'}
                          onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                          <td style={{ padding:'12px 14px' }}>
                            <div style={{ display:'flex',alignItems:'center',gap:8 }}>
                              <div style={{ width:34,height:34,borderRadius:'50%',background:`${ROLE_COLORS[u.role]||'#64748b'}20`,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,color:ROLE_COLORS[u.role]||'#64748b',fontSize:13,flexShrink:0 }}>{u.name[0]}</div>
                              <div>
                                <p style={{ fontWeight:600,color:'#1e293b',margin:0,fontSize:13 }}>{u.name}</p>
                                <p style={{ color:'#94a3b8',fontSize:11,margin:0 }}>{u.email}</p>
                              </div>
                            </div>
                          </td>
                          <td style={{ padding:'12px 14px' }}><span style={{ background:`${ROLE_COLORS[u.role]||'#64748b'}18`,color:ROLE_COLORS[u.role]||'#64748b',fontSize:11,fontWeight:700,padding:'3px 10px',borderRadius:999,textTransform:'capitalize' }}>{u.role}</span></td>
                          <td style={{ padding:'12px 14px',fontSize:15 }}>{u.isEmailVerified?'✅':'❌'}</td>
                          <td style={{ padding:'12px 14px' }}><span style={{ background:u.isActive?'#dcfce7':'#fee2e2',color:u.isActive?'#16a34a':'#dc2626',fontSize:11,fontWeight:700,padding:'3px 10px',borderRadius:999 }}>{u.isActive?'Active':'Inactive'}</span></td>
                          <td style={{ padding:'12px 14px',color:'#64748b',fontSize:12,whiteSpace:'nowrap' }}>{new Date(u.createdAt).toLocaleDateString('en-IN')}</td>
                          <td style={{ padding:'12px 14px' }}>
                            <div style={{ display:'flex',gap:6 }}>
                              <button onClick={()=>toggleActive(u._id)} style={{ padding:'5px 12px',background:u.isActive?'#fef3c7':'#dcfce7',color:u.isActive?'#d97706':'#16a34a',border:'none',borderRadius:6,fontSize:12,fontWeight:700,cursor:'pointer',whiteSpace:'nowrap' }}>
                                {u.isActive?'Deactivate':'Activate'}
                              </button>
                              {u.role!=='superadmin' && (
                                <button onClick={()=>deleteUser(u._id,u.name)} style={{ padding:'5px 12px',background:'#fee2e2',color:'#dc2626',border:'none',borderRadius:6,fontSize:12,fontWeight:700,cursor:'pointer' }}>Delete</button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                {pages > 1 && (
                  <div style={{ padding:'14px 20px',borderTop:'1px solid #f1f5f9',display:'flex',justifyContent:'center',alignItems:'center',gap:6,flexWrap:'wrap' }} className="pagination">
                    <button onClick={()=>fetchUsers(Math.max(1,page-1))} disabled={page===1}
                      style={{ padding:'8px 14px',borderRadius:8,border:'1.5px solid #e2e8f0',background:'#fff',color:page===1?'#cbd5e1':'#374151',fontWeight:600,fontSize:13,cursor:page===1?'not-allowed':'pointer' }} className="prev-next">← Prev</button>
                    {Array.from({length:pages},(_,i)=>i+1).map(p=><PaginationBtn key={p} p={p} />)}
                    <button onClick={()=>fetchUsers(Math.min(pages,page+1))} disabled={page===pages}
                      style={{ padding:'8px 14px',borderRadius:8,border:'1.5px solid #e2e8f0',background:'#fff',color:page===pages?'#cbd5e1':'#374151',fontWeight:600,fontSize:13,cursor:page===pages?'not-allowed':'pointer' }} className="prev-next">Next →</button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      <style>{`
        @media(max-width:768px){ .mobile-only{display:block!important;} .desktop-only{display:none!important;} }
        @media(min-width:769px){ .mobile-only{display:none!important;} .desktop-only{display:block!important;} }
      `}</style>
    </div>
  );
}
