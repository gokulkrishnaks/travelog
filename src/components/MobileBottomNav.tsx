import { Link } from 'react-router-dom'
import { Home, Search, ShoppingBag, User } from 'lucide-react'

interface MobileBottomNavProps {
  activeSection: string;
}

const MobileBottomNav = ({ activeSection }: MobileBottomNavProps) => {
  const isActive = (path: string) => activeSection === path

  return (
    <nav className="mobile-bottom-nav">
      <Link to="/" className={`nav-item ${isActive('/') ? 'active' : ''}`}>
        <Home size={24} fill={isActive('/') ? '#e4e6ea' : 'none'} />
      </Link>
      
      <Link to="/logs" className={`nav-item ${isActive('/logs') ? 'active' : ''}`}>
        <img 
          src="https://img.icons8.com/?size=100&id=k5pVSc4bNn5h&format=png&color=b0b3b8" 
          alt="Logs"
          className={`nav-icon ${isActive('/logs') ? 'active' : ''}`}
          width="24"
          height="24"
        />
      </Link>
      
      <Link to="/explore" className={`nav-item ${isActive('/explore') ? 'active' : ''}`}>
        <Search size={24} />
      </Link>
      
      <Link to="/insider" className={`nav-item ${isActive('/insider') ? 'active' : ''}`}>
        <ShoppingBag size={24} fill={isActive('/insider') ? '#e4e6ea' : 'none'} />
      </Link>
      
      <Link to="/entries" className={`nav-item ${isActive('/entries') ? 'active' : ''}`}>
        <User size={24} fill={isActive('/entries') ? '#e4e6ea' : 'none'} />
      </Link>
    </nav>
  )
}

export default MobileBottomNav