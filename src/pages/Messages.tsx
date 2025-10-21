import { useState } from 'react'
import { 
  Search, 
  Send, 
  Phone, 
  Video, 
  MoreHorizontal, 
  ArrowLeft,
  Paperclip,
  Smile,
  MapPin,
  Star,
  Users,
  Hotel,
  UserCheck,
  Plane
} from 'lucide-react'

interface Message {
  id: string
  senderId: string
  content: string
  timestamp: string
  type: 'text' | 'image' | 'booking' | 'location'
  imageUrl?: string
  bookingData?: any
}

interface Chat {
  id: string
  name: string
  avatar: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  online: boolean
  type: 'user' | 'guide' | 'hotel' | 'service'
  serviceType?: string
  rating?: number
  location?: string
  verified?: boolean
}

const mockChats: Chat[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face',
    lastMessage: 'I can help you with the best photography spots at Taj Mahal',
    lastMessageTime: '2m',
    unreadCount: 2,
    online: true,
    type: 'guide',
    serviceType: 'Photography Guide',
    rating: 4.9,
    location: 'Agra',
    verified: true
  },
  {
    id: '2',
    name: 'Heritage Haveli Jaipur',
    avatar: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=50&h=50&fit=crop',
    lastMessage: 'Your booking confirmation for Jan 25-27 is ready',
    lastMessageTime: '1h',
    unreadCount: 0,
    online: false,
    type: 'hotel',
    serviceType: 'Luxury Hotel',
    rating: 4.8,
    location: 'Jaipur',
    verified: true
  },
  {
    id: '3',
    name: 'Priya Sharma',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face',
    lastMessage: 'That Ranthambore safari looks amazing! 🐅',
    lastMessageTime: '3h',
    unreadCount: 1,
    online: true,
    type: 'user',
    location: 'Mumbai'
  },
  {
    id: '4',
    name: 'Vikram Singh',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face',
    lastMessage: 'Desert safari booking available for next week',
    lastMessageTime: '1d',
    unreadCount: 0,
    online: false,
    type: 'guide',
    serviceType: 'Desert Guide',
    rating: 4.7,
    location: 'Jaisalmer',
    verified: true
  },
  {
    id: '5',
    name: 'Kerala Backwater Tours',
    avatar: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=50&h=50&fit=crop',
    lastMessage: 'Thank you for choosing our houseboat experience',
    lastMessageTime: '2d',
    unreadCount: 0,
    online: true,
    type: 'service',
    serviceType: 'Tour Operator',
    rating: 4.6,
    location: 'Alleppey',
    verified: true
  }
]

