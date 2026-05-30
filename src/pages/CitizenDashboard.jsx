import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function CitizenDashboard() {
  const { complaints } = useApp()
  const myComplaints = complaints.slice(0,4)
  const pending = myComplaints.filter(c=>c.status==='pending').length
  const progress = myComplaints.filter(c=>c.status==='progress').length
  const resolved = myComplaints.filter(c=>c.status==='resolved').length

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', paddingTop:'var(--nav-h)' }}>
      <div style={{ background:'var(--bg2)', borderBottom:'1px solid var(--border)', padding:'36px 0 28px' }}>
        <div className="page-wrap">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:14 }}>
            <div>
              <p style={{ color:'var(--text3)', fontSize:'0.82rem', marginBottom:4 }}>Welcome back,</p>
              <h1 style={{ fontFamily:'var(--font-display)', fontSize:'1.9rem' }}>Ahmad Khan</h1>
              <p style={{ color:'var(--text2)', fontSize:'0.88rem', marginTop:4 }}>Citizen Account · Mardan</p>
            </div>
            <Link to="/submit-complaint" className="btn btn-primary">+ File New Report</Link>
          </div>
        </div>
      </div>

      <div className="page-wrap" style={{ padding:'32px 24px' }}>
        {/* Summary */}
        <div className="grid-4" style={{ marginBottom:28 }}>
          {[
            { label:'Total Filed', value:myComplaints.length, icon:'📋', color:'var(--accent)' },
            { label:'Pending', value:pending, icon:'⏳', color:'var(--amber)' },
            { label:'In Progress', value:progress, icon:'🔧', color:'var(--purple)' },
            { label:'Resolved', value:resolved, icon:'✅', color:'var(--green)' },
          ].map((s,i)=>(
            <div key={i} className="card" style={{ textAlign:'center', padding:'20px 14px' }}>
              <div style={{ fontSize:'1.6rem', marginBottom:8 }}>{s.icon}</div>
              <div style={{ fontFamily:'var(--font-display)', fontSize:'2rem', fontWeight:800, color:s.color }}>{s.value}</div>
              <div style={{ fontSize:'0.8rem', color:'var(--text3)', marginTop:3 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* My Complaints */}
        <div className="card" style={{ marginBottom:24 }}>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:20 }}>
            <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.1rem' }}>My Complaints</h3>
            <Link to="/complaint-status" className="btn btn-ghost btn-sm">Track All</Link>
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            {myComplaints.map(c=>(
              <div key={c.id} style={{ padding:'16px', background:'var(--bg2)', borderRadius:12, border:'1px solid var(--border)', display:'flex', gap:14, alignItems:'center', flexWrap:'wrap' }}>
                <div style={{ flex:1, minWidth:160 }}>
                  <div style={{ fontFamily:'var(--font-display)', color:'var(--accent)', fontSize:'0.8rem', fontWeight:700, marginBottom:3 }}>{c.id}</div>
                  <div style={{ fontWeight:600, color:'var(--text)', fontSize:'0.9rem', marginBottom:3 }}>{c.title}</div>
                  <div style={{ fontSize:'0.78rem', color:'var(--text3)' }}>📍 {c.location} · {c.date}</div>
                </div>
                <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                  <span className={`badge badge-${c.priority}`}>{c.priority}</span>
                  <span className={`badge ${c.status==='progress'?'badge-progress':c.status==='resolved'?'badge-resolved':'badge-pending'}`}>
                    {c.status==='progress'?'In Progress':c.status==='resolved'?'Resolved':'Pending'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="grid-3">
          {[
            { icon:'📋', title:'File New Complaint', desc:'Report a new civic issue', link:'/submit-complaint', color:'var(--accent)' },
            { icon:'🔍', title:'Track by Ticket ID', desc:'Check any complaint status', link:'/complaint-status', color:'var(--green)' },
            { icon:'⚙', title:'Admin Panel', desc:'Municipal management console', link:'/admin-dashboard', color:'var(--purple)' },
          ].map((a,i)=>(
            <Link key={i} to={a.link} style={{ textDecoration:'none' }}>
              <div className="card" style={{ cursor:'pointer', transition:'all 0.2s' }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor=a.color;e.currentTarget.style.transform='translateY(-2px)'}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='';e.currentTarget.style.transform=''}}
              >
                <div style={{ fontSize:'1.5rem', marginBottom:10 }}>{a.icon}</div>
                <div style={{ fontFamily:'var(--font-display)', fontWeight:700, marginBottom:5 }}>{a.title}</div>
                <div style={{ fontSize:'0.84rem', color:'var(--text2)' }}>{a.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
