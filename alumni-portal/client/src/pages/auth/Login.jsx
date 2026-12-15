import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

// Just the form: the card, wave and illustration come from AuthShell
export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error('Please fill all fields.'); return; }
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}! 👋`);
      navigate('/dashboard');
    } catch (err) {
      if (err.data?.needsVerification) {
        toast.error('Please verify your email first!');
        navigate('/verify-email', { state: { email: form.email, type: 'EMAIL_VERIFY' } });
      } else {
        toast.error(err.message || 'Login failed.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1 className="access-title">Login</h1>
      <p className="access-lead">Sign in to pick up where you left off.</p>

      <label className="access-label" htmlFor="login-email">Email address</label>
      <input id="login-email" className="access-input" type="email" autoComplete="email"
        value={form.email} placeholder="your@college.edu"
        onChange={(e) => setForm({ ...form, email: e.target.value })} />

      <div className="access-label-row">
        <label className="access-label" htmlFor="login-password">Password</label>
        <Link to="/forgot-password" className="access-link">Forgot password?</Link>
      </div>
      <div className="access-field">
        <input id="login-password" className="access-input has-toggle" autoComplete="current-password"
          type={showPass ? 'text' : 'password'} value={form.password} placeholder="Your password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button type="button" className="access-eye" onClick={() => setShowPass(!showPass)}
          aria-label={showPass ? 'Hide password' : 'Show password'}>
          {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>

      <button type="submit" className="access-btn" disabled={loading}>
        {loading ? 'Signing in…' : 'Sign in'}
      </button>

      <p className="access-switch">
        Don't have an account?<Link to="/register">Create one</Link>
      </p>
    </form>
  );
}