const mockMessages: { [chatId: string]: Message[] } = {
  '1': [
    {
      id: '1',
      senderId: '1',
      content: 'Hi! I saw your interest in Agra photography tours. I can help you capture the best shots of Taj Mahal!',
      timestamp: '10:30 AM',
      type: 'text'
    },
    {
      id: '2',
      senderId: 'me',
      content: 'That sounds great! What time would be best for photography?',
      timestamp: '10:32 AM',
      type: 'text'
    },
    {
      id: '3',
      senderId: '1',
      content: 'Early morning around 6 AM gives the best light. I can also show you some secret spots for unique angles.',
      timestamp: '10:35 AM',
      type: 'text'
    },
    {
      id: '4',
      senderId: '1',
      content: 'I can help you with the best photography spots at Taj Mahal',
      timestamp: '10:40 AM',
      type: 'text'
    }
  ]
}

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [newMessage, setNewMessage] = useState('')
  const [messages, setMessages] = useState(mockMessages)

  const filteredChats = mockChats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.serviceType?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return

    const message: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      content: newMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: 'text'
    }

    setMessages(prev => ({
      ...prev,
      [selectedChat.id]: [...(prev[selectedChat.id] || []), message]
    }))

    setNewMessage('')
  }

  const getServiceIcon = (type: string) => {
    switch (type) {
      case 'guide': return <UserCheck size={12} />
      case 'hotel': return <Hotel size={12} />
      case 'service': return <Plane size={12} />
      default: return <Users size={12} />
    }
  }

  const getServiceColor = (type: string) => {
    switch (type) {
      case 'guide': return '#4f9eff'
      case 'hotel': return '#f59e0b'
      case 'service': return '#8b5cf6'
      default: return '#6b7280'
    }
  }

  return (
    <div className="messages-page">
      {/* Chat List */}
      <div className={`chat-list ${selectedChat ? 'hidden-mobile' : ''}`}>
        <div className="chat-list-header">
          <h1>Messages</h1>
          <div className="search-container">
            <Search size={16} />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="chats-container">
          {filteredChats.map((chat) => (
            <div
              key={chat.id}
              className={`chat-item ${selectedChat?.id === chat.id ? 'active' : ''}`}
              onClick={() => setSelectedChat(chat)}
            >
              <div className="chat-avatar">
                <img src={chat.avatar} alt={chat.name} />
                {chat.online && <div className="online-indicator"></div>}
                <div 
                  className="service-type-badge"
                  style={{ backgroundColor: getServiceColor(chat.type) }}
                >
                  {getServiceIcon(chat.type)}
                </div>
              </div>

              <div className="chat-info">
                <div className="chat-header">
                  <h4 className="chat-name">
                    {chat.name}
                    {chat.verified && <span className="verified-badge">✓</span>}
                  </h4>
                  <span className="chat-time">{chat.lastMessageTime}</span>
                </div>

                <div className="chat-preview">
                  <p className="last-message">{chat.lastMessage}</p>
                  {chat.unreadCount > 0 && (
                    <span className="unread-count">{chat.unreadCount}</span>
                  )}
                </div>

                {(chat.type !== 'user') && (
                  <div className="service-info">
                    <span className="service-type">{chat.serviceType}</span>
                    {chat.rating && (
                      <div className="rating">
                        <Star size={10} fill="#fbbf24" color="#fbbf24" />
                        <span>{chat.rating}</span>
                      </div>
                    )}
                    {chat.location && (
                      <div className="location">
                        <MapPin size={10} />
                        <span>{chat.location}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Window */}
      <div className={`chat-window ${selectedChat ? 'active' : ''}`}>
        {selectedChat ? (
          <>
            {/* Chat Header */}
            <div className="chat-window-header">
              <button 
                className="back-btn mobile-only"
                onClick={() => setSelectedChat(null)}
              >
                <ArrowLeft size={20} />
              </button>

              <div className="chat-user-info">
                <div className="chat-avatar">
                  <img src={selectedChat.avatar} alt={selectedChat.name} />
                  {selectedChat.online && <div className="online-indicator"></div>}
                </div>
                <div className="user-details">
                  <h3 className="user-name">
                    {selectedChat.name}
                    {selectedChat.verified && <span className="verified-badge">✓</span>}
                  </h3>
                  <p className="user-status">
                    {selectedChat.online ? 'Online' : 'Last seen recently'}
                    {selectedChat.serviceType && ` • ${selectedChat.serviceType}`}
                  </p>
                </div>
              </div>

              <div className="chat-actions">
                <button className="action-btn">
                  <Phone size={18} />
                </button>
                <button className="action-btn">
                  <Video size={18} />
                </button>
                <button className="action-btn">
                  <MoreHorizontal size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="messages-container">
              {(messages[selectedChat.id] || []).map((message) => (
                <div
                  key={message.id}
                  className={`message ${message.senderId === 'me' ? 'sent' : 'received'}`}
                >
                  {message.senderId !== 'me' && (
                    <img src={selectedChat.avatar} alt="" className="message-avatar" />
                  )}
                  <div className="message-content">
                    <p>{message.content}</p>
                    <span className="message-time">{message.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="message-input-container">
              <button className="attachment-btn">
                <Paperclip size={18} />
              </button>
              
              <div className="message-input">
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                />
                <button className="emoji-btn">
                  <Smile size={18} />
                </button>
              </div>

              <button 
                className="send-btn"
                onClick={sendMessage}
                disabled={!newMessage.trim()}
              >
                <Send size={18} />
              </button>
            </div>
          </>
        ) : (
          <div className="no-chat-selected">
            <div className="empty-state">
              <div className="empty-icon">💬</div>
              <h3>Select a conversation</h3>
              <p>Choose from your existing conversations or start a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Messages