import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from 'recharts'

const monthData = [
  {m:'Jan',v:42},{m:'Feb',v:58},{m:'Mar',v:71},{m:'Apr',v:63},{m:'May',v:89},
]
const categoryData = [
  {name:'Roads',value:342,color:'#3b82f6'},{name:'Lighting',value:187,color:'#8b5cf6'},
  {name:'Sanitation',value:256,color:'#10b981'},{name:'Utilities',value:198,color:'#f59e0b'},{name:'Parks',value:94,color:'#ec4899'},
]
const trendData = [
  {m:'Jan',filed:42,resolved:30},{m:'Feb',filed:58,resolved:44},{m:'Mar',filed:71,resolved:60},{m:'Apr',filed:63,resolved:55},{m:'May',filed:89,resolved:79},
]

const TT = ({active,payload,label}) => active&&payload?.length ? (
  <div style={{background:'var(--surface2)',border:'1px solid var(--border2)',borderRadius:10,padding:'9px 14px',fontSize:'0.82rem'}}>
    <div style={{color:'var(--text2)',marginBottom:3}}>{label}</div>
    {payload.map((p,i)=><div key={i} style={{color:p.color,fontWeight:700}}>{p.name}: {p.value}{p.name==='Rate'?'%':''}</div>)}
  </div>
) : null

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

