import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [done, setDone] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const d = await api('/auth/signup', { method: 'POST', body: form });
      setDone(d.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="card form">
        <h2>Account created</h2>
        <p className="alert success">{done}</p>
        <Link to="/login">Back to log in</Link>
      </div>
    );
  }

  return (
    <form className="card form" onSubmit={submit}>
      <h2>Teacher sign up</h2>
      {error && <p className="alert error">{error}</p>}
      <label>Full name
        <input value={form.name} onChange={set('name')} required />
      </label>
      <label>Email
        <input type="email" value={form.email} onChange={set('email')} required />
      </label>
      <label>Password (min. 6 characters)
        <input type="password" minLength={6} value={form.password} onChange={set('password')} required />
      </label>
      <button className="btn" disabled={busy}>{busy ? 'Please wait...' : 'Create account'}</button>
      <p className="muted">Already registered? <Link to="/login">Log in</Link></p>
    </form>
  );
}
