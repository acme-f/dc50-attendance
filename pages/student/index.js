import { useState } from 'react';

export default function StudentLookup() {
  const [sap, setSap] = useState('');
  const [records, setRecords] = useState(null);
  const [loading, setLoading] = useState(false);

  async function search(e) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('/api/student/lookup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sap_code: sap }),
    });
    const data = await res.json();
    setRecords(data.records || []);
    setLoading(false);
  }

  return (
    <div style={{ maxWidth: 480, margin: '60px auto', padding: 24, fontFamily: 'sans-serif' }}>
      <h2>My Attendance — DC_50</h2>
      <form onSubmit={search} style={{ display: 'flex', gap: 8 }}>
        <input
          value={sap}
          onChange={(e) => setSap(e.target.value)}
          placeholder="Enter your SAP code"
          style={{ flex: 1, padding: 12, fontSize: 16, border: '1px solid #ccc', borderRadius: 8 }}
        />
        <button type="submit" style={{ padding: '12px 16px', background: '#1a73e8', color: '#fff', border: 'none', borderRadius: 8 }}>
          {loading ? '...' : 'Search'}
        </button>
      </form>

      {records && (
        <div style={{ marginTop: 24 }}>
          {records.length === 0 ? (
            <p>No attendance found for this SAP code.</p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: 8 }}>Week</th>
                  <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: 8 }}>Date/Time</th>
                </tr>
              </thead>
              <tbody>
                {records.map((r, i) => (
                  <tr key={i}>
                    <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{r.sessions?.week_label}</td>
                    <td style={{ padding: 8, borderBottom: '1px solid #eee' }}>{new Date(r.timestamp).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