export default function AdminDashboard() {
  const { complaints } = useApp()
  const pending = complaints.filter(c=>c.status==='pending').length
  const progress = complaints.filter(c=>c.status==='progress').length
  const resolved = complaints.filter(c=>c.status==='resolved').length

  const stats = [
    {label:'Total Reports',value:complaints.length,icon:'📋',color:'var(--accent)',glow:'rgba(59,130,246,0.2)',change:'+12%'},
    {label:'Pending',value:pending,icon:'⏳',color:'var(--amber)',glow:'rgba(245,158,11,0.2)',change:'+5%'},
    {label:'In Progress',value:progress,icon:'🔧',color:'var(--purple)',glow:'rgba(139,92,246,0.2)',change:'-3%'},
    {label:'Resolved',value:resolved,icon:'✅',color:'var(--green)',glow:'rgba(16,185,129,0.2)',change:'+18%'},
  ]

  return (
    <div style={{display:'flex',minHeight:'calc(100vh - var(--nav-h))',marginTop:'var(--nav-h)'}}>
      <Sidebar/>
      <div style={{flex:1,padding:'28px',overflowY:'auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:26,flexWrap:'wrap',gap:14}}>
          <div>
            <h1 style={{fontFamily:'var(--font-display)',fontSize:'1.7rem',marginBottom:3}}>Admin Dashboard</h1>
            <p style={{color:'var(--text2)',fontSize:'0.86rem'}}>Mardan Municipal Corporation · Real-time overview</p>
          </div>
          <div style={{display:'flex',gap:8}}>
            <Link to="/admin-complaints" className="btn btn-ghost btn-sm">📋 Manage</Link>
            <button className="btn btn-primary btn-sm">⬇️ Export</button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid-4" style={{marginBottom:24}}>
          {stats.map((s,i)=>(
            <div key={i} className="card" style={{padding:'18px'}}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:12}}>
                <div style={{width:40,height:40,borderRadius:11,background:s.glow,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.3rem'}}>{s.icon}</div>
                <span style={{fontSize:'0.72rem',fontWeight:800,padding:'3px 8px',borderRadius:99,color:s.change.startsWith('+')?'var(--green)':'var(--red)',background:s.change.startsWith('+')?'rgba(16,185,129,0.1)':'rgba(239,68,68,0.1)'}}>{s.change}</span>
              </div>
              <div style={{fontFamily:'var(--font-display)',fontSize:'1.9rem',fontWeight:800,color:s.color}}>{s.value}</div>
              <div style={{fontSize:'0.78rem',color:'var(--text3)',fontWeight:500,marginTop:2}}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div className="grid-2" style={{marginBottom:20}}>
          <div className="card">
            <h3 style={{fontFamily:'var(--font-display)',fontSize:'0.95rem',marginBottom:18}}>Monthly Reports Filed</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={monthData} barSize={26}>
                <XAxis dataKey="m" tick={{fill:'#64748b',fontSize:11}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:'#64748b',fontSize:11}} axisLine={false} tickLine={false}/>
                <Tooltip content={<TT/>} cursor={{fill:'rgba(59,130,246,0.05)'}}/>
                <Bar dataKey="v" name="Reports" fill="#3b82f6" radius={[5,5,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="card">
            <h3 style={{fontFamily:'var(--font-display)',fontSize:'0.95rem',marginBottom:18}}>Filed vs Resolved Trend</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={trendData}>
                <XAxis dataKey="m" tick={{fill:'#64748b',fontSize:11}} axisLine={false} tickLine={false}/>
                <YAxis tick={{fill:'#64748b',fontSize:11}} axisLine={false} tickLine={false}/>
                <Tooltip content={<TT/>}/>
                <Area type="monotone" dataKey="filed" name="Filed" stroke="#3b82f6" fill="rgba(59,130,246,0.1)" strokeWidth={2}/>
                <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#10b981" fill="rgba(16,185,129,0.1)" strokeWidth={2}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts row 2 */}
        <div className="grid-2" style={{marginBottom:20}}>
          <div className="card">
            <h3 style={{fontFamily:'var(--font-display)',fontSize:'0.95rem',marginBottom:16}}>By Category</h3>
            <div style={{display:'flex',gap:16,alignItems:'center'}}>
              <ResponsiveContainer width="55%" height={180}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={76} dataKey="value" strokeWidth={0}>
                    {categoryData.map((c,i)=><Cell key={i} fill={c.color}/>)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div style={{display:'flex',flexDirection:'column',gap:7}}>
                {categoryData.map((c,i)=>(
                  <div key={i} style={{display:'flex',alignItems:'center',gap:7}}>
                    <div style={{width:9,height:9,borderRadius:3,background:c.color,flexShrink:0}}/>
                    <span style={{fontSize:'0.8rem',color:'var(--text2)'}}>{c.name}</span>
                    <span style={{fontSize:'0.8rem',color:'var(--text3)',marginLeft:'auto'}}>{c.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Priority breakdown */}
          <div className="card">
            <h3 style={{fontFamily:'var(--font-display)',fontSize:'0.95rem',marginBottom:16}}>Priority Breakdown</h3>
            {(['high','medium','low']).map(p=>{
              const count = complaints.filter(c=>c.priority===p).length
              const pct = complaints.length ? Math.round(count/complaints.length*100) : 0
              const colors = {high:'var(--red)',medium:'var(--amber)',low:'var(--green)'}
              return (
                <div key={p} style={{marginBottom:14}}>
                  <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                    <span style={{fontSize:'0.84rem',fontWeight:600,color:'var(--text)',textTransform:'capitalize'}}>{p} Priority</span>
                    <span style={{fontSize:'0.84rem',color:'var(--text3)'}}>{count} ({pct}%)</span>
                  </div>
                  <div style={{height:7,background:'var(--border)',borderRadius:99,overflow:'hidden'}}>
                    <div style={{height:'100%',width:`${pct}%`,background:colors[p],borderRadius:99,transition:'width 1s ease'}}/>
                  </div>
                </div>
              )
            })}
            <div className="divider"/>
            <div style={{display:'flex',justifyContent:'space-between',fontSize:'0.84rem'}}>
              <span style={{color:'var(--text2)'}}>Resolution Rate</span>
              <span style={{color:'var(--green)',fontWeight:700}}>
                {complaints.length ? Math.round(complaints.filter(c=>c.status==='resolved').length/complaints.length*100) : 0}%
              </span>
            </div>
          </div>
        </div>

        {/* Recent table */}
        <div className="card" style={{padding:0,overflow:'hidden'}}>
          <div style={{padding:'18px 22px',borderBottom:'1px solid var(--border)',display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <h3 style={{fontFamily:'var(--font-display)',fontSize:'0.95rem'}}>Recent Complaints</h3>
            <Link to="/admin-complaints" className="btn btn-ghost btn-sm">View All →</Link>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>ID</th><th>Citizen</th><th>Title</th><th>Category</th><th>Priority</th><th>Status</th><th>Date</th></tr></thead>
              <tbody>
                {complaints.slice(0,6).map(c=>(
                  <tr key={c.id}>
                    <td style={{fontFamily:'var(--font-display)',color:'var(--accent)',fontWeight:700,fontSize:'0.8rem'}}>{c.id}</td>
                    <td style={{color:'var(--text)',fontWeight:500}}>{c.name}</td>
                    <td style={{maxWidth:180,overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{c.title}</td>
                    <td>{c.category}</td>
                    <td><span className={`badge badge-${c.priority}`}>{c.priority}</span></td>
                    <td><span className={`badge ${c.status==='progress'?'badge-progress':c.status==='resolved'?'badge-resolved':'badge-pending'}`}>{c.status==='progress'?'In Progress':c.status==='resolved'?'Resolved':'Pending'}</span></td>
                    <td style={{whiteSpace:'nowrap',fontSize:'0.82rem'}}>{c.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
