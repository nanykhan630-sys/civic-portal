import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

const SAMPLE_COMPLAINTS = [
  { id:'CC-482910', name:'Ahmad Khan', email:'ahmad@example.com', category:'Road & Pavement', title:'Large pothole near Bank Chowk', status:'progress', priority:'high', date:'May 22, 2026', location:'Main Bazaar, Mardan', description:'Large dangerous pothole causing vehicle damage and accidents near the main bank intersection.', notes:[] },
  { id:'CC-391047', name:'Fatima Bibi', email:'fatima@example.com', category:'Street Lighting', title:'Street light not working for 2 weeks', status:'pending', priority:'medium', date:'May 20, 2026', location:'Sector D, Block 4', description:'Three consecutive street lights have been out for over two weeks creating unsafe conditions at night.', notes:[] },
  { id:'CC-374821', name:'Muhammad Ali', email:'mali@example.com', category:'Sanitation', title:'Garbage not collected for 5 days', status:'resolved', priority:'low', date:'May 18, 2026', location:'Phase 2, Street 7', description:'Garbage collection has been skipped for 5 consecutive days causing odor and health concerns.', notes:['Team dispatched May 19','Collection completed May 20'] },
  { id:'CC-361049', name:'Zara Noor', email:'zara@example.com', category:'Utilities', title:'Water supply interrupted in block D', status:'progress', priority:'high', date:'May 17, 2026', location:'Block D, North Sector', description:'Complete water supply interruption affecting over 50 households for 3 days.', notes:['Engineer inspected May 18'] },
  { id:'CC-350291', name:'Bilal Ahmed', email:'bilal@example.com', category:'Public Parks', title:'Broken bench and unsafe playground', status:'pending', priority:'low', date:'May 15, 2026', location:'City Park, Mardan', description:'Multiple broken benches and a damaged swing set posing danger to children.', notes:[] },
  { id:'CC-341872', name:'Hina Shah', email:'hina@example.com', category:'Road & Pavement', title:'Road flooding near school during rain', status:'pending', priority:'high', date:'May 14, 2026', location:'Near Govt School No. 3', description:'Severe flooding blocks the road to the school every time it rains, forcing students to wade through water.', notes:[] },
]

const SAMPLE_NOTIFICATIONS = [
  { id:1, type:'update', message:'Your complaint CC-482910 is now In Progress', time:'2 hours ago', read:false },
  { id:2, type:'resolved', message:'Complaint CC-374821 has been Resolved', time:'1 day ago', read:false },
  { id:3, type:'info', message:'New municipal update: Road repairs scheduled this week', time:'2 days ago', read:true },
]

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('dark')
  const [user, setUser] = useState(null)
  const [complaints, setComplaints] = useState(SAMPLE_COMPLAINTS)
  const [notifications, setNotifications] = useState(SAMPLE_NOTIFICATIONS)
  const [toast, setToast] = useState(null)

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  const unreadCount = notifications.filter(n => !n.read).length

  const markAllRead = () => setNotifications(ns => ns.map(n => ({ ...n, read: true })))

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  const addComplaint = (complaint) => {
    setComplaints(prev => [complaint, ...prev])
    const newNotif = { id: Date.now(), type:'info', message:`New complaint ${complaint.id} filed`, time:'Just now', read:false }
    setNotifications(prev => [newNotif, ...prev])
  }

  const updateComplaintStatus = (id, status, note) => {
    setComplaints(prev => prev.map(c => {
      if (c.id !== id) return c
      const notes = note ? [...c.notes, note] : c.notes
      return { ...c, status, notes }
    }))
    showToast(`Complaint ${id} updated to ${status}`)
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <AppContext.Provider value={{ theme, toggleTheme, user, setUser, complaints, addComplaint, updateComplaintStatus, notifications, unreadCount, markAllRead, toast, showToast }}>
      {children}
      {toast && (
        <div style={{
          position:'fixed', bottom:28, right:28, zIndex:9999,
          background: toast.type==='success' ? 'var(--green)' : toast.type==='error' ? 'var(--red)' : 'var(--accent)',
          color:'#fff', padding:'14px 22px', borderRadius:12, fontWeight:600,
          fontSize:'0.9rem', boxShadow:'0 8px 30px rgba(0,0,0,0.4)',
          animation:'slideInRight 0.3s ease', display:'flex', alignItems:'center', gap:10, maxWidth:360,
        }}>
          <span>{toast.type==='success'?'✓':toast.type==='error'?'✕':'ℹ'}</span>
          {toast.message}
        </div>
      )}
      <style>{`@keyframes slideInRight { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:translateX(0); } }`}</style>
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
