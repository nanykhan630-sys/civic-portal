import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'

const stats = [
  { value:'12,400+', label:'Reports Filed', icon:'📋' },
  { value:'89%', label:'Resolution Rate', icon:'✅' },
  { value:'3.2 Days', label:'Avg. Response', icon:'⚡' },
  { value:'48K+', label:'Citizens Served', icon:'👥' },
]

const features = [
  { icon:'📋', title:'File a Report', desc:'Submit complaints with photo evidence, GPS location, and priority level for roads, lighting, waste, utilities, and more.', link:'/submit-complaint', color:'#3b82f6' },
  { icon:'🔍', title:'Track Status', desc:'Real-time timeline tracking. See every update from submission to resolution with department notes.', link:'/complaint-status', color:'#10b981' },
  { icon:'📊', title:'My Dashboard', desc:'View all your submitted complaints, their statuses, and history in your personal citizen dashboard.', link:'/dashboard', color:'#8b5cf6' },
  { icon:'🏛️', title:'Admin Portal', desc:'Municipal officers manage, assign, and resolve complaints with analytics and department oversight.', link:'/admin-dashboard', color:'#f59e0b' },
]

const howItWorks = [
  { step:'01', title:'Submit Your Report', desc:'Fill in the complaint form with location, category, priority, and photos.' },
  { step:'02', title:'Gets Reviewed', desc:'Municipal officers review and assign the complaint to the right department.' },
  { step:'03', title:'Action Taken', desc:'Field teams are dispatched. Work is tracked and documented in the system.' },
  { step:'04', title:'Issue Resolved', desc:'You receive confirmation once the issue is fully resolved and verified.' },
]

const news = [
  { date:'May 24, 2026', tag:'Infrastructure', title:'Central Park Redevelopment Approved', desc:'Budget approved for expanded walking paths and new lighting across park grounds.' },
  { date:'May 20, 2026', tag:'Utilities', title:'Water Mains Maintenance Scheduled', desc:'Regular flushing Thursday night. North Sector may experience minor pressure drops.' },
  { date:'May 15, 2026', tag:'Roads', title:'14 Road Repairs Completed This Week', desc:'Municipal works team completed pothole repairs across 6 districts ahead of monsoon season.' },
]

