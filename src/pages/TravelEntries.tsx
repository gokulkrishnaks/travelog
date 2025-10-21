import { useState } from 'react'
import { 
  Grid, 
  Bookmark, 
  MapPin, 
  Calendar,
  Users,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Plus
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { useProfile, usePosts, useHighlights } from '../hooks/useDatabase'
import '../styles/profile.css'





const TravelEntries = () => {
  const [activeTab, setActiveTab] = useState<'posts' | 'saved'>('posts')
  const [isFollowing, setIsFollowing] = useState(false)
  
  const { profile, loading: profileLoading } = useProfile()
  const { posts } = usePosts()
  const { highlights } = useHighlights()



  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M'
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K'
    }
    return num.toString()
  }

  // Convert posts to grid format
  const travelPosts = posts.map(post => ({
    id: post.id?.toString() || '0',
    image: post.images[0] || '',
    likes: post.likes,
    comments: post.comments.length,
    location: post.location,
    type: 'photo' as const
  }))

  if (profileLoading) {
    return (
      <div className="profile-page">
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '200px',
          color: '#b0b3b8'
        }}>
          Loading profile...
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="profile-page">
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '200px',
          color: '#ff4757'
        }}>
          Profile not found
        </div>
      </div>
    )
  }

  return (
    <div className="profile-page">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-top">
          <div className="profile-avatar-section">
            <div className="profile-avatar" style={{
              position: 'relative',
              width: '90px',
              height: '90px',
              backgroundColor: '#333',
              borderRadius: '50%',
              overflow: 'hidden'
            }}>
              <img 
                src={profile.avatar} 
                alt={profile.name}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid #667eea'
                }}
                onError={(e) => {
                  console.error('Failed to load profile image:', profile.avatar)
                  // Try a different fallback image
                  e.currentTarget.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjNjY3ZWVhIi8+CjxjaXJjbGUgY3g9Ijc1IiBjeT0iNjAiIHI9IjI1IiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMzAgMTIwYzAtMjUgMjAtNDUgNDUtNDVzNDUgMjAgNDUgNDV2MzBIMzB2LTMweiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+'
                }}
                onLoad={() => console.log('Profile image loaded successfully')}
              />
              {profile.verified && (
                <div className="verified-badge" style={{
                  position: 'absolute',
                  bottom: '2px',
                  right: '2px',
                  width: '24px',
                  height: '24px',
                  background: '#667eea',
                  border: '2px solid #242526',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white'
                }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
              )}
            </div>
          </div>
          
          <div className="profile-stats">
            <div className="stat-item">
              <span className="stat-number">{formatNumber(posts.length)}</span>
              <span className="stat-label">posts</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{formatNumber(profile.followers)}</span>
              <span className="stat-label">followers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{formatNumber(profile.following)}</span>
              <span className="stat-label">following</span>
            </div>
          </div>
        </div>

        <div className="profile-info">
          <div className="profile-name-section">
            <h1 className="profile-name">{profile.name}</h1>
            <span className="profile-username">@{profile.username}</span>

          </div>
          
          <div className="profile-bio">
            {profile.bio.split('\n').map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>
          
          {profile.website && (
            <div className="profile-website">
              <a href={`https://${profile.website}`} target="_blank" rel="noopener noreferrer">
                {profile.website}
              </a>
            </div>
          )}
          
          <div className="profile-joined">
            <Calendar size={14} />
            <span>Joined {profile.joinedDate}</span>
          </div>
        </div>

        <div className="profile-actions">
          <button 
            className={`follow-btn ${isFollowing ? 'following' : ''}`}
            onClick={() => setIsFollowing(!isFollowing)}
          >
            {isFollowing ? (
              <>
                <Users size={16} />
                Following
              </>
            ) : (
              <>
                <Plus size={16} />
                Follow
              </>
            )}
          </button>
          <button className="message-btn">
            <MessageCircle size={16} />
            Message
          </button>
          <button className="more-btn">
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* Travel Highlights */}
      <div className="travel-highlights">
        <div className="highlights-scroll">
          <div className="highlight-item add-highlight">
            <div className="highlight-cover">
              <Plus size={24} />
            </div>
            <span className="highlight-title">New</span>
          </div>
          {highlights.map((highlight) => (
            <div key={highlight.id} className="highlight-item">
              <div className="highlight-cover">
                <img src={highlight.cover} alt={highlight.title} />
                <div className="highlight-count">{highlight.photos.length}</div>
              </div>
              <span className="highlight-title">{highlight.title}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Content Tabs */}
      <div className="content-tabs">
        <button 
          className={`tab-btn ${activeTab === 'posts' ? 'active' : ''}`}
          onClick={() => setActiveTab('posts')}
        >
          <Grid size={16} />
          <span>Posts</span>
        </button>
        <button 
          className={`tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
          onClick={() => setActiveTab('saved')}
        >
          <Bookmark size={16} />
          <span>Saved</span>
        </button>
      </div>

      {/* Content Grid */}
      <div className="content-section">
        {activeTab === 'posts' && (
          <div className="posts-grid">
            {travelPosts.map((post) => (
              <div key={post.id} className="post-item">
                <div className="post-image-container">
                  <img src={post.image} alt={`Travel post ${post.id}`} />
                  <div className="post-overlay">
                    <div className="post-stats">
                      <div className="stat">
                        <Heart size={16} fill="white" />
                        <span>{formatNumber(post.likes)}</span>
                      </div>
                      <div className="stat">
                        <MessageCircle size={16} fill="white" />
                        <span>{post.comments}</span>
                      </div>
                    </div>
                  </div>
                  {post.location && (
                    <div className="post-location">
                      <MapPin size={12} />
                      <span>{post.location}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="saved-content">
            <div className="empty-state">
              <Bookmark size={48} />
              <h3>No saved posts yet</h3>
              <p>Save posts you want to see again by tapping the bookmark icon</p>
            </div>
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <Link to="/add" className="floating-action-btn" title="Create new post">
        <Plus size={24} />
      </Link>
    </div>
  )
}

export default TravelEntries