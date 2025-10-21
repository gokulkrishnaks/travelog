import { useState, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import TravelEntries from './pages/TravelEntries'
import AddEntry from './pages/AddEntry'
import PostDetail from './pages/PostDetail'
import Logs from './pages/Logs'
import Explore from './pages/Explore'
import TravelogueInsider from './pages/TravelogueInsider'
import Notifications from './pages/Notifications'
import Messages from './pages/Messages'
import MobileBottomNav from './components/MobileBottomNav'

function App() {
  const location = useLocation()
  const [activeNavSection, setActiveNavSection] = useState('/')

  const isPostDetailPage = location.pathname.startsWith('/post/')
  const isLogsPage = location.pathname === '/logs'

  // Update active section only for main navigation changes, not post details
  useEffect(() => {
    if (location.pathname === '/') {
      setActiveNavSection('/')
    } else if (location.pathname === '/entries') {
      setActiveNavSection('/entries')
    } else if (location.pathname === '/explore') {
      setActiveNavSection('/explore')
    } else if (location.pathname === '/logs') {
      setActiveNavSection('/logs')
    } else if (location.pathname === '/insider') {
      setActiveNavSection('/insider')
    }
    // Don't update for /post/:id routes - keep previous active section
  }, [location.pathname])

  return (
    <div className="app">
      {!isLogsPage && <Header />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/entries" element={<TravelEntries />} />
          <Route path="/add" element={<AddEntry />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/logs" element={<Logs />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/insider" element={<TravelogueInsider />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/messages" element={<Messages />} />
        </Routes>
      </main>

      {!isPostDetailPage && <MobileBottomNav activeSection={activeNavSection} />}
    </div>
  )
}

export default App