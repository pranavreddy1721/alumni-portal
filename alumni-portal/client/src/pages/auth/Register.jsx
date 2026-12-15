import { useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import authService from '../../services/authService';
import toast from 'react-hot-toast';

const ROLES = [
  { value: 'student', label: 'Student', desc: 'Find alumni & jobs' },
  { value: 'alumni', label: 'Alumni', desc: 'Share & refer jobs' },
  { value: 'teacher', label: 'Teacher', desc: 'Guide students' },
];

const hasUpper = (text) => /(?=.*[A-Z])/.test(text);
const hasNumber = (text) => /(?=.*[0-9])/.test(text);

// Just the form: the card, wave and illustration come from AuthShell
export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'student' });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.password || form.password.length < 8) e.password = 'Min 8 characters';
    else if (!hasUpper(form.password)) e.password = 'Must have 1 uppercase letter';
    else if (!hasNumber(form.password)) e.password = 'Must have 1 number';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    return e;
  };

  const handleChange = useCallback((field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await authService.register({
        name: form.name, email: form.email,
        password: form.password, role: form.role,
      });
      toast.success('Account created! Check your email for OTP.');
      navigate('/verify-email', { state: { email: form.email, type: 'EMAIL_VERIFY' } });
    } catch (err) {
      const msg = err.message || '';
      if (msg.includes('already registered')) {
        toast.error('Email already registered. Please login.');
      } else if (msg.includes('All fields') || msg.includes('Password')) {
        toast.error(msg);
      } else {
        // Registration might have succeeded but the email failed, so carry on to the OTP page
        toast.success('Account created! Check your email for OTP. (Check spam too)');
        navigate('/verify-email', { state: { email: form.email, type: 'EMAIL_VERIFY' } });
      }
    } finally {
      setLoading(false);
    }
  };

  const inputClass = (name, extra = '') => `access-input ${extra} ${errors[name] ? 'bad' : ''}`.trim();

  return (
    <form onSubmit={handleSubmit} autoComplete="off">
      <h1 className="access-title">Register</h1>
      <p className="access-lead">Join the alumni network in a minute.</p>

      <label className="access-label" htmlFor="reg-name">Full name</label>
      <input id="reg-name" type="text" className={inputClass('name')} value={form.name} placeholder="e.g. Rahul Sharma"
        onChange={(e) => handleChange('name', e.target.value)} />
      {errors.name && <p className="access-error">{errors.name}</p>}

      <label className="access-label" htmlFor="reg-email">Email address</label>
      <input id="reg-email" type="email" className={inputClass('email')} value={form.email} placeholder="your@college.edu"
        onChange={(e) => handleChange('email', e.target.value)} />
      {errors.email && <p className="access-error">{errors.email}</p>}

      <label className="access-label" htmlFor="reg-password">Password</label>
      <div className="access-field">
        <input id="reg-password" className={inputClass('password', 'has-toggle')} type={showPassword ? 'text' : 'password'}
          value={form.password} placeholder="Min 8 chars, 1 uppercase, 1 number"
          onChange={(e) => handleChange('password', e.target.value)} />
        <button type="button" className="access-eye" onClick={() => setShowPassword((p) => !p)}
          aria-label={showPassword ? 'Hide password' : 'Show password'}>
          {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
      {errors.password && <p className="access-error">{errors.password}</p>}
      {form.password && (
        <div className="access-hint">
          <span className={form.password.length >= 8 ? 'ok' : ''}>{form.password.length >= 8 ? '✓' : '○'} 8+ characters</span>
          <span className={hasUpper(form.password) ? 'ok' : ''}>{hasUpper(form.password) ? '✓' : '○'} Uppercase</span>
          <span className={hasNumber(form.password) ? 'ok' : ''}>{hasNumber(form.password) ? '✓' : '○'} Number</span>
        </div>
      )}

      <label className="access-label" htmlFor="reg-confirm">Confirm password</label>
      <div className="access-field">
        <input id="reg-confirm" className={inputClass('confirmPassword', 'has-toggle')} type={showConfirm ? 'text' : 'password'}
          value={form.confirmPassword} placeholder="Repeat your password"
          onChange={(e) => handleChange('confirmPassword', e.target.value)} />
        <button type="button" className="access-eye" onClick={() => setShowConfirm((p) => !p)}
          aria-label={showConfirm ? 'Hide password' : 'Show password'}>
          {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
      {form.confirmPassword && (
        <p className={`access-match ${form.password === form.confirmPassword ? 'ok' : ''}`}>
          {form.password === form.confirmPassword ? '✓ Passwords match' : 'Passwords do not match'}
        </p>
      )}
      {errors.confirmPassword && !form.confirmPassword && <p className="access-error">{errors.confirmPassword}</p>}

      <span className="access-label">I am a…</span>
      <div className="access-roles">
        {ROLES.map((r) => (
          <button key={r.value} type="button" title={r.desc}
            className={`access-role ${form.role === r.value ? 'picked' : ''}`}
            onClick={() => setForm((prev) => ({ ...prev, role: r.value }))}>
            {r.label}
          </button>
        ))}
      </div>

      <button type="submit" className="access-btn" disabled={loading}>
        {loading ? 'Creating account…' : 'Create account'}
      </button>

      <p className="access-switch">
        Already have an account?<Link to="/login">Sign in</Link>
      </p>
    </form>
  );
}
