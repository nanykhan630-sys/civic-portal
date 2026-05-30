import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

function Sidebar() {
  const loc = useLocation()
  const links = [{path:'/admin-dashboard',icon:'📊',label:'Dashboard'},{path:'/admin-complaints',icon:'📋',label:'Complaints'},{path:'/admin-users',icon:'👥',label:'Users'}]
  return (
    <div className="sidebar">
      <div className="sidebar-label" style={{marginBottom:14}}>Admin Console</div>
      {links.map(l=>(
        <Link key={l.path} to={l.path} className={`sidebar-link ${loc.pathname===l.path?'active':''}`}>{l.icon} {l.label}</Link>
      ))}
      <div className="divider"/>
      <Link to="/" className="sidebar-link">🌐 View Portal</Link>
      <Link to="/dashboard" className="sidebar-link">👤 Citizen View</Link>
    </div>
  )
}

export default function AdminComplaints() {
  const { complaints, updateComplaintStatus, showToast } = useApp()
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [selected, setSelected] = useState(null)
  const [newStatus, setNewStatus] = useState('')
  const [note, setNote] = useState('')

  const filtered = complaints.filter(c => {
    const ms = !search || [c.title,c.id,c.name,c.category].some(v=>v.toLowerCase().includes(search.toLowerCase()))
    const mst = filterStatus==='all'||c.status===filterStatus
    const mp = filterPriority==='all'||c.priority===filterPriority
    return ms&&mst&&mp
  })

  const openModal = (c) => { setSelected(c); setNewStatus(c.status); setNote('') }

  const saveChanges = () => {
    updateComplaintStatus(selected.id, newStatus, note||null)
    setSelected(null)
  }

  const priorityCount = (p) => complaints.filter(c=>c.priority===p).length

  return (
    <div style={{display:'flex',minHeight:'calc(100vh - var(--nav-h))',marginTop:'var(--nav-h)'}}>
      <Sidebar/>
      <div style={{flex:1,padding:'28px',overflowY:'auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:24,flexWrap:'wrap',gap:14}}>
          <div>
            <h1 style={{fontFamily:'var(--font-display)',fontSize:'1.7rem',marginBottom:3}}>Complaint Management</h1>
            <p style={{color:'var(--text2)',fontSize:'0.86rem'}}>{filtered.length} of {complaints.length} complaints shown</p>
          </div>
          <div style={{display:'flex',gap:8}}>
            <button className="btn btn-ghost btn-sm" onClick={()=>showToast('Report exported!','success')}>⬇️ Export CSV</button>
            <Link to="/submit-complaint" className="btn btn-primary btn-sm">+ New Report</Link>
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid-4" style={{marginBottom:22}}>
          {[
            {label:'All',count:complaints.length,active:filterStatus==='all',onClick:()=>setFilterStatus('all')},
            {label:'Pending',count:complaints.filter(c=>c.status==='pending').length,active:filterStatus==='pending',onClick:()=>setFilterStatus('pending')},
            {label:'In Progress',count:complaints.filter(c=>c.status==='progress').length,active:filterStatus==='progress',onClick:()=>setFilterStatus('progress')},
            {label:'Resolved',count:complaints.filter(c=>c.status==='resolved').length,active:filterStatus==='resolved',onClick:()=>setFilterStatus('resolved')},
          ].map((t,i)=>(
            <div key={i} onClick={t.onClick} style={{padding:'14px 18px',background:t.active?'rgba(59,130,246,0.1)':'var(--surface)',border:`1px solid ${t.active?'var(--accent)':'var(--border)'}`,borderRadius:12,cursor:'pointer',transition:'all 0.2s'}}>
              <div style={{fontFamily:'var(--font-display)',fontSize:'1.5rem',fontWeight:800,color:t.active?'var(--accent)':'var(--text)'}}>{t.count}</div>
              <div style={{fontSize:'0.78rem',color:'var(--text3)',fontWeight:500}}>{t.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div style={{display:'flex',gap:10,marginBottom:20,flexWrap:'wrap'}}>
          <div style={{position:'relative',flex:1,minWidth:200}}>
            <input className="form-input" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search complaints, IDs, citizens..." style={{paddingLeft:38}}/>
            <span style={{position:'absolute',left:12,top:'50%',transform:'translateY(-50%)'}}>🔍</span>
          </div>
          <select className="form-select" value={filterPriority} onChange={e=>setFilterPriority(e.target.value)} style={{width:150}}>
            <option value="all">All Priority</option>
            <option value="high">🔴 High ({priorityCount('high')})</option>
            <option value="medium">🟡 Medium ({priorityCount('medium')})</option>
            <option value="low">🟢 Low ({priorityCount('low')})</option>
          </select>
        </div>

        {/* Table */}
        <div className="card" style={{padding:0,overflow:'hidden'}}>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Ticket</th><th>Citizen</th><th>Title</th><th>Category</th><th>Priority</th><th>Status</th><th>Date</th><th>Action</th></tr></thead>
              <tbody>
                {filtered.length===0 ? (
                  <tr><td colSpan={8} style={{textAlign:'center',padding:'40px',color:'var(--text3)'}}>No complaints match your filters</td></tr>
                ) : filtered.map(c=>(
                  <tr key={c.id} style={{cursor:'pointer'}} onClick={()=>openModal(c)}>
                    <td style={{fontFamily:'var(--font-display)',color:'var(--accent)',fontWeight:700,fontSize:'0.82rem'}}>{c.id}</td>
                    <td style={{color:'var(--text)',fontWeight:500,whiteSpace:'nowrap'}}>{c.name}</td>
                    <td style={{maxWidth:200,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{c.title}</td>
                    <td style={{whiteSpace:'nowrap'}}>{c.category}</td>
                    <td><span className={`badge badge-${c.priority}`}>{c.priority}</span></td>
                    <td><span className={`badge ${c.status==='progress'?'badge-progress':c.status==='resolved'?'badge-resolved':'badge-pending'}`}>{c.status==='progress'?'In Progress':c.status==='resolved'?'✅ Resolved':'⏳ Pending'}</span></td>
                    <td style={{whiteSpace:'nowrap',fontSize:'0.82rem'}}>{c.date}</td>
                    <td onClick={e=>e.stopPropagation()}>
                      <button className="btn btn-ghost btn-sm" onClick={()=>openModal(c)}>Manage</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.72)',backdropFilter:'blur(5px)',zIndex:800,display:'flex',alignItems:'center',justifyContent:'center',padding:20}} onClick={()=>setSelected(null)}>
          <div className="card" style={{maxWidth:540,width:'100%',animation:'fadeUp 0.25s ease',padding:28,maxHeight:'90vh',overflowY:'auto'}} onClick={e=>e.stopPropagation()}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:18}}>
              <div>
                <span style={{fontFamily:'var(--font-display)',color:'var(--accent)',fontWeight:800,marginRight:10}}>{selected.id}</span>
                <span className={`badge badge-${selected.priority}`}>{selected.priority}</span>
              </div>
              <button onClick={()=>setSelected(null)} style={{background:'none',border:'none',color:'var(--text3)',cursor:'pointer',fontSize:'1.4rem',lineHeight:1}}>×</button>
            </div>
            <h3 style={{fontFamily:'var(--font-display)',fontSize:'1.15rem',marginBottom:16}}>{selected.title}</h3>
            <div className="divider"/>
            <div style={{display:'flex',flexDirection:'column',gap:11,marginBottom:20}}>
              {[['Citizen',selected.name],['Category',selected.category],['Location','📍 '+selected.location],['Filed',selected.date]].map(([l,v])=>(
                <div key={l} style={{display:'flex',gap:14,alignItems:'flex-start'}}>
                  <span style={{width:80,fontSize:'0.76rem',color:'var(--text3)',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.06em',flexShrink:0,marginTop:1}}>{l}</span>
                  <span style={{color:'var(--text2)',fontSize:'0.88rem',lineHeight:1.5}}>{v}</span>
                </div>
              ))}
              {selected.description && (
                <div style={{display:'flex',gap:14,alignItems:'flex-start'}}>
                  <span style={{width:80,fontSize:'0.76rem',color:'var(--text3)',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.06em',flexShrink:0,marginTop:1}}>Desc</span>
                  <span style={{color:'var(--text2)',fontSize:'0.86rem',lineHeight:1.6}}>{selected.description}</span>
                </div>
              )}
            </div>

            {selected.notes?.length>0 && (
              <div style={{marginBottom:18}}>
                <div style={{fontSize:'0.76rem',color:'var(--text3)',fontWeight:700,textTransform:'uppercase',letterSpacing:'0.06em',marginBottom:8}}>Officer Notes</div>
                {selected.notes.map((n,i)=>(
                  <div key={i} style={{padding:'8px 12px',background:'rgba(59,130,246,0.06)',border:'1px solid rgba(59,130,246,0.14)',borderRadius:8,fontSize:'0.84rem',color:'var(--text2)',marginBottom:5}}>💬 {n}</div>
                ))}
              </div>
            )}

            <div className="form-group" style={{marginBottom:14}}>
              <label className="form-label">Update Status</label>
              <select className="form-select" value={newStatus} onChange={e=>setNewStatus(e.target.value)}>
                <option value="pending">⏳ Pending Review</option>
                <option value="progress">🔧 In Progress</option>
                <option value="resolved">✅ Resolved</option>
              </select>
            </div>
            <div className="form-group" style={{marginBottom:22}}>
              <label className="form-label">Add Note (Optional)</label>
              <textarea className="form-textarea" placeholder="Add an officer note or update..." value={note} onChange={e=>setNote(e.target.value)} style={{minHeight:80}}/>
            </div>
            <div style={{display:'flex',gap:10}}>
              <button className="btn btn-primary" style={{flex:1,justifyContent:'center'}} onClick={saveChanges}>💾 Save Changes</button>
              <button className="btn btn-ghost" onClick={()=>setSelected(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
