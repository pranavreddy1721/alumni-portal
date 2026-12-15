import { useLayoutEffect, useRef, useState } from 'react';
import {
  LayoutDashboard, GraduationCap, Users, Briefcase, CalendarDays, MessageCircle,
  User, UserCheck, ShieldCheck, BarChart3, Settings, LogOut, ChevronsLeft, ChevronsRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Avatar } from './Navbar';
import '../styles/theme.css';
import '../styles/shell.css';

const NAV = {
  student: [
    { id: 'dashboard', label: 'Dashboard',        icon: LayoutDashboard },
    { id: 'alumni',    label: 'Find Alumni',      icon: GraduationCap },
    { id: 'teachers',  label: 'Our Teachers',     icon: Users },
    { id: 'jobs',      label: 'Jobs & Referrals', icon: Briefcase },
    { id: 'events',    label: 'Events',           icon: CalendarDays },
    { id: 'chat',      label: 'Messages',         icon: MessageCircle },
    { id: 'profile',   label: 'My Profile',       icon: User },
  ],
  alumni: [
    { id: 'dashboard', label: 'Dashboard',        icon: LayoutDashboard },
    { id: 'students',  label: 'Students',         icon: GraduationCap },
    { id: 'teachers',  label: 'Teachers',         icon: Users },
    { id: 'jobs',      label: 'Post Jobs',        icon: Briefcase },
    { id: 'events',    label: 'Events',           icon: CalendarDays },
    { id: 'chat',      label: 'Messages',         icon: MessageCircle },
    { id: 'profile',   label: 'My Profile',       icon: User },
  ],
  teacher: [
    { id: 'dashboard', label: 'Dashboard',        icon: LayoutDashboard },
    { id: 'students',  label: 'Students',         icon: GraduationCap },
    { id: 'alumni',    label: 'Alumni Network',   icon: Users },
    { id: 'events',    label: 'Events',           icon: CalendarDays },
    { id: 'chat',      label: 'Messages',         icon: MessageCircle },
    { id: 'profile',   label: 'My Profile',       icon: User },
  ],
  admin: [
    { id: 'dashboard', label: 'Dashboard',        icon: LayoutDashboard },
    { id: 'users',     label: 'Manage Users',     icon: Users },
    { id: 'approvals', label: 'Approvals',        icon: UserCheck, badge: true },
    { id: 'jobs',      label: 'Jobs',             icon: Briefcase },
    { id: 'events',    label: 'Events',           icon: CalendarDays },
  ],
  superadmin: [
    { id: 'dashboard', label: 'Overview',         icon: LayoutDashboard },
    { id: 'users',     label: 'All Users',        icon: Users },
    { id: 'admins',    label: 'Admins',           icon: ShieldCheck },
    { id: 'analytics', label: 'Analytics',        icon: BarChart3 },
    { id: 'settings',  label: 'System',           icon: Settings },
  ],
};

const ROLE_LABELS = {
  student: 'Student', alumni: 'Alumni', teacher: 'Teacher',
  admin: 'Admin', superadmin: 'Super admin',
};

export default function Sidebar({ activeTab, setActiveTab, pendingCount = 0, collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const { user, logout } = useAuth();
  const items = NAV[user?.role] || NAV.student;

  const navRef = useRef(null);
  const itemRefs = useRef({});
  const [pill, setPill] = useState({ top: 0, height: 0, ready: false });

  // The cream pill slides to whichever item is active
  useLayoutEffect(() => {
    const place = () => {
      const el = itemRefs.current[activeTab];
      if (!el) { setPill((p) => ({ ...p, ready: false })); return; }
      setPill({ top: el.offsetTop, height: el.offsetHeight, ready: true });
    };
    place();
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [activeTab, collapsed, items]);

  const handleTab = (id) => {
    setActiveTab(id);
    setMobileOpen?.(false); // auto-close on mobile after tap
  };

  return (
    <>
      {/* Mobile overlay */}
      <div className={`sidebar-overlay ${mobileOpen ? 'open' : ''}`} onClick={() => setMobileOpen?.(false)} />

      <aside className={`shell-side sidebar-mobile-hidden ${mobileOpen ? 'sidebar-mobile-open' : ''} ${collapsed ? 'is-collapsed' : ''}`}>
        <div className="shell-profile">
          <span className="shell-avatar-ring"><Avatar name={user?.name} size={collapsed ? 40 : 64} url={user?.avatar} /></span>
          {!collapsed && (
            <>
              <strong className="shell-name">{user?.name}</strong>
              <span className="shell-mail">{user?.email}</span>
              <span className="shell-role">{ROLE_LABELS[user?.role] || 'Member'}</span>
            </>
          )}
        </div>

        <nav className="shell-nav" ref={navRef}>
          <span className="shell-pill" style={{ transform: `translateY(${pill.top}px)`, height: pill.height, opacity: pill.ready ? 1 : 0 }} />
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <button key={item.id} type="button" ref={(el) => { itemRefs.current[item.id] = el; }}
                className={`shell-link ${activeTab === item.id ? 'is-active' : ''}`}
                onClick={() => handleTab(item.id)} title={collapsed ? item.label : undefined}>
                <Icon size={19} strokeWidth={1.9} />
                {!collapsed && <span className="shell-link-label">{item.label}</span>}
                {!collapsed && item.badge && pendingCount > 0 && <span className="shell-badge">{pendingCount}</span>}
              </button>
            );
          })}
        </nav>

        <div className="shell-foot">
          <button type="button" className="shell-foot-btn" onClick={() => setCollapsed(!collapsed)}>
            {collapsed ? <ChevronsRight size={18} /> : <ChevronsLeft size={18} />}
            {!collapsed && <span>Collapse</span>}
          </button>
          <button type="button" className="shell-foot-btn" onClick={logout}>
            <LogOut size={18} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
