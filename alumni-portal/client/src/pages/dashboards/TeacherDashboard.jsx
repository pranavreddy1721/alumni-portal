import { GraduationCap, Users, CalendarDays, Star, MessageCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Hero, { greeting } from '../../components/dash/Hero';
import StatTile from '../../components/dash/StatTile';

const topStudents = [
  { name: 'Ravi Sharma', cgpa: '9.2', dept: 'Computer Science' },
  { name: 'Priya Nair', cgpa: '8.9', dept: 'Information Tech' },
  { name: 'Ankit Jain', cgpa: '8.7', dept: 'Computer Science' },
  { name: 'Sneha Patel', cgpa: '8.5', dept: 'Electronics' },
];

export default function TeacherDashboard() {
  const { user } = useAuth();

  return (
    <div className="dash page-pad">
      <Hero
        title={`${greeting()}, ${user?.name?.split(' ')[0]}`}
        text="Guide students and connect them with the alumni network."
        stat={{ value: 145, label: 'students with you' }}
      />

      <div className="dash-stats">
        <StatTile dark icon={GraduationCap} label="My Students" value="145" order={1} />
        <StatTile icon={Users} label="Alumni Network" value="320" order={2} />
        <StatTile icon={CalendarDays} label="Events Created" value="5" order={3} />
        <StatTile icon={Star} label="Recommendations" value="32" order={4} />
      </div>

      <section className="dash-panel rise" style={{ '--i': 5 }}>
        <h2><Star size={18} /> Top students to recommend</h2>
        {topStudents.map((s) => (
          <div key={s.name} className="dash-person">
            <span className="dash-avatar">{s.name[0]}</span>
            <div className="dash-person-body">
              <p className="dash-row-title">{s.name}</p>
              <p className="dash-row-sub">{s.dept} · CGPA {s.cgpa}</p>
            </div>
            <span className="dash-chip ok">CGPA {s.cgpa}</span>
            <button className="dash-btn primary">Recommend</button>
          </div>
        ))}
      </section>

      <section className="dash-panel dash-panel-stack rise" style={{ '--i': 6 }}>
        <h2>Quick actions</h2>
        <div className="dash-actions">
          <button className="dash-action"><CalendarDays size={18} /> Create Event</button>
          <button className="dash-action"><Users size={18} /> Browse Alumni</button>
          <button className="dash-action"><MessageCircle size={18} /> Send Message</button>
        </div>
      </section>
    </div>
  );
}
