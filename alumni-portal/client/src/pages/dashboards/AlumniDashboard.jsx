import { useState, useEffect } from 'react';
import { GraduationCap, Briefcase, MessageCircle, Star, HeartHandshake } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import API from '../../services/api';
import Hero, { greeting } from '../../components/dash/Hero';
import StatTile from '../../components/dash/StatTile';

export default function AlumniDashboard() {
  const { user } = useAuth();
  const [myJobs, setMyJobs] = useState([]);

  useEffect(() => {
    API.get('/jobs?limit=5').then((r) => setMyJobs(r.data.jobs?.filter((j) => j.postedBy?._id === user?.id) || [])).catch(() => {});
  }, [user]);

  const applications = myJobs.reduce((sum, job) => sum + (job.applicants?.length || 0), 0);

  return (
    <div className="dash page-pad">
      <Hero
        title={`${greeting()}, ${user?.name?.split(' ')[0]}`}
        text="Make an impact: mentor students and share opportunities."
        stat={{ value: applications, label: 'applications on your jobs' }}
      />

      <div className="dash-stats">
        <StatTile dark icon={GraduationCap} label="Students Helped" value="28" order={1} />
        <StatTile icon={Briefcase} label="Jobs Posted" value={myJobs.length} order={2} />
        <StatTile icon={MessageCircle} label="Messages" value="14" order={3} />
        <StatTile icon={Star} label="Mentorship Requests" value="5" order={4} />
      </div>

      <section className="dash-panel rise" style={{ '--i': 5 }}>
        <h2><Briefcase size={18} /> My posted jobs</h2>
        {myJobs.length === 0 ? (
          <div className="dash-empty">
            <p>You haven't posted any jobs yet.</p>
            <p>Go to the Jobs tab to post your first referral!</p>
          </div>
        ) : myJobs.map((job) => (
          <div key={job._id} className="dash-row">
            <div>
              <p className="dash-row-title">{job.title}</p>
              <p className="dash-row-sub">{job.company} · {job.applicants?.length || 0} applicants</p>
            </div>
            <span className="dash-chip ok">Active</span>
          </div>
        ))}
      </section>

      <section className="dash-panel dash-panel-stack rise" style={{ '--i': 6 }}>
        <h2><HeartHandshake size={18} /> Mentorship requests</h2>
        {['Ananya Singh', 'Ravi Kumar', 'Preet Kaur'].map((name, i) => (
          <div key={name} className="dash-person mentorship-row">
            <span className="dash-avatar">{name[0]}</span>
            <div className="dash-person-body">
              <p className="dash-row-title">{name}</p>
              <p className="dash-row-sub">Requesting mentorship · {i + 1}d ago</p>
            </div>
            <div className="btn-group" style={{ display: 'flex', gap: 8 }}>
              <button className="dash-btn primary">Accept</button>
              <button className="dash-btn quiet">Decline</button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
