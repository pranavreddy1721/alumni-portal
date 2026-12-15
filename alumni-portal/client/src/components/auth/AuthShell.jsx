import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import LiquidPanel from './LiquidPanel';
import CampusArt from './CampusArt';
import Login from '../../pages/auth/Login';
import Register from '../../pages/auth/Register';
import '../../styles/theme.css';
import '../../styles/auth.css';

function Crest({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 44" aria-hidden="true">
      <path d="M20 2 5 7v14c0 10 6.5 17.5 15 21 8.5-3.5 15-11 15-21V7z" fill="#e7f1ec" stroke="#2f5648" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="20,12 31,17 20,22 9,17" fill="#2f5648" />
      <path d="M14 20v6c0 2 3 3.500 6 3.500s6-1.500 6-3.500v-6l-6 2.500z" fill="#274a3d" />
      <path d="M31 17v8" stroke="#d5a42c" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// Both forms live inside one card. The route decides which one is wanted (`mode`),
// `shown` is what the card is currently laid out for and flips halfway through the wave.
export default function AuthShell() {
  const { pathname } = useLocation();
  const mode = pathname.startsWith('/register') ? 'register' : 'login';

  const [shown, setShown] = useState(mode);
  const [phase, setPhase] = useState('idle'); // idle | out | in

  useEffect(() => {
    if (mode !== shown) setPhase('out');
    // only react to the route changing, `shown` is updated by the panel callbacks
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const formOn = (name) => mode === name && shown === name && phase !== 'out';

  return (
    <div className="access-page">
      <span className="access-orb orb-a" aria-hidden="true" />
      <span className="access-orb orb-b" aria-hidden="true" />
      <span className="access-orb orb-c" aria-hidden="true" />

      <main className={`access-card is-${shown} phase-${phase}`}>
        <LiquidPanel
          mode={mode}
          onMidpoint={() => { setShown(mode); setPhase('in'); }}
          onSettled={() => setPhase('idle')}
        />

        <aside className="access-art">
          <div className="access-brand">
            <Crest />
            <div>
              <strong>Alumni Portal</strong>
              <span>Students, alumni and teachers</span>
            </div>
          </div>
          <CampusArt />
          <p className="access-legal">© 2026 Alumni Portal</p>
        </aside>

        <section className="access-slot">
          <div className="access-mobile-brand">
            <Crest size={34} />
            <strong>Alumni Portal</strong>
          </div>

          <div className={`access-form ${formOn('login') ? 'on' : ''}`} aria-hidden={!formOn('login')}>
            <Login />
          </div>
          <div className={`access-form ${formOn('register') ? 'on' : ''}`} aria-hidden={!formOn('register')}>
            <Register />
          </div>

          <p className="access-help">Trouble signing in? Ask your campus admin.</p>
        </section>
      </main>
    </div>
  );
}
