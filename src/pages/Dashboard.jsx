import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const [sections, setSections] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api('/sections').then(setSections).catch((e) => setError(e.message));
  }, []);

  return (
    <>
      <h1>Welcome, {user.name}</h1>
      <p className="muted">Choose a subject group to open its mark sheet.</p>

      {error && <p className="alert error">{error}</p>}
      {!sections && !error && <p>Loading...</p>}
      {sections && sections.length === 0 && (
        <p className="alert">
          No subject group has been assigned to you yet. Please contact the administrator.
        </p>
      )}

      <div className="grid">
        {sections?.map((s) => (
          <article key={s.id} className="card section">
            <h3>{s.title}</h3>
            <p>{s.description}</p>
            <a className="btn" href={s.url} target="_blank" rel="noopener noreferrer">
              Open mark sheet
            </a>
          </article>
        ))}
      </div>
    </>
  );
}
