import { useState } from 'react'
import { 
  Heart, 
  MessageCircle, 
  UserPlus, 
  MapPin, 
  Calendar,
  Bell,
  Check,
  X,
  MoreHorizontal,
  Star,
  Plane,
  Hotel,
  UserCheck
} from 'lucide-react'

interface Notification {
  id: string
  type: 'like' | 'comment' | 'follow' | 'booking' | 'message' | 'review' | 'system'
  title: string
  message: string
  avatar: string
  time: string
  read: boolean
  actionable?: boolean
  postImage?: string
  serviceType?: 'accommodation' | 'guide' | 'package' | 'ticket'
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'like',
    title: 'Priya Sharma liked your post',
    message: 'Sunrise at Tiger\'s Nest - Ranthambore Safari',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
    time: '2 minutes ago',
    read: false,
    postImage: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=60&h=60&fit=crop'
  },
  {
    id: '2',
    type: 'booking',
    title: 'Booking Confirmed',
    message: 'Your booking at Heritage Haveli Jaipur has been confirmed for Jan 25-27',
    avatar: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=40&h=40&fit=crop',
    time: '1 hour ago',
    read: false,
    serviceType: 'accommodation'
  },
  {
    id: '3',
    type: 'follow',
    title: 'Vikram Singh started following you',
    message: 'Desert guide and royal history expert',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
    time: '3 hours ago',
    read: false,
    actionable: true
  },
  {
    id: '4',
    type: 'comment',
    title: 'Meera Nair commented on your post',
    message: 'Amazing backwater experience! Which houseboat did you use?',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
    time: '5 hours ago',
    read: true,
    postImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=60&h=60&fit=crop'
  },
  {
    id: '5',
    type: 'message',
    title: 'Rajesh Kumar sent you a message',
    message: 'Hi! I can help you with photography tips for your Agra visit...',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
    time: '1 day ago',
    read: true,
    serviceType: 'guide'
  },
  {
    id: '6',
    type: 'review',
    title: 'Please review your stay',
    message: 'How was your experience at Backwater Villa Kerala?',
    avatar: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=40&h=40&fit=crop',
    time: '2 days ago',
    read: true,
    serviceType: 'accommodation'
  },
  {
    id: '7',
    type: 'system',
    title: 'New travel package available',
    message: 'Himalayan Adventure Trek - Special discount for early birds!',
    avatar: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=40&h=40&fit=crop',
    time: '3 days ago',
    read: true,
    serviceType: 'package'
  }
]

const Notifications = () => {
  const [notifications, setNotifications] = useState(mockNotifications)
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    )
  }

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'like': return <Heart size={16} fill="#ff3040" color="#ff3040" />
      case 'comment': return <MessageCircle size={16} color="#4f9eff" />
      case 'follow': return <UserPlus size={16} color="#00d26a" />
      case 'booking': return <Calendar size={16} color="#fbbf24" />
      case 'message': return <MessageCircle size={16} color="#8b5cf6" />
      case 'review': return <Star size={16} color="#f59e0b" />
      case 'system': return <Bell size={16} color="#6b7280" />
      default: return <Bell size={16} color="#6b7280" />
    }
  }

  const getServiceIcon = (serviceType?: string) => {
    switch (serviceType) {
      case 'accommodation': return <Hotel size={12} />
      case 'guide': return <UserCheck size={12} />
      case 'package': return <Plane size={12} />
      case 'ticket': return <MapPin size={12} />
      default: return null
    }
  }

  const filteredNotifications = filter === 'all' 
    ? notifications 
    : notifications.filter(notif => !notif.read)

  const unreadCount = notifications.filter(notif => !notif.read).length

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <div className="header-content">
          <h1>Notifications</h1>
          {unreadCount > 0 && (
            <span className="unread-badge">{unreadCount}</span>
          )}
        </div>
        
        <div className="header-actions">
          <div className="filter-tabs">
            <button 
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`filter-tab ${filter === 'unread' ? 'active' : ''}`}
              onClick={() => setFilter('unread')}
            >
              Unread ({unreadCount})
            </button>
          </div>
          
          {unreadCount > 0 && (
            <button className="mark-all-read" onClick={markAllAsRead}>
              <Check size={16} />
              Mark all read
            </button>
          )}
        </div>
      </div>

      <div className="notifications-list">
        {filteredNotifications.length === 0 ? (
          <div className="empty-state">
            <Bell size={48} color="#6b7280" />
            <h3>No notifications</h3>
            <p>You're all caught up! Check back later for updates.</p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div 
              key={notification.id} 
              className={`notification-item ${!notification.read ? 'unread' : ''}`}
              onClick={() => markAsRead(notification.id)}
            >
              <div className="notification-avatar">
                <img src={notification.avatar} alt="" />
                <div className="notification-type-icon">
                  {getNotificationIcon(notification.type)}
                </div>
              </div>

              <div className="notification-content">
                <div className="notification-header">
                  <h4 className="notification-title">{notification.title}</h4>
                  <div className="notification-meta">
                    {notification.serviceType && (
                      <span className="service-type">
                        {getServiceIcon(notification.serviceType)}
                      </span>
                    )}
                    <span className="notification-time">{notification.time}</span>
                  </div>
                </div>
                
                <p className="notification-message">{notification.message}</p>
                
                {notification.actionable && (
                  <div className="notification-actions">
                    <button className="action-btn primary">Follow Back</button>
                    <button className="action-btn secondary">View Profile</button>
                  </div>
                )}
              </div>

              {notification.postImage && (
                <div className="notification-image">
                  <img src={notification.postImage} alt="" />
                </div>
              )}

              <div className="notification-controls">
                <button 
                  className="control-btn"
                  onClick={(e) => {
                    e.stopPropagation()
                    deleteNotification(notification.id)
                  }}
                >
                  <X size={16} />
                </button>
                <button className="control-btn">
                  <MoreHorizontal size={16} />
                </button>
              </div>

              {!notification.read && <div className="unread-indicator"></div>}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Notifications