import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Login() {
  const { showToast } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email:'', password:'' })
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      showToast('Welcome back, Ahmad Khan!')
      navigate('/dashboard')
    }, 1400)
  }

  return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:`radial-gradient(ellipse 60% 50% at 50% 0%,rgba(59,130,246,0.12) 0%,transparent 70%),var(--bg)`, padding:'80px 24px 40px' }}>
      <div style={{ width:'100%', maxWidth:420, animation:'fadeUp 0.45s ease' }}>
        <div style={{ textAlign:'center', marginBottom:34 }}>
          <div style={{ width:50, height:50, borderRadius:14, margin:'0 auto 14px', background:'linear-gradient(135deg,#3b82f6,#8b5cf6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.2rem', fontWeight:800, color:'#fff', fontFamily:'var(--font-display)', boxShadow:'0 0 28px rgba(59,130,246,0.4)' }}>CC</div>
          <h1 style={{ fontFamily:'var(--font-display)', fontSize:'1.75rem', marginBottom:5 }}>Welcome back</h1>
          <p style={{ color:'var(--text2)', fontSize:'0.88rem' }}>Sign in to your CivicConnect account</p>
        </div>

        <div className="card" style={{ padding:30 }}>
          <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:18 }}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required />
            </div>
            <div className="form-group">
              <div style={{ display:'flex', justifyContent:'space-between' }}>
                <label className="form-label">Password</label>
                <span style={{ fontSize:'0.78rem', color:'var(--accent)', cursor:'pointer', fontWeight:600 }}>Forgot password?</span>
              </div>
              <div style={{ position:'relative' }}>
                <input className="form-input" type={showPass?'text':'password'} placeholder="Enter your password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} required style={{ paddingRight:44 }} />
                <button type="button" onClick={()=>setShowPass(!showPass)} style={{ position:'absolute', right:13, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', fontSize:'0.95rem' }}>{showPass?'🙈':'👁️'}</button>
              </div>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ justifyContent:'center', padding:'12px', fontSize:'0.93rem', opacity:loading?.7:1 }}>
              {loading ? <><span className="spinner"/>Signing in...</> : 'Sign In →'}
            </button>
          </form>
          <div className="divider" />
          <Link to="/submit-complaint" style={{ textDecoration:'none' }}>
            <div style={{ textAlign:'center', padding:'11px', border:'1px dashed var(--border2)', borderRadius:10, cursor:'pointer' }}
              onMouseEnter={e=>e.currentTarget.style.borderColor='var(--accent)'} onMouseLeave={e=>e.currentTarget.style.borderColor='var(--border2)'}
            >
              <span style={{ fontSize:'0.86rem', color:'var(--text2)' }}>Continue as <span style={{ color:'var(--accent)', fontWeight:600 }}>Guest</span></span>
            </div>
          </Link>
        </div>
        <p style={{ textAlign:'center', marginTop:20, color:'var(--text2)', fontSize:'0.86rem' }}>
          No account? <Link to="/register" style={{ color:'var(--accent)', fontWeight:600, textDecoration:'none' }}>Create one →</Link>
        </p>
      </div>
    </div>
  )
}
