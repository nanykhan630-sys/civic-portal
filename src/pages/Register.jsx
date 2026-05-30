import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Register() {
  const { showToast } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name:'', email:'', phone:'', password:'', confirm:'' })
  const [loading, setLoading] = useState(false)

  const pw = form.password
  const strength = !pw?0:[pw.length>=8,/[A-Z]/.test(pw),/[0-9]/.test(pw),/[^A-Za-z0-9]/.test(pw)].filter(Boolean).length
  const strengthColors = ['','#ef4444','#f59e0b','#3b82f6','#10b981']
  const strengthLabels = ['','Weak','Fair','Good','Strong']

  const submit = (e) => {
    e.preventDefault()
    if (form.password !== form.confirm) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      showToast('Account created! Welcome to CivicConnect.')
      navigate('/dashboard')
    }, 1400)
  }

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:`radial-gradient(ellipse 60% 50% at 50% 0%,rgba(139,92,246,0.1) 0%,transparent 70%),var(--bg)`, padding:'80px 24px 40px' }}>
      <div style={{ width:'100%', maxWidth:460, animation:'fadeUp 0.45s ease' }}>
        <div style={{ textAlign:'center', marginBottom:32 }}>
          <div style={{ width:50, height:50, borderRadius:14, margin:'0 auto 14px', background:'linear-gradient(135deg,#8b5cf6,#3b82f6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.2rem', fontWeight:800, color:'#fff', fontFamily:'var(--font-display)', boxShadow:'0 0 28px rgba(139,92,246,0.4)' }}>CC</div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'1.75rem', marginBottom:5 }}>Join CivicConnect</h1>
          <p style={{ color:'var(--text2)', fontSize:'0.88rem' }}>Create your citizen account</p>
        </div>
        <div className="card" style={{ padding:30 }}>
          <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:16 }}>
            <div className="grid-2">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-input" placeholder="Ahmad Khan" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" type="tel" placeholder="+92 300 0000000" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Email</label>
              <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="Create a strong password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required />
              {pw && <>
                <div style={{ display:'flex', gap:3, marginTop:6 }}>
                  {[1,2,3,4].map(i=><div key={i} style={{ flex:1, height:3, borderRadius:99, background:strength>=i?strengthColors[strength]:'var(--border)', transition:'all 0.3s' }}/>)}
                </div>
                <span style={{ fontSize:'0.76rem', color:strengthColors[strength], fontWeight:700 }}>{strengthLabels[strength]}</span>
              </>}
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input className="form-input" type="password" placeholder="Repeat password" value={form.confirm} onChange={e=>setForm({...form,confirm:e.target.value})} required />
              {form.confirm && form.password!==form.confirm && <span style={{ fontSize:'0.78rem', color:'var(--red)' }}>⚠ Passwords do not match</span>}
            </div>
            <div style={{ display:'flex', gap:8, alignItems:'flex-start' }}>
              <input type="checkbox" id="terms" required style={{ accentColor:'var(--accent)', marginTop:2, width:15, height:15 }} />
              <label htmlFor="terms" style={{ fontSize:'0.84rem', color:'var(--text2)', lineHeight:1.5 }}>I agree to the <span style={{ color:'var(--accent)', cursor:'pointer' }}>Terms</span> and <span style={{ color:'var(--accent)', cursor:'pointer' }}>Privacy Policy</span></label>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading||(form.confirm&&form.password!==form.confirm)} style={{ justifyContent:'center', padding:'12px', opacity:loading?.7:1 }}>
              {loading ? <><span className="spinner"/>Creating account...</> : 'Create Account →'}
            </button>
          </form>
        </div>
        <p style={{ textAlign:'center', marginTop:20, color:'var(--text2)', fontSize:'0.86rem' }}>
          Have an account? <Link to="/login" style={{ color:'var(--accent)', fontWeight:600, textDecoration:'none' }}>Sign in →</Link>
        </p>
      </div>
    </div>
  )
}
