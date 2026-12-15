import useCountUp from './useCountUp';

const today = () => new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

export const greeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

// Dark card at the top of every dashboard
export default function Hero({ title, text, stat }) {
  const number = useCountUp(stat?.value ?? 0);
  return (
    <section className="dash-hero rise" style={{ '--i': 0 }}>
      <div>
        <small>{today()}</small>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      {stat && (
        <div className="dash-hero-stat">
          <b>{number}</b>
          <span>{stat.label}</span>
        </div>
      )}
    </section>
  );
}
