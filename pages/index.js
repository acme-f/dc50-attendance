export default function Home() {
  return (
    <div style={{ maxWidth: 480, margin: '60px auto', padding: 24, fontFamily: 'sans-serif', textAlign: 'center' }}>
      <h1>DC_50 Attendance</h1>
      <p style={{ color: '#555' }}>Scan the weekly QR code shown in class to mark your attendance.</p>
      <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <a href="/student" style={{ padding: '12px 16px', background: '#1a73e8', color: '#fff', borderRadius: 8, textDecoration: 'none' }}>
          Check my attendance
        </a>
        <a href="/admin" style={{ padding: '12px 16px', background: '#eee', color: '#333', borderRadius: 8, textDecoration: 'none' }}>
          Admin dashboard
        </a>
      </div>
    </div>
  );
}
