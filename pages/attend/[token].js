import { useRouter } from 'next/router';
import { useState } from 'react';

export default function AttendPage() {
  const router = useRouter();
  const { token } = router.query;
  const [sap, setSap] = useState('');
  const [status, setStatus] = useState(null); // {ok, message}
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!sap.trim()) return;
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch('/api/attend/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, sap_code: sap }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus({ ok: false, message: data.error || 'Something went wrong.' });
      } else {
        setStatus({ ok: true, message: data.message });
      }
    } catch (err) {
      setStatus({ ok: false, message: 'Network error. Please try again.' });
    }
    setLoading(false);
  }

  return (
    <div style={{ maxWidth: 420, margin: '60px auto', padding: 24, fontFamily: 'sans-serif' }}>
      <h2>Mark Attendance — DC_50</h2>
      <form onSubmit={submit}>
        <label style={{ display: 'block', marginBottom: 8, fontWeight: 600 }}>Enter your SAP code</label>
        <input
          value={sap}
          onChange={(e) => setSap(e.target.value)}
          placeholder="e.g. 5000123456"
          style={{ width: '100%', padding: 12, fontSize: 16, border: '1px solid #ccc', borderRadius: 8, boxSizing: 'border-box' }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ marginTop: 16, width: '100%', padding: 12, fontSize: 16, background: '#1a73e8', color: '#fff', border: 'none', borderRadius: 8 }}
        >
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>
      {status && (
        <p style={{ marginTop: 16, color: status.ok ? 'green' : 'crimson', fontWeight: 600 }}>
          {status.message}
        </p>
      )}
    </div>
  );
}
