import useCountUp from './useCountUp';

export default function StatTile({ icon: Icon, label, value, dark = false, badge = 0, order = 0 }) {
  const shown = useCountUp(value ?? 0);
  return (
    <div className={`dash-stat rise ${dark ? 'is-dark' : ''}`} style={{ '--i': order }}>
      {badge > 0 && <span className="dash-stat-badge">{badge}</span>}
      <div className="dash-stat-label">{Icon && <Icon size={16} strokeWidth={2} />}{label}</div>
      <p className="stat-val">{shown}</p>
    </div>
  );
}
