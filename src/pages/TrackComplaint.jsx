import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function TrackComplaint() {
  const { complaints } = useApp()
  const [query, setQuery] = useState('')
  const [result, setResult] = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [loading, setLoading] = useState(false)

  const search = (e) => {
    e.preventDefault()
    setLoading(true); setNotFound(false); setResult(null)
    setTimeout(() => {
      const found = complaints.find(c => c.id.toLowerCase() === query.trim().toLowerCase())
      if (found) setResult(found)
      else setNotFound(true)
      setLoading(false)
    }, 900)
  }

  const timelineSteps = (status) => [
    { label:'Report Submitted', desc:'Complaint received and logged', date:'Filed', done:true },
    { label:'Under Review', desc:'Municipal officer reviewing', date:'', done:status!=='pending' || true },
    { label:'Assigned to Department', desc:'Sent to relevant team', date:'', done:status==='progress'||status==='resolved' },
    { label:'In Progress', desc:'Field team working on it', date:'', done:status==='progress'||status==='resolved' },
    { label:'Resolved', desc:'Issue fixed and verified', date:'', done:status==='resolved' },
  ]

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', paddingTop:'var(--nav-h)' }}>
      <div style={{ background:'var(--bg2)', borderBottom:'1px solid var(--border)', padding:'36px 0 26px' }}>
        <div className="page-wrap">
          <div style={{ display:'flex', gap:8, marginBottom:5, fontSize:'0.8rem', color:'var(--text3)' }}>
            <Link to="/" style={{ color:'var(--text3)', textDecoration:'none' }}>Home</Link> /
            <span style={{ color:'var(--accent)' }}>Track Status</span>
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'1.9rem', marginBottom:5 }}>Track Your Report</h1>
          <p style={{ color:'var(--text2)', fontSize:'0.9rem' }}>Enter your ticket ID to see real-time status</p>
        </div>
      </div>

      <div className="page-wrap" style={{ padding:'36px 24px' }}>
        <div style={{ maxWidth:560, marginBottom:36 }}>
          <form onSubmit={search} style={{ display:'flex', gap:10 }}>
            <div style={{ flex:1, position:'relative' }}>
              <input className="form-input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Enter Ticket ID (e.g. CC-482910)" style={{ paddingLeft:40 }} />
              <span style={{ position:'absolute', left:13, top:'50%', transform:'translateY(-50%)' }}>🔍</span>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading||!query}>
              {loading ? <span className="spinner"/> : 'Search'}
            </button>
          </form>
          <p style={{ fontSize:'0.78rem', color:'var(--text3)', marginTop:10 }}>
            Try:&nbsp;
            {complaints.slice(0,3).map((c,i)=>(
              <span key={c.id}>
                <span style={{ color:'var(--accent)', cursor:'pointer', fontWeight:600 }} onClick={()=>setQuery(c.id)}>{c.id}</span>
                {i<2&&' · '}
              </span>
            ))}
          </p>
        </div>

        {notFound && (
          <div className="alert" style={{ background:'rgba(239,68,68,0.08)', border:'1px solid rgba(239,68,68,0.2)', color:'var(--red)', maxWidth:520 }}>
            ❌ No complaint found with ID <strong>{query}</strong>
          </div>
        )}

        {result && (
          <div style={{ maxWidth:700, animation:'fadeUp 0.35s ease' }}>
            <div className="card" style={{ marginBottom:20 }}>
              <div style={{ marginBottom:16 }}>
                <span style={{ fontFamily:'var(--font-display)', color:'var(--accent)', fontWeight:800, fontSize:'1rem', marginRight:10 }}>{result.id}</span>
                <span style={{ fontSize:'0.8rem', color:'var(--text3)' }}>{result.date}</span>
              </div>
              <h2 style={{ fontFamily:'var(--font-display)', fontSize:'1.25rem', marginBottom:12 }}>{result.title}</h2>
              <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginBottom:16 }}>
                <span className={`badge badge-${result.priority}`}>{result.priority} priority</span>
                <span className={`badge ${result.status==='progress'?'badge-progress':result.status==='resolved'?'badge-resolved':'badge-pending'}`}>
                  {result.status==='progress'?'🔧 In Progress':result.status==='resolved'?'✅ Resolved':'⏳ Pending'}
                </span>
              </div>
              <div className="divider" />
              <div className="grid-2">
                <div>
                  <div style={{ fontSize:'0.74rem', color:'var(--text3)', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:5 }}>Category</div>
                  <div style={{ color:'var(--text)', fontSize:'0.9rem' }}>{result.category}</div>
                </div>
                <div>
                  <div style={{ fontSize:'0.74rem', color:'var(--text3)', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:5 }}>Location</div>
                  <div style={{ color:'var(--text)', fontSize:'0.9rem' }}>📍 {result.location}</div>
                </div>
              </div>
              {result.notes?.length > 0 && (
                <div style={{ marginTop:16 }}>
                  <div style={{ fontSize:'0.74rem', color:'var(--text3)', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.07em', marginBottom:8 }}>Officer Notes</div>
                  {result.notes.map((n,i)=>(
                    <div key={i} style={{ padding:'9px 13px', background:'rgba(59,130,246,0.06)', border:'1px solid rgba(59,130,246,0.15)', borderRadius:8, fontSize:'0.86rem', color:'var(--text2)', marginBottom:6 }}>💬 {n}</div>
                  ))}
                </div>
              )}
            </div>
            <div className="card">
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1rem', marginBottom:24 }}>Status Timeline</h3>
              <div style={{ position:'relative' }}>
                <div style={{ position:'absolute', left:15, top:0, bottom:0, width:2, background:'var(--border)' }} />
                <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
                  {timelineSteps(result.status).map((step,i,arr)=>(
                    <div key={i} style={{ display:'flex', gap:18, paddingBottom:i<arr.length-1?26:0 }}>
                      <div style={{ width:32, height:32, borderRadius:'50%', flexShrink:0, zIndex:1, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.85rem', background:step.done?'var(--green)':'var(--surface2)', border:`2px solid ${step.done?'var(--green)':'var(--border2)'}`, boxShadow:step.done?'0 0 14px var(--green-glow)':'none', transition:'all 0.3s' }}>
                        {step.done ? '✓' : <div style={{ width:7, height:7, borderRadius:'50%', background:'var(--text3)' }} />}
                      </div>
                      <div style={{ paddingTop:4 }}>
                        <div style={{ fontWeight:600, color:step.done?'var(--text)':'var(--text3)', marginBottom:3, fontSize:'0.9rem' }}>{step.label}</div>
                        <div style={{ fontSize:'0.83rem', color:'var(--text2)' }}>{step.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {!result&&!notFound&&!loading&&(
          <div style={{ textAlign:'center', padding:'50px 0', color:'var(--text3)' }}>
            <div style={{ fontSize:'2.5rem', marginBottom:14 }}>🔍</div>
            <div style={{ fontFamily:'var(--font-display)', fontSize:'1.1rem', color:'var(--text2)', marginBottom:6 }}>Enter your Ticket ID above</div>
            <div style={{ fontSize:'0.86rem' }}>Your ticket ID was shown after submitting your complaint</div>
          </div>
        )}
      </div>
    </div>
  )
}
