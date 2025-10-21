import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Heart, MessageCircle, Share2, MapPin, ArrowLeft, Send } from 'lucide-react'
import { TravelEntry, Comment } from '../types'
import { mockTravelPosts } from '../data/mockData'

const PostDetail = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [entry, setEntry] = useState<TravelEntry | null>(null)
  const [isLiked, setIsLiked] = useState(false)
  const [likes, setLikes] = useState(0)
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState('')
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const foundEntry = mockTravelPosts.find(e => e.id === id)
    if (foundEntry) {
      setEntry(foundEntry)
      setIsLiked(foundEntry.isLiked || false)
      setLikes(foundEntry.likes)
      setComments(foundEntry.comments)
    }
  }, [id])

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes(isLiked ? likes - 1 : likes + 1)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: entry?.title,
        text: entry?.headline,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  const handleBack = () => {
    setIsExiting(true)
    setTimeout(() => {
      navigate(-1)
    }, 300) // Match animation duration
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

  if (!entry) {
    return (
      <div className="post-detail-loading">
        <div>Post not found</div>
        <button onClick={() => navigate('/')} className="btn btn-primary">
          Go Back Home
        </button>
      </div>
    )
  }

  return (
    <div className={`post-detail-container ${isExiting ? 'exiting' : ''}`}>
      <div className="post-detail">
        {/* Header with back button */}
        <div className="post-detail-header">
          <button onClick={handleBack} className="back-btn">
            <ArrowLeft size={24} />
          </button>
          <div className="author-info">
            <img src={entry.author.avatar} alt={entry.author.name} className="author-avatar" />
            <h4 className="author-name">{entry.author.name}</h4>
          </div>
        </div>

        {/* Main image with title and headline overlay */}
        <div className="post-detail-image">
          <img src={entry.images[0]} alt={entry.title} />
          {/* Title, location and headline overlay on image */}
          <div className="image-content-overlay">
            <h1 className="image-title">{entry.title}</h1>
            <div className="image-location">
              <MapPin size={16} />
              <span>{entry.location}</span>
            </div>
            <p className="image-headline">{entry.headline}</p>
          </div>
        </div>

        {/* Content section */}
        <div className="post-detail-content">
          {/* Story and tags */}
          <div className="post-story">
            <p className="story-text">{entry.story}</p>
          </div>
          
          <div className="post-tags">
            {entry.tags.map((tag) => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>

          {/* Action buttons - moved after story */}
          <div className="post-actions">
            <button 
              className={`action-btn ${isLiked ? 'liked' : ''}`}
              onClick={handleLike}
            >
              <Heart size={24} fill={isLiked ? '#ff3040' : 'none'} />
            </button>
            <button className="action-btn">
              <MessageCircle size={24} />
            </button>
            <button className="action-btn" onClick={handleShare}>
              <Share2 size={24} />
            </button>
          </div>

          {/* Engagement stats */}
          <div className="engagement-info">
            <p className="likes-count">{likes} likes</p>
            <p className="post-date">{new Date(entry.date).toLocaleDateString()}</p>
          </div>

          {/* Comments section */}
          <div className="comments-section">
            <h3 className="comments-title">Comments ({comments.length})</h3>
            
            {/* Comment input */}
            <div className="comment-input">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" 
                alt="Your avatar"
                className="comment-avatar"
              />
              <div className="input-container">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && submitComment()}
                />
                <button onClick={submitComment} className="send-btn">
                  <Send size={16} />
                </button>
              </div>
            </div>

            {/* Comments list */}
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
        </div>
      </div>
    </div>
  )
}

export default PostDetail