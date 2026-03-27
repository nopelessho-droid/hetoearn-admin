import { useNavigate } from 'react-router-dom'

function Payments() {
  const navigate = useNavigate()

  const payments = [
    { id: 1, job: 'Video Editing', buyer: 'Rahul', seller: 'Amit', amount: 500, status: 'Pending', txn: 'TXN001' },
    { id: 2, job: 'Logo Design', buyer: 'Priya', seller: 'Rohan', amount: 300, status: 'Completed', txn: 'TXN002' },
    { id: 3, job: 'Content Writing', buyer: 'Amit', seller: 'Priya', amount: 200, status: 'Pending', txn: 'TXN003' },
  ]

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0f', color: '#fff', fontFamily: 'sans-serif', padding: '20px' }}>
      <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: '#aaa', fontSize: '1rem', cursor: 'pointer', marginBottom: '16px' }}>← Back</button>
      <h2 style={{ marginBottom: '20px' }}>💸 Payments</h2>
      {payments.map(p => (
        <div key={p.id} style={{ background: '#1a1a1a', borderRadius: '12px', padding: '16px', marginBottom: '14px', border: '1px solid #2a2a2a' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <h3 style={{ margin: 0 }}>{p.job}</h3>
            <span style={{ background: p.status === 'Completed' ? '#059669' : '#d97706', padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem' }}>{p.status}</span>
          </div>
          <p style={{ color: '#aaa', fontSize: '0.85rem', margin: '4px 0' }}>Buyer: {p.buyer} → Seller: {p.seller}</p>
          <p style={{ color: '#fff', fontWeight: '600', margin: '4px 0' }}>Rs.{p.amount}</p>
          <p style={{ color: '#aaa', fontSize: '0.75rem' }}>TXN: {p.txn}</p>
          {p.status === 'Pending' && (
            <button style={{ background: '#059669', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', marginTop: '8px', fontWeight: '600' }}>Release Payment</button>
          )}
        </div>
      ))}
    </div>
  )
}

export default Payments