import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import toast from 'react-hot-toast';

export const Avatar = ({ name='', size=36, url='' }) => {
  const colors = ['#4f46e5','#7c3aed','#db2777','#059669','#d97706','#dc2626','#2563eb'];
  const bg = colors[(name||'').charCodeAt(0) % colors.length];
  const initials = (name||'U').split(' ').map(n=>n[0]).join('').toUpperCase().slice(0,2);
  if (url) return <img src={url} alt={name} style={{ width:size,height:size,borderRadius:'50%',objectFit:'cover',flexShrink:0,border:'2px solid #e2e8f0' }} />;
  return <div style={{ width:size,height:size,borderRadius:'50%',background:bg,display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:700,fontSize:size*0.36,flexShrink:0 }}>{initials}</div>;
};

const ROLE_COLORS = { student:'#2563eb', alumni:'#059669', teacher:'#7c3aed', admin:'#d97706', superadmin:'#dc2626' };

const TYPE_ICONS = { job:'💼', event:'📅', message:'💬', registration:'👤', approval:'✅', system:'🔔' };

// ── Global Search ─────────────────────────────────────────────
function GlobalSearch({ onNavigate }) {
  const [q, setQ]         = useState('');
  const [results, setRes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [open, setOpen]   = useState(false);
  const ref               = useRef(null);
  const timer             = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const search = async (val) => {
    if (!val.trim() || val.trim().length < 2) { setRes(null); setOpen(false); return; }
    setLoading(true);
    try {
      const [jobsRes, eventsRes, usersRes] = await Promise.allSettled([
        API.get(`/jobs?limit=4`).then(r => (r.data.jobs||[]).filter(j=>
          j.title?.toLowerCase().includes(val.toLowerCase()) ||
          j.company?.toLowerCase().includes(val.toLowerCase())
        ).slice(0,3)),
        API.get(`/events?limit=20`).then(r => (r.data.events||[]).filter(ev=>
          ev.title?.toLowerCase().includes(val.toLowerCase())
        ).slice(0,3)),
        API.get(`/profiles/alumni/search?search=${encodeURIComponent(val)}&limit=3`).then(r => (r.data.profiles||[])).catch(()=>[]),
      ]);
      setRes({
        jobs:   jobsRes.status==='fulfilled'   ? jobsRes.value   : [],
        events: eventsRes.status==='fulfilled' ? eventsRes.value : [],
        users:  usersRes.status==='fulfilled'  ? usersRes.value  : [],
      });
      setOpen(true);
    } catch(e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleChange = (e) => {
    const val = e.target.value;
    setQ(val);
    clearTimeout(timer.current);
    if (!val.trim()) { setRes(null); setOpen(false); return; }
    timer.current = setTimeout(() => search(val), 350);
  };

  const total = res ? (res.jobs.length + res.events.length + res.users.length) : 0;

  return (
    <div ref={ref} style={{ flex:1, maxWidth:420, position:'relative' }}>
      <span style={{ position:'absolute',left:12,top:'50%',transform:'translateY(-50%)',fontSize:14,color:'#94a3b8',pointerEvents:'none' }}>🔍</span>
      <input
        value={q}
        onChange={handleChange}
        onFocus={() => { if (res) setOpen(true); }}
        placeholder="Search jobs, events, alumni..."
        style={{ width:'100%',padding:'9px 12px 9px 34px',borderRadius:12,border:'1.5px solid #e2e8f0',background:'#f8fafc',fontSize:13,color:'#374151',outline:'none',boxSizing:'border-box' }}
        onFocusCapture={e => { e.target.style.borderColor='#2563eb'; e.target.style.background='#fff'; }}
        onBlur={e => { e.target.style.borderColor='#e2e8f0'; e.target.style.background='#f8fafc'; }}
      />
      {loading && <span style={{ position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',fontSize:12,color:'#94a3b8' }}>⏳</span>}

      {open && res && (
        <div style={{ position:'absolute',top:'calc(100% + 6px)',left:0,right:0,background:'#fff',borderRadius:16,boxShadow:'0 8px 32px rgba(0,0,0,0.15)',border:'1px solid #e2e8f0',zIndex:200,overflow:'hidden',maxHeight:400,overflowY:'auto' }}>
          {total === 0 ? (
            <div style={{ padding:24,textAlign:'center',color:'#94a3b8' }}>
              <div style={{ fontSize:32,marginBottom:8 }}>🔍</div>
              <p style={{ fontSize:13,fontWeight:600,color:'#64748b',margin:0 }}>No results for "{q}"</p>
              <p style={{ fontSize:12,color:'#94a3b8',marginTop:4 }}>Try a different keyword</p>
            </div>
          ) : (
            <>
              {res.jobs.length > 0 && (
                <div>
                  <div style={{ padding:'8px 16px 4px',fontSize:11,fontWeight:700,color:'#94a3b8',textTransform:'uppercase',letterSpacing:1 }}>💼 Jobs</div>
                  {res.jobs.map(j => (
                    <button key={j._id} onClick={() => { onNavigate('jobs'); setOpen(false); setQ(''); }}
                      style={{ width:'100%',display:'flex',alignItems:'center',gap:10,padding:'10px 16px',border:'none',background:'transparent',cursor:'pointer',textAlign:'left' }}
                      onMouseEnter={el=>el.currentTarget.style.background='#f8fafc'}
                      onMouseLeave={el=>el.currentTarget.style.background='transparent'}>
                      <div style={{ width:36,height:36,borderRadius:10,background:'#eff6ff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,flexShrink:0 }}>💼</div>
                      <div style={{ minWidth:0 }}>
                        <div style={{ fontWeight:600,fontSize:13,color:'#1e293b',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{j.title}</div>
                        <div style={{ fontSize:11,color:'#64748b' }}>{j.company} · {j.type}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {res.events.length > 0 && (
                <div>
                  <div style={{ padding:'8px 16px 4px',fontSize:11,fontWeight:700,color:'#94a3b8',textTransform:'uppercase',letterSpacing:1,borderTop:res.jobs.length>0?'1px solid #f1f5f9':'none' }}>📅 Events</div>
                  {res.events.map(ev => (
                    <button key={ev._id} onClick={() => { onNavigate('events'); setOpen(false); setQ(''); }}
                      style={{ width:'100%',display:'flex',alignItems:'center',gap:10,padding:'10px 16px',border:'none',background:'transparent',cursor:'pointer',textAlign:'left' }}
                      onMouseEnter={el=>el.currentTarget.style.background='#f8fafc'}
                      onMouseLeave={el=>el.currentTarget.style.background='transparent'}>
                      <div style={{ width:36,height:36,borderRadius:10,background:'#f5f3ff',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,flexShrink:0 }}>📅</div>
                      <div style={{ minWidth:0 }}>
                        <div style={{ fontWeight:600,fontSize:13,color:'#1e293b',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{ev.title}</div>
                        <div style={{ fontSize:11,color:'#64748b' }}>{new Date(ev.date).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})} · {ev.category}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
              {res.users.length > 0 && (
                <div>
                  <div style={{ padding:'8px 16px 4px',fontSize:11,fontWeight:700,color:'#94a3b8',textTransform:'uppercase',letterSpacing:1,borderTop:'1px solid #f1f5f9' }}>👤 Alumni</div>
                  {res.users.map(u => (
                    <button key={u._id||u.userId} onClick={() => { onNavigate('alumni'); setOpen(false); setQ(''); }}
                      style={{ width:'100%',display:'flex',alignItems:'center',gap:10,padding:'10px 16px',border:'none',background:'transparent',cursor:'pointer',textAlign:'left' }}
                      onMouseEnter={el=>el.currentTarget.style.background='#f8fafc'}
                      onMouseLeave={el=>el.currentTarget.style.background='transparent'}>
                      <div style={{ width:36,height:36,borderRadius:'50%',background:'#ecfdf5',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,color:'#059669',fontSize:14,flexShrink:0 }}>{(u.fullName||u.name||'?')[0]}</div>
                      <div style={{ minWidth:0 }}>
                        <div style={{ fontWeight:600,fontSize:13,color:'#1e293b',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{u.fullName||u.name}</div>
                        <div style={{ fontSize:11,color:'#64748b' }}>{u.currentCompany||u.department||'Alumni'}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ── Notification Panel ────────────────────────────────────────
function NotificationPanel({ onNavigate }) {
  const [open, setOpen]             = useState(false);
  const [notifs, setNotifs]         = useState([]);
  const [unread, setUnread]         = useState(0);
  const [loading, setLoading]       = useState(false);
  const ref                         = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Poll unread count every 30s
  useEffect(() => {
    const fetch = () => {
      API.get('/notifications').then(r => {
        setNotifs(r.data.notifications || []);
        setUnread(r.data.unreadCount || 0);
      }).catch(() => {});
    };
    fetch();
    const id = setInterval(fetch, 30000);
    return () => clearInterval(id);
  }, []);

  const openPanel = () => {
    setOpen(o => !o);
    if (!open && unread > 0) {
      setLoading(true);
      API.get('/notifications').then(r => {
        setNotifs(r.data.notifications || []);
        setUnread(r.data.unreadCount || 0);
      }).finally(() => setLoading(false));
    }
  };

  const markAll = async () => {
    await API.put('/notifications/read-all').catch(()=>{});
    setNotifs(n => n.map(x => ({ ...x, isRead:true })));
    setUnread(0);
  };

  const handleClick = async (n) => {
    if (!n.isRead) {
      await API.put(`/notifications/${n._id}/read`).catch(()=>{});
      setNotifs(prev => prev.map(x => x._id===n._id ? {...x,isRead:true} : x));
      setUnread(u => Math.max(0, u-1));
    }
    if (n.link) onNavigate(n.link);
    setOpen(false);
  };

  const timeAgo = (d) => {
    const diff = Date.now() - new Date(d);
    if (diff < 60000)    return 'just now';
    if (diff < 3600000)  return `${Math.floor(diff/60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff/3600000)}h ago`;
    return `${Math.floor(diff/86400000)}d ago`;
  };

  return (
    <div ref={ref} style={{ position:'relative' }}>
      <button onClick={openPanel}
        style={{ background:'none',border:'none',cursor:'pointer',position:'relative',padding:'6px 8px',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',transition:'background 0.15s' }}
        onMouseEnter={el=>el.currentTarget.style.background='#f1f5f9'}
        onMouseLeave={el=>el.currentTarget.style.background='none'}>
        <span style={{ fontSize:20 }}>🔔</span>
        {unread > 0 && (
          <span style={{ position:'absolute',top:2,right:2,background:'#ef4444',color:'#fff',borderRadius:999,fontSize:10,fontWeight:800,minWidth:18,height:18,display:'flex',alignItems:'center',justifyContent:'center',border:'2px solid #fff',padding:'0 3px' }}>
            {unread > 99 ? '99+' : unread}
          </span>
        )}
      </button>

      {open && (
        <div style={{ position:'absolute',top:'calc(100% + 8px)',right:0,width:360,background:'#fff',borderRadius:16,boxShadow:'0 8px 32px rgba(0,0,0,0.15)',border:'1px solid #e2e8f0',zIndex:200,overflow:'hidden' }}>
          {/* Header */}
          <div style={{ padding:'14px 16px',borderBottom:'1px solid #f1f5f9',display:'flex',alignItems:'center',justifyContent:'space-between' }}>
            <div style={{ display:'flex',alignItems:'center',gap:8 }}>
              <span style={{ fontSize:16,fontWeight:800,color:'#1e293b' }}>Notifications</span>
              {unread > 0 && <span style={{ background:'#ef4444',color:'#fff',borderRadius:999,fontSize:11,fontWeight:700,padding:'1px 8px' }}>{unread}</span>}
            </div>
            {unread > 0 && (
              <button onClick={markAll} style={{ fontSize:12,color:'#2563eb',fontWeight:600,background:'none',border:'none',cursor:'pointer',padding:'4px 8px',borderRadius:6 }}
                onMouseEnter={el=>el.currentTarget.style.background='#eff6ff'}
                onMouseLeave={el=>el.currentTarget.style.background='none'}>
                Mark all read
              </button>
            )}
          </div>

          {/* List */}
          <div style={{ maxHeight:360,overflowY:'auto' }}>
            {loading ? (
              <div style={{ padding:32,textAlign:'center',color:'#94a3b8',fontSize:13 }}>⏳ Loading...</div>
            ) : notifs.length === 0 ? (
              <div style={{ padding:32,textAlign:'center',color:'#94a3b8' }}>
                <div style={{ fontSize:40,marginBottom:8 }}>🔔</div>
                <p style={{ fontSize:13,fontWeight:600,color:'#64748b',margin:0 }}>All caught up!</p>
                <p style={{ fontSize:12,marginTop:4 }}>No notifications yet</p>
              </div>
            ) : notifs.map(n => (
              <button key={n._id} onClick={() => handleClick(n)}
                style={{ width:'100%',display:'flex',alignItems:'flex-start',gap:12,padding:'12px 16px',border:'none',background:n.isRead?'transparent':'#eff6ff',cursor:'pointer',textAlign:'left',borderBottom:'1px solid #f8fafc',transition:'background 0.15s' }}
                onMouseEnter={el=>el.currentTarget.style.background='#f8fafc'}
                onMouseLeave={el=>el.currentTarget.style.background=n.isRead?'transparent':'#eff6ff'}>
                <div style={{ width:36,height:36,borderRadius:10,background:`${n.isRead?'#f1f5f9':'#dbeafe'}`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,flexShrink:0 }}>
                  {TYPE_ICONS[n.type] || '🔔'}
                </div>
                <div style={{ flex:1,minWidth:0 }}>
                  <div style={{ fontWeight:n.isRead?500:700,fontSize:13,color:'#1e293b',lineHeight:1.4,marginBottom:2 }}>{n.title}</div>
                  <div style={{ fontSize:12,color:'#64748b',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap' }}>{n.body}</div>
                  <div style={{ fontSize:11,color:'#94a3b8',marginTop:3 }}>{timeAgo(n.createdAt)}</div>
                </div>
                {!n.isRead && <div style={{ width:8,height:8,borderRadius:'50%',background:'#2563eb',flexShrink:0,marginTop:4 }} />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── NAVBAR ────────────────────────────────────────────────────
export default function Navbar({ onMenuToggle, onNavigate }) {
  const { user } = useAuth();
  const color = ROLE_COLORS[user?.role] || '#2563eb';

  return (
    <div style={{ height:64,background:'#fff',borderBottom:'1px solid #e2e8f0',display:'flex',alignItems:'center',padding:'0 16px',flexShrink:0,gap:10,position:'sticky',top:0,zIndex:100 }}>
      <button onClick={onMenuToggle}
        style={{ background:'none',border:'none',cursor:'pointer',fontSize:22,color:'#64748b',display:'flex',alignItems:'center',padding:6,borderRadius:8,flexShrink:0 }}
        aria-label="Toggle menu">☰</button>

      <div className="navbar-search" style={{ display:'none' }}>
        <GlobalSearch onNavigate={onNavigate} />
      </div>

      <div style={{ flex:1 }} />

      <div style={{ display:'flex',alignItems:'center',gap:8,flexShrink:0 }}>
        <NotificationPanel onNavigate={onNavigate} />

        <div style={{ display:'flex',alignItems:'center',gap:8 }}>
          <Avatar name={user?.name} size={34} url={user?.avatar} />
          <div className="navbar-userinfo" style={{ display:'none',lineHeight:1.3 }}>
            <div style={{ fontWeight:700,fontSize:13,color:'#1e293b',whiteSpace:'nowrap',maxWidth:130,overflow:'hidden',textOverflow:'ellipsis' }}>{user?.name}</div>
            <div style={{ fontSize:10,color:'#fff',fontWeight:600,background:color,padding:'1px 7px',borderRadius:999,textTransform:'capitalize',display:'inline-block' }}>{user?.role}</div>
          </div>
        </div>
      </div>

      <style>{`
        @media(min-width:640px){ .navbar-userinfo{ display:block !important; } }
        @media(min-width:769px){ .navbar-search{ display:block !important; } }
      `}</style>
    </div>
  );
}
