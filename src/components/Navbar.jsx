import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function Navbar() {
  const { theme, toggleTheme, user, setUser, notifications, unreadCount, markAllRead } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const notifRef = useRef(); const profileRef = useRef()
  const location = useLocation()
  const isActive = p => location.pathname === p

  // Demo: treat as logged-in citizen
  const demoUser = user || { name: 'Ahmad Khan', role: 'citizen', avatar: 'AK' }

  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', s)
    return () => window.removeEventListener('scroll', s)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location])

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setNotifOpen(false)
      if (profileRef.current && !profileRef.current.contains(e.target)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const navLinks = [
    { path:'/', label:'Home' },
    { path:'/submit-complaint', label:'File Report' },
    { path:'/complaint-status', label:'Track Status' },
    { path:'/dashboard', label:'My Reports' },
  ]

  const notifIcons = { update:'🔧', resolved:'✅', info:'📢' }

  return (
    <>
      <nav style={{
        position:'fixed', top:0, left:0, right:0, zIndex:500,
        height:'var(--nav-h)',
        background: scrolled ? (theme==='dark' ? 'rgba(10,15,30,0.94)' : 'rgba(240,244,255,0.94)') : 'transparent',
        backdropFilter: scrolled ? 'blur(18px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        transition:'all 0.3s',
      }}>
        <div className="page-wrap" style={{ display:'flex', alignItems:'center', height:'100%', gap:8 }}>

          {/* Logo */}
          <Link to="/" style={{ textDecoration:'none', display:'flex', alignItems:'center', gap:10, marginRight:16 }}>
            <div style={{ width:34, height:34, borderRadius:9, background:'linear-gradient(135deg,#3b82f6,#8b5cf6)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'var(--font-display)', fontWeight:800, color:'#fff', fontSize:'0.85rem', boxShadow:'0 0 18px rgba(59,130,246,0.4)' }}>CC</div>
            <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1.05rem', color:'var(--text)' }}>Civic<span style={{ color:'var(--accent)' }}>Connect</span></span>
          </Link>

          {/* Desktop links */}
          <div style={{ display:'flex', alignItems:'center', gap:2, flex:1 }}>
            {navLinks.map(({ path, label }) => (
              <Link key={path} to={path} style={{
                padding:'7px 14px', borderRadius:8, fontSize:'0.87rem', fontWeight: isActive(path) ? 600 : 500,
                textDecoration:'none', transition:'all 0.2s',
                color: isActive(path) ? 'var(--accent)' : 'var(--text2)',
                background: isActive(path) ? 'rgba(59,130,246,0.1)' : 'transparent',
              }}>{label}</Link>
            ))}
            <Link to="/admin-dashboard" style={{
              padding:'7px 14px', borderRadius:8, fontSize:'0.87rem', fontWeight: isActive('/admin-dashboard') ? 600 : 500,
              textDecoration:'none', transition:'all 0.2s', marginLeft:4,
              color: isActive('/admin-dashboard') ? 'var(--purple)' : 'var(--text3)',
              background: isActive('/admin-dashboard') ? 'rgba(139,92,246,0.1)' : 'transparent',
              border:'1px solid', borderColor: isActive('/admin-dashboard') ? 'rgba(139,92,246,0.3)' : 'transparent',
            }}>⚙ Admin</Link>
          </div>

          {/* Right side */}
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>

            {/* Theme toggle */}
            <button onClick={toggleTheme} style={{
              width:36, height:36, borderRadius:10, background:'var(--surface)', border:'1px solid var(--border)',
              cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', transition:'all 0.2s',
            }} title="Toggle theme">{theme==='dark' ? '☀️' : '🌙'}</button>

            {/* Notifications */}
            <div ref={notifRef} style={{ position:'relative' }}>
              <button onClick={() => { setNotifOpen(o => !o); setProfileOpen(false) }} style={{
                width:36, height:36, borderRadius:10, background:'var(--surface)', border:'1px solid var(--border)',
                cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', position:'relative', transition:'all 0.2s',
              }}>
                🔔
                {unreadCount > 0 && (
                  <span style={{ position:'absolute', top:6, right:6, width:8, height:8, borderRadius:'50%', background:'var(--red)', border:'2px solid var(--bg2)' }} />
                )}
              </button>
              {notifOpen && (
                <div style={{
                  position:'absolute', top:'calc(100% + 10px)', right:0, width:340,
                  background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:14,
                  boxShadow:'0 16px 48px rgba(0,0,0,0.4)', zIndex:600, overflow:'hidden', animation:'fadeUp 0.2s ease',
                }}>
                  <div style={{ padding:'16px 18px 12px', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid var(--border)' }}>
                    <span style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'0.95rem' }}>Notifications</span>
                    <button onClick={markAllRead} style={{ background:'none', border:'none', color:'var(--accent)', fontSize:'0.78rem', cursor:'pointer', fontWeight:600, fontFamily:'var(--font-body)' }}>Mark all read</button>
                  </div>
                  <div style={{ maxHeight:320, overflowY:'auto' }}>
                    {notifications.map(n => (
                      <div key={n.id} style={{ padding:'13px 18px', borderBottom:'1px solid var(--border)', background: n.read ? 'transparent' : 'rgba(59,130,246,0.04)', cursor:'pointer', transition:'background 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.background='var(--surface2)'}
                        onMouseLeave={e => e.currentTarget.style.background=n.read?'transparent':'rgba(59,130,246,0.04)'}
                      >
                        <div style={{ display:'flex', gap:10, alignItems:'flex-start' }}>
                          <span style={{ fontSize:'1rem', marginTop:1 }}>{notifIcons[n.type]}</span>
                          <div style={{ flex:1 }}>
                            <div style={{ fontSize:'0.85rem', color:'var(--text)', lineHeight:1.45, marginBottom:3 }}>{n.message}</div>
                            <div style={{ fontSize:'0.75rem', color:'var(--text3)' }}>{n.time}</div>
                          </div>
                          {!n.read && <div style={{ width:7, height:7, borderRadius:'50%', background:'var(--accent)', flexShrink:0, marginTop:5 }} />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div ref={profileRef} style={{ position:'relative' }}>
              <button onClick={() => { setProfileOpen(o => !o); setNotifOpen(false) }} style={{
                display:'flex', alignItems:'center', gap:8, padding:'5px 12px 5px 5px',
                background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:10,
                cursor:'pointer', transition:'all 0.2s',
              }}>
                <div style={{ width:28, height:28, borderRadius:8, background:'linear-gradient(135deg,#3b82f6,#8b5cf6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.72rem', fontWeight:800, color:'#fff', fontFamily:'var(--font-display)' }}>{demoUser.avatar}</div>
                <span style={{ fontSize:'0.84rem', fontWeight:600, color:'var(--text)', maxWidth:100, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{demoUser.name.split(' ')[0]}</span>
                <span style={{ color:'var(--text3)', fontSize:'0.7rem' }}>▾</span>
              </button>
              {profileOpen && (
                <div style={{
                  position:'absolute', top:'calc(100% + 10px)', right:0, width:220,
                  background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:14,
                  boxShadow:'0 16px 48px rgba(0,0,0,0.4)', zIndex:600, overflow:'hidden', animation:'fadeUp 0.2s ease',
                }}>
                  <div style={{ padding:'16px 16px 12px', borderBottom:'1px solid var(--border)' }}>
                    <div style={{ fontWeight:700, fontSize:'0.9rem', color:'var(--text)', marginBottom:2 }}>{demoUser.name}</div>
                    <div style={{ fontSize:'0.78rem', color:'var(--text3)' }}>Citizen Account</div>
                  </div>
                  {[
                    { icon:'📊', label:'My Dashboard', path:'/dashboard' },
                    { icon:'📋', label:'My Reports', path:'/complaint-status' },
                    { icon:'⚙', label:'Admin Panel', path:'/admin-dashboard' },
                  ].map(item => (
                    <Link key={item.path} to={item.path} onClick={() => setProfileOpen(false)} style={{
                      display:'flex', alignItems:'center', gap:10, padding:'11px 16px',
                      textDecoration:'none', color:'var(--text2)', fontSize:'0.88rem',
                      borderBottom:'1px solid var(--border)', transition:'all 0.15s',
                    }}
                      onMouseEnter={e => { e.currentTarget.style.background='var(--surface2)'; e.currentTarget.style.color='var(--text)' }}
                      onMouseLeave={e => { e.currentTarget.style.background=''; e.currentTarget.style.color='var(--text2)' }}
                    >{item.icon} {item.label}</Link>
                  ))}
                  <button style={{ display:'flex', alignItems:'center', gap:10, padding:'11px 16px', width:'100%', background:'none', border:'none', color:'var(--red)', fontSize:'0.88rem', cursor:'pointer', fontFamily:'var(--font-body)' }}>🚪 Sign Out</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
