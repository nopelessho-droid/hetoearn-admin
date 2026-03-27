import { useNavigate } from 'react-router-dom'

function Dashboard() {
  const navigate = useNavigate()

  const stats = [
    { label: 'Total Users', value: '24', color: '#7c3aed' },
    { label: 'Total Jobs', value: '12', color: '#059669' },
    { label: 'Pending Proofs', value: '3', color: '#d97706' },
    { label: 'Total Earnings', value: 'Rs.8500', color: '#2563eb' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0f', color: '#fff', fontFamily: 'sans-serif', padding: '20px' }}>
      <h1 style={{ marginBottom: '4px' }}>HeToEarn</h1>
      <p style={{ color: '#aaa', marginBottom: '24px' }}>Admin Panel</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
        {stats.map((s, i) => (
          <div key={i} style={{ background: '#1a1a1a', borderRadius: '12px', padding: '16px', border: '1px solid #2a2a2a', textAlign: 'center' }}>
            <div style={{ fontSize: '1.8rem', fontWeight: '700', color: s.color }}>{s.value}</div>
            <div style={{ color: '#aaa', fontSize: '0.85rem', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <button onClick={() => navigate('/jobs')} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#fff', padding: '16px', borderRadius: '12px', fontSize: '1rem', cursor: 'pointer', textAlign: 'left', fontWeight: '600' }}>💼 Manage Jobs</button>
        <button onClick={() => navigate('/users')} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#fff', padding: '16px', borderRadius: '12px', fontSize: '1rem', cursor: 'pointer', textAlign: 'left', fontWeight: '600' }}>👥 Manage Users</button>
        <button onClick={() => navigate('/payments')} style={{ background: '#1a1a1a', border: '1px solid #2a2a2a', color: '#fff', padding: '16px', borderRadius: '12px', fontSize: '1rem', cursor: 'pointer', textAlign: 'left', fontWeight: '600' }}>💸 Payments</button>
      </div>
    </div>
  )
}

export default Dashboard