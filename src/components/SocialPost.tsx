import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Heart, MessageCircle, Share2, MapPin, MoreHorizontal, Send } from 'lucide-react'
import { TravelEntry, Comment } from '../types'

interface SocialPostProps {
  entry: TravelEntry;
}

const SocialPost = ({ entry }: SocialPostProps) => {
  const navigate = useNavigate()
  const [isLiked, setIsLiked] = useState(entry.isLiked || false)
  const [likes, setLikes] = useState(entry.likes)
  const [showComments, setShowComments] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [comments, setComments] = useState(entry.comments)

  const handlePostClick = () => {
    navigate(`/post/${entry.id}`)
  }

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsLiked(!isLiked)
    setLikes(isLiked ? likes - 1 : likes + 1)
  }

  const handleComment = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowComments(!showComments)
  }

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (navigator.share) {
      navigator.share({
        title: entry.title,
        text: entry.headline,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  const submitComment = () => {
    if (newComment.trim()) {
      const comment: Comment = {
        id: Date.now().toString(),
        author: {
          id: 'current-user',
          name: 'You',
          username: 'you',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face'
        },
        content: newComment,
        date: new Date().toISOString(),
        likes: 0
      }
      setComments([...comments, comment])
      setNewComment('')
    }
  }

  return (
    <article className="social-post" onClick={handlePostClick}>
      {/* Post Header */}
      <div className="post-header">
        <div className="author-info">
          <div className="avatar-container">
            <img 
              src={entry.author.avatar} 
              alt={entry.author.name}
              className="avatar"
            />
            <div className="online-indicator"></div>
          </div>
          <div className="author-details">
            <div className="author-name-row">
              <h4 className="author-name">{entry.author.name}</h4>
              <span className="verified-badge">✓</span>
            </div>
            <div className="post-meta">
              <div className="location-info">
                <MapPin size={12} />
                <span className="location-text">{entry.location}</span>
              </div>
              <span className="meta-separator">•</span>
              <span className="post-date">{new Date(entry.date).toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                year: 'numeric'
              })}</span>
            </div>
          </div>
        </div>
        <button className="more-btn" onClick={(e) => e.stopPropagation()}>
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Post Image */}
      <div className="post-image">
        <img src={entry.images[0]} alt={entry.title} />
        
        {/* Text Overlay */}
        <div className="image-overlay">
          <div className="overlay-content">
            <h3 className="overlay-title">{entry.title}</h3>
            <p className="overlay-description">{entry.headline}</p>
            <div className="overlay-tags">
              {entry.tags.map((tag) => (
                <span key={tag} className="overlay-tag">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button 
          className={`action-btn ${isLiked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          <Heart size={20} fill={isLiked ? '#ff3040' : 'none'} />
          <span>Like</span>
        </button>
        <button className="action-btn" onClick={handleComment}>
          <MessageCircle size={20} />
          <span>Comment</span>
        </button>
        <button className="action-btn" onClick={handleShare}>
          <Share2 size={20} />
          <span>Share</span>
        </button>
      </div>

      {/* Engagement Stats */}
      <div className="engagement-stats">
        <span>{likes} likes</span>
        <span>{comments.length} comments</span>
        <span>{entry.shares} shares</span>
      </div>

      {/* Post Content */}
      <div className="post-content">
        <h3 className="post-title">{entry.title}</h3>
        <p className="post-description">{entry.headline}</p>
        
        {/* Tags */}
        <div className="post-tags">
          {entry.tags.map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="comments-section">
          <div className="comment-input">
            <img 
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" 
              alt="Your avatar"
              className="comment-avatar"
            />
            <div className="input-container">
              <input
                type="text"
                placeholder="Write a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submitComment()}
              />
              <button onClick={submitComment} className="send-btn">
                <Send size={16} />
              </button>
            </div>
          </div>
          
          <div className="comments-list">
            {comments.map((comment) => (
              <div key={comment.id} className="comment">
                <img 
                  src={comment.author.avatar} 
                  alt={comment.author.name}
                  className="comment-avatar"
                />
                <div className="comment-content">
                  <div className="comment-header">
                    <span className="comment-author">{comment.author.name}</span>
                    <span className="comment-date">
                      {new Date(comment.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="comment-text">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}

export default SocialPost