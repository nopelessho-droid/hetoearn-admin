import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Jobs() {
  const navigate = useNavigate()
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('http://localhost:5000/api/jobs')
      .then(res => { setJobs(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  const deleteJob = async (id) => {
    if (!window.confirm('Delete karna chahte ho?')) return
    await axios.delete(`http://localhost:5000/api/jobs/${id}`)
    setJobs(jobs.filter(j => j.id !== id))
  }

  if (loading) return <div style={{ minHeight: '100vh', background: '#0f0f0f', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><p>Loading...</p></div>

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f0f', color: '#fff', fontFamily: 'sans-serif', padding: '20px' }}>
      <button onClick={() => navigate('/')} style={{ background: 'none', border: 'none', color: '#aaa', fontSize: '1rem', cursor: 'pointer', marginBottom: '16px' }}>← Back</button>
      <h2 style={{ marginBottom: '20px' }}>💼 All Jobs</h2>
      {jobs.length === 0 && <p style={{ color: '#aaa' }}>Koi job nahi hai!</p>}
      {jobs.map(job => (
        <div key={job.id} style={{ background: '#1a1a1a', borderRadius: '12px', padding: '16px', marginBottom: '14px', border: '1px solid #2a2a2a' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0 }}>{job.title}</h3>
            <span style={{ background: job.status === 'Open' ? '#059669' : '#d97706', padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem' }}>{job.status}</span>
          </div>
          <p style={{ color: '#aaa', margin: '6px 0' }}>{job.description}</p>
          <p style={{ color: '#fff', fontWeight: '600' }}>Rs.{job.price}</p>
          <p style={{ color: '#aaa', fontSize: '0.85rem' }}>Contact: {job.contact}</p>
          <button onClick={() => deleteJob(job.id)} style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', marginTop: '8px', fontWeight: '600' }}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default Jobs