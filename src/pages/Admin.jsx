import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [sections, setSections] = useState([]);
  const [msg, setMsg] = useState('');

  async function load() {
    const [u, s] = await Promise.all([api('/admin/users'), api('/sections')]);
    setUsers(u);
    setSections(s);
  }
  useEffect(() => { load().catch((e) => setMsg(e.message)); }, []);

  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(''), 2500); };

  async function patch(user, changes) {
    try {
      await api(`/admin/users/${user.id}`, { method: 'PATCH', body: changes });
      await load();
      flash('Saved');
    } catch (e) { flash(e.message); }
  }

  function toggleSection(user, sectionId) {
    const ids = user.sectionIds.includes(sectionId)
      ? user.sectionIds.filter((i) => i !== sectionId)
      : [...user.sectionIds, sectionId];
    patch(user, { sectionIds: ids });
  }

  async function remove(user) {
    if (!window.confirm(`Delete ${user.name}?`)) return;
    try {
      await api(`/admin/users/${user.id}`, { method: 'DELETE' });
      await load();
    } catch (e) { flash(e.message); }
  }

  async function saveSection(s) {
    try {
      await api(`/admin/sections/${s.id}`, {
        method: 'PUT',
        body: { title: s.title, description: s.description, url: s.url },
      });
      flash('Section saved');
    } catch (e) { flash(e.message); }
  }

  const editSection = (id, key, value) =>
    setSections(sections.map((s) => (s.id === id ? { ...s, [key]: value } : s)));

  const pending = users.filter((u) => !u.approved);

  return (
    <>
      <h1>Admin</h1>
      {msg && <p className="alert">{msg}</p>}

      <h2>Teachers {pending.length > 0 && <span className="badge">{pending.length} pending</span>}</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th><th>Email</th><th>Approved</th><th>Can access</th><th></th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className={!u.approved ? 'pending' : ''}>
                <td>{u.name}{u.role === 'admin' && <em> (admin)</em>}</td>
                <td>{u.email}</td>
                <td>
                  <input
                    type="checkbox"
                    checked={u.approved}
                    onChange={(e) => patch(u, { approved: e.target.checked })}
                  />
                </td>
                <td>
                  {u.role === 'admin' ? (
                    <span className="muted">All</span>
                  ) : (
                    sections.map((s) => (
                      <label key={s.id} className="check">
                        <input
                          type="checkbox"
                          checked={u.sectionIds.includes(s.id)}
                          onChange={() => toggleSection(u, s.id)}
                        />
                        {s.title.replace(' Subjects', '')}
                      </label>
                    ))
                  )}
                </td>
                <td><button className="btn btn-danger" onClick={() => remove(u)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Sections and links</h2>
      <div className="grid">
        {sections.map((s) => (
          <div key={s.id} className="card form">
            <label>Title
              <input value={s.title} onChange={(e) => editSection(s.id, 'title', e.target.value)} />
            </label>
            <label>Description
              <textarea rows={3} value={s.description} onChange={(e) => editSection(s.id, 'description', e.target.value)} />
            </label>
            <label>Google Sheet link
              <input value={s.url} onChange={(e) => editSection(s.id, 'url', e.target.value)} />
            </label>
            <button className="btn" onClick={() => saveSection(s)}>Save</button>
          </div>
        ))}
      </div>
    </>
  );
}
