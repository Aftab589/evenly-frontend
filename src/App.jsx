import { Link, NavLink, Route, BrowserRouter, Routes, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import './App.css'
import { useEffect, useMemo, useState } from 'react'
import { api } from './api/client'

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="logo-dot" />
          Evenly
        </Link>
        <div className="nav-links">
          <NavLink className="nav-link" to="/">Home</NavLink>
          {user ? (
            <NavLink className="nav-link" to="/dashboard">Dashboard</NavLink>
          ) : (
            <NavLink className="nav-link" to="/login">Login</NavLink>
          )}
          <a className="nav-link" href="#features">Features</a>
          {user && (
            <button className="ghost-btn" onClick={onLogout}>Logout</button>
          )}
        </div>
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="columns">
          <div>
            <div className="pill">Made for groups</div>
            <h3 style={{ marginTop: 8, marginBottom: 8 }}>Evenly</h3>
            <p className="muted">Split bills, stay friends. Transparency and reminders, built‑in.</p>
          </div>
          <div>
            <h4 className="section-title" style={{ fontSize: 18 }}>Contact</h4>
            <p className="muted">Email: hello@evenly.app</p>
          </div>
          <div>
            <h4 className="section-title" style={{ fontSize: 18 }}>Credits</h4>
            <p className="muted">Design & Dev: Your Team</p>
          </div>
        </div>
        <div className="credit">© {new Date().getFullYear()} Evenly. All rights reserved.</div>
      </div>
    </footer>
  )
}

function Home() {
  const navigate = useNavigate()
  return (
    <main className="main">
      <section className="hero">
        <div className="container">
          <motion.div className="surface hero-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div>
              <div className="pill">Why we’re different</div>
              <h1 className="hero-title">Split expenses beautifully with Evenly</h1>
              <p className="hero-sub">Create groups, log expenses, auto‑calculate splits, and keep everyone in the loop with gentle reminders.</p>
              <div className="hero-actions">
                <button onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
                <button className="ghost-btn">Learn more</button>
              </div>
              <div style={{ display: 'flex', gap: 16, marginTop: 18 }}>
                <div className="stat">
                  <div className="icon">💸</div>
                  <div>
                    <div className="kpi">No awkward IOUs</div>
                    <div className="muted">Fair, transparent splits every time</div>
                  </div>
                </div>
              </div>
            </div>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5, delay: 0.1 }} className="surface" style={{ padding: 20 }}>
              <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="surface" style={{ padding: 16 }}>
                  <div className="muted">Total Group Spend</div>
                  <div className="kpi">$1,284.40</div>
                </div>
                <div className="surface" style={{ padding: 16 }}>
                  <div className="muted">You Owe</div>
                  <div className="kpi" style={{ color: 'var(--color-primary)' }}>$42.10</div>
                </div>
                <div className="surface" style={{ padding: 16 }}>
                  <div className="muted">Reminders Sent</div>
                  <div className="kpi">7</div>
                </div>
                <div className="surface" style={{ padding: 16 }}>
                  <div className="muted">Settled</div>
                  <div className="kpi">$980.00</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="features">
        <div className="container">
          <h2 className="section-title">Everything you need to split fairly</h2>
          <p className="section-sub">Fast to log, simple to track, and delightful to settle.</p>
          <div className="grid">
            <motion.div whileHover={{ y: -4 }} className="surface feature">
              <div className="icon">🧮</div>
              <h3>Auto‑splits</h3>
              <p>Evenly calculates who owes whom with zero spreadsheets.</p>
            </motion.div>
            <motion.div whileHover={{ y: -4 }} className="surface feature">
              <div className="icon">🔔</div>
              <h3>Gentle reminders</h3>
              <p>Keep the vibe friendly with scheduled, respectful nudges.</p>
            </motion.div>
            <motion.div whileHover={{ y: -4 }} className="surface feature">
              <div className="icon">📊</div>
              <h3>Clear history</h3>
              <p>See every expense, split, and settlement at a glance.</p>
            </motion.div>
            <motion.div whileHover={{ y: -4 }} className="surface feature">
              <div className="icon">🛡️</div>
              <h3>Transparency first</h3>
              <p>No surprises. Everyone sees the same numbers.</p>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  async function onSubmit(e) {
    e.preventDefault()
    try {
      const user = await api.login({ email, password })
      localStorage.setItem('evenly_user', JSON.stringify(user))
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    }
  }
  return (
    <main className="main">
      <div className="container" style={{ padding: '32px 0', maxWidth: 520 }}>
        <h2 className="section-title">Login</h2>
        <form className="surface card" onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
          {error && <div className="pill" style={{ background: '#fee2e2', color: '#991b1b' }}>{error}</div>}
          <input required placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="surface" style={{ padding: 12 }} />
          <input required placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} className="surface" style={{ padding: 12 }} />
          <button type="submit">Login</button>
          <div className="muted">No account? <Link to="/signup">Create one</Link></div>
        </form>
      </div>
    </main>
  )
}