export default function Home() {
  const { complaints } = useApp()
  const [vis, setVis] = useState(false)
  useEffect(() => { setTimeout(() => setVis(true), 80) }, [])

  return (
    <div>
      {/* HERO */}
      <section style={{
        minHeight:'100vh', display:'flex', alignItems:'center', paddingTop:'var(--nav-h)',
        background:`radial-gradient(ellipse 80% 55% at 50% -5%, rgba(59,130,246,0.16) 0%, transparent 65%), var(--bg)`,
        position:'relative', overflow:'hidden',
      }}>
        <div style={{ position:'absolute', inset:0, opacity:0.03, backgroundImage:`linear-gradient(var(--text) 1px,transparent 1px),linear-gradient(90deg,var(--text) 1px,transparent 1px)`, backgroundSize:'56px 56px' }} />
        <div style={{ position:'absolute', width:600, height:600, borderRadius:'50%', background:'rgba(59,130,246,0.06)', filter:'blur(90px)', top:'5%', right:'-10%', pointerEvents:'none' }} />

        <div className="page-wrap" style={{ position:'relative', zIndex:1, width:'100%', padding:'80px 24px 60px' }}>
          <div style={{ maxWidth:700, opacity:vis?1:0, transform:vis?'none':'translateY(28px)', transition:'all 0.7s ease' }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, padding:'5px 14px', background:'rgba(59,130,246,0.1)', border:'1px solid rgba(59,130,246,0.22)', borderRadius:99, marginBottom:26, fontSize:'0.78rem', fontWeight:700, color:'var(--accent2)', letterSpacing:'0.04em' }}>
              <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--green)', display:'block', animation:'pulse 2s infinite' }}/>
              LIVE · Mardan District Civic Platform
            </div>
            <h1 style={{ fontSize:'clamp(2.4rem,5vw,4.2rem)', marginBottom:20, lineHeight:1.1 }}>
              Your Voice.<br />
              <span style={{ background:'linear-gradient(135deg,#3b82f6,#8b5cf6)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>Municipal Action.</span>
            </h1>
            <p style={{ fontSize:'1.08rem', color:'var(--text2)', maxWidth:520, lineHeight:1.75, marginBottom:36 }}>
              CivicConnect bridges citizens and municipal authorities. File complaints, track resolutions, and hold your city accountable — all in one platform.
            </p>
            <div style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
              <Link to="/submit-complaint" className="btn btn-primary" style={{ fontSize:'0.95rem', padding:'12px 26px' }}>📋 File a Report</Link>
              <Link to="/complaint-status" className="btn btn-ghost" style={{ fontSize:'0.95rem', padding:'12px 26px' }}>🔍 Track Status</Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid-4" style={{ marginTop:60, opacity:vis?1:0, transition:'opacity 0.7s ease 0.3s' }}>
            {stats.map((s,i) => (
              <div key={i} className="card" style={{ textAlign:'center', padding:'20px 14px' }}>
                <div style={{ fontSize:'1.5rem', marginBottom:8 }}>{s.icon}</div>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'1.8rem', fontWeight:800, color:'var(--accent)' }}>{s.value}</div>
                <div style={{ fontSize:'0.8rem', color:'var(--text3)', fontWeight:500, marginTop:3 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section" style={{ background:'var(--bg2)' }}>
        <div className="page-wrap">
          <div style={{ textAlign:'center', marginBottom:48 }}>
            <h2 style={{ fontSize:'clamp(1.7rem,3vw,2.5rem)', marginBottom:10 }}>Everything You Need</h2>
            <p style={{ color:'var(--text2)', maxWidth:460, margin:'0 auto' }}>A complete civic management platform for citizens and municipal staff</p>
          </div>
          <div className="grid-2">
            {features.map((f,i) => (
              <Link key={i} to={f.link} style={{ textDecoration:'none' }}>
                <div className="card" style={{ display:'flex', gap:18, cursor:'pointer', transition:'all 0.25s', height:'100%' }}
                  onMouseEnter={e => { e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.borderColor=f.color; e.currentTarget.style.boxShadow=`0 12px 40px rgba(0,0,0,0.25),0 0 0 1px ${f.color}33`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform=''; e.currentTarget.style.borderColor=''; e.currentTarget.style.boxShadow=''; }}
                >
                  <div style={{ width:50, height:50, borderRadius:14, background:`${f.color}18`, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.5rem', flexShrink:0 }}>{f.icon}</div>
                  <div>
                    <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1.1rem', marginBottom:7, color:'var(--text)' }}>{f.title}</h3>
                    <p style={{ color:'var(--text2)', fontSize:'0.88rem', lineHeight:1.65 }}>{f.desc}</p>
                    <div style={{ marginTop:12, color:f.color, fontSize:'0.82rem', fontWeight:700 }}>Open →</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="page-wrap">
          <div style={{ textAlign:'center', marginBottom:52 }}>
            <h2 style={{ fontSize:'clamp(1.7rem,3vw,2.5rem)', marginBottom:10 }}>How It Works</h2>
            <p style={{ color:'var(--text2)' }}>Four simple steps from complaint to resolution</p>
          </div>
          <div className="grid-4">
            {howItWorks.map((h,i) => (
              <div key={i} style={{ textAlign:'center', padding:'10px 0' }}>
                <div style={{ fontFamily:'var(--font-display)', fontSize:'2.4rem', fontWeight:800, color:'rgba(59,130,246,0.2)', marginBottom:12, lineHeight:1 }}>{h.step}</div>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1rem', marginBottom:8 }}>{h.title}</h3>
                <p style={{ color:'var(--text2)', fontSize:'0.85rem', lineHeight:1.6 }}>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE ACTIVITY */}
      <section className="section" style={{ background:'var(--bg2)' }}>
        <div className="page-wrap">
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:32, flexWrap:'wrap', gap:14 }}>
            <div>
              <h2 style={{ fontSize:'clamp(1.5rem,2.5vw,2rem)', marginBottom:4 }}>Live Complaint Activity</h2>
              <p style={{ color:'var(--text2)', fontSize:'0.9rem' }}>{complaints.length} total reports in the system</p>
            </div>
            <Link to="/submit-complaint" className="btn btn-primary" style={{ fontSize:'0.88rem' }}>+ New Report</Link>
          </div>
          <div className="card" style={{ padding:0, overflow:'hidden' }}>
            <div className="table-wrap">
              <table>
                <thead><tr><th>ID</th><th>Title</th><th>Category</th><th>Priority</th><th>Status</th></tr></thead>
                <tbody>
                  {complaints.slice(0,5).map(c => (
                    <tr key={c.id}>
                      <td style={{ fontFamily:'var(--font-display)', color:'var(--accent)', fontWeight:700, fontSize:'0.82rem' }}>{c.id}</td>
                      <td style={{ maxWidth:220, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', color:'var(--text)' }}>{c.title}</td>
                      <td>{c.category}</td>
                      <td><span className={`badge badge-${c.priority}`}>{c.priority}</span></td>
                      <td><span className={`badge ${c.status==='progress'?'badge-progress':c.status==='resolved'?'badge-resolved':'badge-pending'}`}>{c.status==='progress'?'In Progress':c.status==='resolved'?'Resolved':'Pending'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="section">
        <div className="page-wrap">
          <div style={{ textAlign:'center', marginBottom:44 }}>
            <h2 style={{ fontSize:'clamp(1.5rem,2.5vw,2rem)', marginBottom:8 }}>Municipal News</h2>
            <p style={{ color:'var(--text2)' }}>Latest updates from your city administration</p>
          </div>
          <div className="grid-3">
            {news.map((n,i) => (
              <div key={i} className="card" style={{ display:'flex', flexDirection:'column', gap:10 }}>
                <div style={{ display:'flex', gap:8, alignItems:'center' }}>
                  <span style={{ fontSize:'0.7rem', fontWeight:800, color:'var(--accent)', background:'rgba(59,130,246,0.1)', padding:'3px 10px', borderRadius:99, border:'1px solid rgba(59,130,246,0.2)' }}>{n.tag}</span>
                  <span style={{ fontSize:'0.76rem', color:'var(--text3)' }}>{n.date}</span>
                </div>
                <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1rem', lineHeight:1.35 }}>{n.title}</h3>
                <p style={{ color:'var(--text2)', fontSize:'0.86rem', lineHeight:1.6, flex:1 }}>{n.desc}</p>
                <span style={{ color:'var(--accent)', fontSize:'0.82rem', fontWeight:700, cursor:'pointer' }}>Read More →</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding:'70px 0', borderTop:'1px solid var(--border)', background:`linear-gradient(135deg,rgba(59,130,246,0.06),rgba(139,92,246,0.06))` }}>
        <div className="page-wrap" style={{ textAlign:'center' }}>
          <h2 style={{ fontSize:'clamp(1.6rem,3vw,2.6rem)', marginBottom:14 }}>Ready to Make a Difference?</h2>
          <p style={{ color:'var(--text2)', maxWidth:440, margin:'0 auto 34px', lineHeight:1.7 }}>Join thousands of citizens actively improving their communities.</p>
          <div style={{ display:'flex', gap:12, justifyContent:'center', flexWrap:'wrap' }}>
            <Link to="/register" className="btn btn-primary" style={{ padding:'12px 28px' }}>Create Account</Link>
            <Link to="/submit-complaint" className="btn btn-ghost" style={{ padding:'12px 28px' }}>File Anonymous Report</Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background:'var(--bg)', borderTop:'1px solid var(--border)', padding:'36px 0' }}>
        <div className="page-wrap" style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16 }}>
          <div>
            <div style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1rem', marginBottom:3 }}>Civic<span style={{ color:'var(--accent)' }}>Connect</span></div>
            <div style={{ color:'var(--text3)', fontSize:'0.8rem' }}>© 2026 Smart Citizen Portal · Mardan District</div>
          </div>
          <div style={{ display:'flex', gap:20 }}>
            {['Privacy','Terms','Contact','Help'].map(l => (
              <span key={l} style={{ color:'var(--text3)', fontSize:'0.84rem', cursor:'pointer' }}
                onMouseEnter={e=>e.target.style.color='var(--accent)'} onMouseLeave={e=>e.target.style.color='var(--text3)'}
              >{l}</span>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
