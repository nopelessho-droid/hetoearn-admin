import { useNavigate } from 'react-router-dom'

function Users() {
  const navigate = useNavigate()

  const users = [
    { id: 1, name: 'Rahul Kumar', xp: 150, level: 'Helper', earnings: 2500, rating: 4.5, status: 'Active' },
    { id: 2, name: 'Amit Singh', xp: 320, level: 'Pro', earnings: 5200, rating: 4.8, status: 'Active' },
    { id: 3, name: 'Priya Sharma', xp: 50, level: 'Beginner', earnings: 800, rating: 4.2, status: 'Banned' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0f', color: '#fff', fontFamily: 'sans-serif', padding: '20px' }}>
      <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: '#aaa', fontSize: '1rem', cursor: 'pointer', marginBottom: '16px' }}>← Back</button>
      <h2 style={{ marginBottom: '20px' }}>👥 All Users</h2>
      {users.map(user => (
        <div key={user.id} style={{ background: '#1a1a1a', borderRadius: '12px', padding: '16px', marginBottom: '14px', border: '1px solid #2a2a2a' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <h3 style={{ margin: 0 }}>{user.name}</h3>
            <span style={{ background: user.status === 'Active' ? '#059669' : '#dc2626', padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem' }}>{user.status}</span>
          </div>
          <p style={{ color: '#aaa', margin: '4px 0', fontSize: '0.85rem' }}>🏅 {user.level} • ⭐ {user.rating} • XP: {user.xp}</p>
          <p style={{ color: '#059669', fontWeight: '600' }}>Rs.{user.earnings}</p>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button style={{ flex: 1, background: '#dc2626', color: '#fff', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>Ban</button>
            <button style={{ flex: 1, background: '#059669', color: '#fff', border: 'none', padding: '8px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' }}>Allow</button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Users