function Signup() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  async function onSubmit(e) {
    e.preventDefault()
    try {
      const user = await api.signup({ name, email, password })
      localStorage.setItem('evenly_user', JSON.stringify(user))
      navigate('/dashboard')
    } catch (err) {
      setError(err.message)
    }
  }
  return (
    <main className="main">
      <div className="container" style={{ padding: '32px 0', maxWidth: 520 }}>
        <h2 className="section-title">Create account</h2>
        <form className="surface card" onSubmit={onSubmit} style={{ display: 'grid', gap: 12 }}>
          {error && <div className="pill" style={{ background: '#fee2e2', color: '#991b1b' }}>{error}</div>}
          <input required placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="surface" style={{ padding: 12 }} />
          <input required placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="surface" style={{ padding: 12 }} />
          <input required placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} className="surface" style={{ padding: 12 }} />
          <button type="submit">Sign up</button>
          <div className="muted">Already have an account? <Link to="/login">Login</Link></div>
        </form>
      </div>
    </main>
  )
}

function Dashboard() {
  const stored = useMemo(() => {
    try { return JSON.parse(localStorage.getItem('evenly_user') || 'null') } catch { return null }
  }, [])
  const [list, setList] = useState([])
  const [desc, setDesc] = useState('')
  const [amount, setAmount] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!stored) return
    api.expensesByUser(stored.id).then(setList).catch(() => {})
  }, [stored])

  async function addExpense(e) {
    e.preventDefault()
    setError('')
    try {
      const created = await api.addExpense({ description: desc, amount: Number(amount), userId: stored.id })
      setList(prev => [created, ...prev])
      setDesc('')
      setAmount('')
    } catch (err) {
      setError(err.message)
    }
  }

  if (!stored) {
    return (
      <main className="main"><div className="container" style={{ padding: '32px 0' }}>
        <div className="pill" style={{ background: '#ffedd5', color: '#7c2d12' }}>Please login first</div>
      </div></main>
    )
  }

  return (
    <main className="main">
      <div className="container" style={{ padding: '32px 0' }}>
        <div className="dash-header">
          <h2 className="section-title" style={{ margin: 0 }}>Dashboard</h2>
          <button>Add Expense</button>
        </div>
        <form className="surface card" onSubmit={addExpense} style={{ display: 'grid', gap: 12, marginBottom: 16 }}>
          {error && <div className="pill" style={{ background: '#fee2e2', color: '#991b1b' }}>{error}</div>}
          <input required placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} className="surface" style={{ padding: 12 }} />
          <input required placeholder="Amount" type="number" min="0" step="0.01" value={amount} onChange={e => setAmount(e.target.value)} className="surface" style={{ padding: 12 }} />
          <button type="submit">Add</button>
        </form>
        <div className="cards">
          <div className="surface card">
            <div className="muted">Outstanding</div>
            <div className="kpi">$128.50</div>
          </div>
          <div className="surface card">
            <div className="muted">You Owe</div>
            <div className="kpi" style={{ color: 'var(--color-primary)' }}>$42.10</div>
          </div>
          <div className="surface card">
            <div className="muted">Next Reminder</div>
            <div className="kpi">Fri 4pm</div>
          </div>
        </div>
        <div className="surface card" style={{ marginTop: 16 }}>
          <h3 style={{ marginTop: 0 }}>Recent Expenses</h3>
          <div className="muted" style={{ marginBottom: 8 }}>{list.length} items</div>
          <div className="grid" style={{ gridTemplateColumns: '1fr auto auto' }}>
            {list.map(e => (
              <div key={e.id} style={{ display: 'contents' }}>
                <div>{e.description}</div>
                <div className="muted">${Number(e.amount).toFixed(2)}</div>
                <div className="muted">{new Date(e.createdAt).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

function Layout() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('evenly_user') || 'null') } catch { return null }
  })
  function onLogout() {
    localStorage.removeItem('evenly_user')
    setUser(null)
  }
  return (
    <div className="app-wrapper">
      <Navbar user={user} onLogout={onLogout} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
