import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const cats = ['Road & Pavement','Street Lighting','Sanitation & Waste','Utilities & Water','Public Parks','Noise & Safety','Other']
const priorities = [
  { v:'low', l:'Low — General improvement', c:'var(--green)' },
  { v:'medium', l:'Medium — Needs attention', c:'var(--amber)' },
  { v:'high', l:'High — Safety hazard / Urgent', c:'var(--red)' },
]

export default function SubmitComplaint() {
  const { addComplaint, showToast } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ title:'', category:'', location:'', priority:'medium', description:'', contact:'' })
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const handle = e => setForm({...form,[e.target.name]:e.target.value})

  const submit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      const id = 'CC-' + Math.floor(100000+Math.random()*900000)
      addComplaint({ ...form, id, name:'Ahmad Khan', email:'ahmad@example.com', date: new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}), status:'pending', notes:[] })
      showToast(`Report ${id} submitted successfully!`)
      navigate('/dashboard')
    }, 1500)
  }

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', paddingTop:'var(--nav-h)' }}>
      <div style={{ background:'var(--bg2)', borderBottom:'1px solid var(--border)', padding:'36px 0 26px' }}>
        <div className="page-wrap">
          <div style={{ display:'flex', gap:8, alignItems:'center', marginBottom:5, fontSize:'0.8rem', color:'var(--text3)' }}>
            <Link to="/" style={{ color:'var(--text3)', textDecoration:'none' }}>Home</Link> /
            <span style={{ color:'var(--accent)' }}>File Report</span>
          </div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'1.9rem', marginBottom:5 }}>File a Civic Report</h1>
          <p style={{ color:'var(--text2)', fontSize:'0.9rem' }}>Report a public issue and help improve your community</p>
        </div>
      </div>

      <div className="page-wrap" style={{ padding:'36px 24px' }}>
        <div style={{ maxWidth:700 }}>
          <div className="alert alert-info" style={{ marginBottom:24 }}>
            ℹ️ Filing as Guest. <Link to="/login" style={{ color:'var(--accent)', fontWeight:600 }}>Login</Link> to track from your dashboard.
          </div>
          <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:20 }}>

            {/* Step 1 */}
            <div className="card">
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1rem', marginBottom:18, display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ background:'var(--accent)', color:'#fff', width:22, height:22, borderRadius:'50%', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize:'0.72rem', fontWeight:800 }}>1</span>
                Basic Information
              </h3>
              <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                <div className="form-group">
                  <label className="form-label">Complaint Title *</label>
                  <input className="form-input" name="title" placeholder="e.g. Large pothole on Main Bazaar Road" value={form.title} onChange={handle} required />
                </div>
                <div className="grid-2">
                  <div className="form-group">
                    <label className="form-label">Category *</label>
                    <select className="form-select" name="category" value={form.category} onChange={handle} required>
                      <option value="">Select...</option>
                      {cats.map(c=><option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Priority *</label>
                    <select className="form-select" name="priority" value={form.priority} onChange={handle}>
                      {priorities.map(p=><option key={p.v} value={p.v}>{p.l.split('—')[0].trim()}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ padding:'11px 15px', borderRadius:10, border:'1px solid var(--border)', background: form.priority==='high'?'rgba(239,68,68,0.06)':form.priority==='medium'?'rgba(245,158,11,0.06)':'rgba(16,185,129,0.06)', fontSize:'0.85rem', color:'var(--text2)' }}>
                  {priorities.find(p=>p.v===form.priority)?.l}
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="card">
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1rem', marginBottom:18, display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ background:'var(--accent)', color:'#fff', width:22, height:22, borderRadius:'50%', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize:'0.72rem', fontWeight:800 }}>2</span>
                Location & Description
              </h3>
              <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                <div className="form-group">
                  <label className="form-label">Exact Address *</label>
                  <div style={{ position:'relative' }}>
                    <input className="form-input" name="location" placeholder="Street, area, landmark near Mardan" value={form.location} onChange={handle} required style={{ paddingLeft:38 }} />
                    <span style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)' }}>📍</span>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Detailed Description *</label>
                  <textarea className="form-textarea" name="description" placeholder="Describe the issue in detail — when it started, how it affects residents, any safety risks..." value={form.description} onChange={handle} required />
                  <span style={{ fontSize:'0.76rem', color:form.description.length>50?'var(--green)':'var(--text3)' }}>{form.description.length} chars {form.description.length<50&&'(min 50 recommended)'}</span>
                </div>
              </div>
            </div>

            {/* Step 3 — Photo */}
            <div className="card">
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1rem', marginBottom:18, display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ background:'var(--accent)', color:'#fff', width:22, height:22, borderRadius:'50%', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize:'0.72rem', fontWeight:800 }}>3</span>
                Photo Evidence <span style={{ fontWeight:400, color:'var(--text3)', fontSize:'0.82rem' }}>(Optional)</span>
              </h3>
              <label style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:10, border:'2px dashed var(--border2)', borderRadius:12, padding:'30px 20px', cursor:'pointer', transition:'all 0.2s' }}
                onMouseEnter={e=>{e.currentTarget.style.borderColor='var(--accent)';e.currentTarget.style.background='rgba(59,130,246,0.03)'}}
                onMouseLeave={e=>{e.currentTarget.style.borderColor='var(--border2)';e.currentTarget.style.background='transparent'}}
              >
                <input type="file" accept="image/*" multiple onChange={e=>setFiles(Array.from(e.target.files).slice(0,3))} style={{ display:'none' }} />
                <span style={{ fontSize:'2rem' }}>📷</span>
                <div style={{ textAlign:'center' }}>
                  <div style={{ fontWeight:600, marginBottom:3 }}>Upload Photos</div>
                  <div style={{ fontSize:'0.8rem', color:'var(--text3)' }}>Up to 3 images · JPG, PNG</div>
                </div>
              </label>
              {files.length>0 && (
                <div style={{ display:'flex', gap:8, marginTop:12, flexWrap:'wrap' }}>
                  {files.map((f,i)=>(
                    <div key={i} style={{ background:'var(--bg2)', border:'1px solid var(--border)', borderRadius:8, padding:'6px 12px', fontSize:'0.8rem', color:'var(--text2)', display:'flex', alignItems:'center', gap:6 }}>
                      🖼️ {f.name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Step 4 */}
            <div className="card">
              <h3 style={{ fontFamily:'var(--font-display)', fontSize:'1rem', marginBottom:18, display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ background:'var(--accent)', color:'#fff', width:22, height:22, borderRadius:'50%', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize:'0.72rem', fontWeight:800 }}>4</span>
                Contact <span style={{ fontWeight:400, color:'var(--text3)', fontSize:'0.82rem' }}>(Optional)</span>
              </h3>
              <div className="form-group">
                <label className="form-label">Phone or Email for follow-up</label>
                <input className="form-input" name="contact" placeholder="For status updates" value={form.contact} onChange={handle} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading} style={{ padding:'13px 28px', fontSize:'0.95rem', opacity:loading?.7:1 }}>
              {loading ? <><span className="spinner"/>Submitting...</> : '📋 Submit Report →'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
