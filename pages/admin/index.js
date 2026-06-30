import { useState } from 'react';
import QRCode from 'qrcode';

export default function AdminDashboard() {
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [weekLabel, setWeekLabel] = useState('');
  const [qrDataUrl, setQrDataUrl] = useState(null);
  const [attendUrl, setAttendUrl] = useState(null);
  const [sessions, setSessions] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [error, setError] = useState(null);

  function tryLogin(e) {
    e.preventDefault();
    setAuthed(true); // we just store it locally and send it with every request
    loadReport(password);
  }

  async function createSession(e) {
    e.preventDefault();
    setError(null);
    if (!weekLabel.trim()) return;
    const res = await fetch('/api/admin/create-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ week_label: weekLabel }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Failed to create session');
      return;
    }
    setAttendUrl(data.attendUrl);
    const dataUrl = await QRCode.toDataURL(data.attendUrl, { width: 300 });
    setQrDataUrl(dataUrl);
    loadReport(password);
  }

  async function loadReport(pw) {
    const res = await fetch('/api/admin/report', {
      headers: { 'x-admin-password': pw },
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || 'Failed to load report');
      setAuthed(false);
      return;
    }
    setSessions(data.sessions || []);
    setAttendance(data.attendance || []);
  }

  async function closeSession(id) {
    await fetch('/api/admin/close-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body: JSON.stringify({ session_id: id }),
    });
    loadReport(password);
  }

  if (!authed) {
    return (
      <div style={{ maxWidth: 360, margin: '80px auto', fontFamily: 'sans-serif' }}>
        <h2>Admin Login</h2>
        <form onSubmit={tryLogin}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            style={{ width: '100%', padding: 12, fontSize: 16, border: '1px solid #ccc', borderRadius: 8, boxSizing: 'border-box' }}
          />
          <button type="submit" style={{ marginTop: 12, width: '100%', padding: 12, background: '#1a73e8', color: '#fff', border: 'none', borderRadius: 8 }}>
            Login
          </button>
        </form>
      </div>
    );
  }

  // Build a count per session
  const countBySession = {};
  attendance.forEach((a) => {
    countBySession[a.session_id] = (countBySession[a.session_id] || 0) + 1;
  });

  return (
    <div style={{ maxWidth: 720, margin: '40px auto', padding: 24, fontFamily: 'sans-serif' }}>
      <h2>DC_50 Admin Dashboard</h2>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}

      <section style={{ marginBottom: 32 }}>
        <h3>Create this week's session</h3>
        <form onSubmit={createSession} style={{ display: 'flex', gap: 8 }}>
          <input
            value={weekLabel}
            onChange={(e) => setWeekLabel(e.target.value)}
            placeholder="e.g. Week 5 - 30 Jun 2026"
            style={{ flex: 1, padding: 10, fontSize: 16, border: '1px solid #ccc', borderRadius: 8 }}
          />
          <button type="submit" style={{ padding: '10px 16px', background: '#1a73e8', color: '#fff', border: 'none', borderRadius: 8 }}>
            Generate QR
          </button>
        </form>
        {qrDataUrl && (
          <div style={{ marginTop: 16, textAlign: 'center' }}>
            <img src={qrDataUrl} alt="Session QR" style={{ width: 250, height: 250 }} />
            <p style={{ wordBreak: 'break-all', fontSize: 12, color: '#666' }}>{attendUrl}</p>
          </div>
        )}
      </section>

      <section>
        <h3>Sessions</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: 8 }}>Week</th>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: 8 }}>Present</th>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: 8 }}>Status</th>
              <th style={{ borderBottom: '1px solid #ccc', padding: 8 }}></th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s) => (
              <tr key={s.id}>
                <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{s.week_label}</td>
                <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{countBySession[s.id] || 0}</td>
                <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{s.is_open ? 'Open' : 'Closed'}</td>
                <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>
                  {s.is_open && (
                    <button onClick={() => closeSession(s.id)} style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid #ccc' }}>
                      Close
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={{ marginTop: 32 }}>
        <h3>All attendance records</h3>
        <p style={{ color: '#666', fontSize: 14 }}>Total entries: {attendance.length}. Export by copying this table into Excel.</p>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: 8 }}>SAP Code</th>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: 8 }}>Session</th>
              <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: 8 }}>Time</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((a) => (
              <tr key={a.id}>
                <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{a.sap_code}</td>
                <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>
                  {sessions.find((s) => s.id === a.session_id)?.week_label || a.session_id}
                </td>
                <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{new Date(a.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
