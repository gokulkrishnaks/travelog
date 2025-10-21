import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { MapPin, User, Bell, MessageCircle } from 'lucide-react'

const Header = () => {
  const location = useLocation()
  const [hasNotifications] = useState(true) // Simulate having notifications
  const [hasMessages] = useState(true) // Simulate having messages

  const isActive = (path: string) => location.pathname === path

  return (
    <header style={{
      background: '#242526',
      boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 20px'
      }}>
        <Link to="/" className="logo-link" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          textDecoration: 'none',
          color: '#667eea',
          fontSize: '24px',
          fontWeight: '700'
        }}>
          <MapPin size={28} />
          Travelogue
        </Link>

        <nav className="header-nav">
          {/* Desktop Navigation */}
          <div className="desktop-nav">
            <Link 
              to="/notifications" 
              className={`header-icon-btn ${hasNotifications ? 'has-notification' : ''} ${isActive('/notifications') ? 'active' : ''}`}
            >
              <Bell size={20} />
              {hasNotifications && <span className="notification-dot"></span>}
            </Link>
            <Link 
              to="/messages" 
              className={`header-icon-btn ${hasMessages ? 'has-notification' : ''} ${isActive('/messages') ? 'active' : ''}`}
            >
              <MessageCircle size={20} />
              {hasMessages && <span className="notification-dot"></span>}
            </Link>
            <Link
              to="/entries"
              className={`profile-link ${isActive('/entries') ? 'active' : ''}`}
            >
              <User size={18} />
              Profile
            </Link>
          </div>

          {/* Mobile Navigation */}
          <div className="mobile-nav">
            <Link 
              to="/notifications" 
              className={`header-icon-btn ${hasNotifications ? 'has-notification' : ''} ${isActive('/notifications') ? 'active' : ''}`}
            >
              <Bell size={24} />
              {hasNotifications && <span className="notification-dot"></span>}
            </Link>
            <Link 
              to="/messages" 
              className={`header-icon-btn ${hasMessages ? 'has-notification' : ''} ${isActive('/messages') ? 'active' : ''}`}
            >
              <MessageCircle size={24} />
              {hasMessages && <span className="notification-dot"></span>}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header