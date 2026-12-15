import { useState, useEffect } from 'react';
import { Users, Briefcase, CalendarDays, MessageCircle, MapPin } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';
import Hero, { greeting } from '../../components/dash/Hero';
import StatTile from '../../components/dash/StatTile';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [jobTotal, setJobTotal] = useState(0);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    API.get('/jobs?limit=4').then((r) => {
      setJobs(r.data.jobs || []);
      setJobTotal(r.data.total || 0);
    }).catch(() => {});
    API.get('/events?limit=3&upcoming=true').then((r) => setEvents(r.data.events || [])).catch(() => {});
  }, []);

  return (
    <div className="dash page-pad">
      <Hero
        title={`${greeting()}, ${user?.name?.split(' ')[0]}`}
        text="Here's what's happening in your portal today."
        stat={{ value: jobTotal, label: 'open opportunities' }}
      />

      <div className="dash-stats">
        <StatTile dark icon={Users} label="Alumni Connected" value="12" order={1} />
        <StatTile icon={Briefcase} label="Jobs Applied" value="5" order={2} />
        <StatTile icon={CalendarDays} label="Events Joined" value="3" order={3} />
        <StatTile icon={MessageCircle} label="New Messages" value="8" order={4} />
      </div>

      <div className="dash-panels dash-two-col">
        <section className="dash-panel rise" style={{ '--i': 5 }}>
          <h2><Briefcase size={18} /> Latest jobs</h2>
          {jobs.length === 0 ? (
            <p className="dash-empty">No jobs yet. Check back soon!</p>
          ) : jobs.map((job) => (
            <div key={job._id} className="dash-row">
              <div>
                <p className="dash-row-title">{job.title}</p>
                <p className="dash-row-sub">{job.company} · {job.location}</p>
              </div>
              <span className={`dash-chip ${job.type === 'internship' ? 'warm' : ''}`}>{job.type}</span>
            </div>
          ))}
        </section>

        <section className="dash-panel rise" style={{ '--i': 6 }}>
          <h2><CalendarDays size={18} /> Upcoming events</h2>
          {events.length === 0 ? (
            <p className="dash-empty">No upcoming events.</p>
          ) : events.map((ev) => (
            <div key={ev._id} className="dash-row">
              <div>
                <p className="dash-row-title">{ev.title}</p>
                <p className="dash-row-sub"><MapPin size={12} style={{ verticalAlign: '-1px' }} /> {ev.venue} · {new Date(ev.date).toLocaleDateString('en-IN')}</p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
