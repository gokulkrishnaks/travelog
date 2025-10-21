import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, MoreHorizontal, ArrowRight, Heart, MessageCircle, Share, Bookmark } from 'lucide-react'
import { TravelEntry } from '../types'
import Header from '../components/Header'
import { mockTravelPosts } from '../data/mockData'

// Use the mock travel posts directly
const reelsData: TravelEntry[] = mockTravelPosts

const Logs = () => {
  const navigate = useNavigate()
  const [currentReelIndex, setCurrentReelIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [slideDirection, setSlideDirection] = useState<'up' | 'down' | null>(null)
  const [nextReelIndex, setNextReelIndex] = useState<number | null>(null)
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set())
  const [savedPosts, setSavedPosts] = useState<Set<string>>(new Set())
  const containerRef = useRef<HTMLDivElement>(null)

  const currentReel = reelsData[currentReelIndex]

  // Social action handlers
  const handleLike = (e: React.MouseEvent, postId: string) => {
    e.stopPropagation()
    setLikedPosts(prev => {
      const newSet = new Set(prev)
      if (newSet.has(postId)) {
        newSet.delete(postId)
      } else {
        newSet.add(postId)
      }
      return newSet
    })
  }

  const handleSave = (e: React.MouseEvent, postId: string) => {
    e.stopPropagation()
    setSavedPosts(prev => {
      const newSet = new Set(prev)
      if (newSet.has(postId)) {
        newSet.delete(postId)
      } else {
        newSet.add(postId)
      }
      return newSet
    })
  }

  const handleComment = (e: React.MouseEvent, postId: string) => {
    e.stopPropagation()
    navigate(`/post/${postId}`)
  }

  const handleShare = (e: React.MouseEvent, postId: string) => {
    e.stopPropagation()
    if (navigator.share) {
      navigator.share({
        title: currentReel.title,
        text: currentReel.headline,
        url: `${window.location.origin}/post/${postId}`
      })
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(`${window.location.origin}/post/${postId}`)
    }
  }

  // Handle vertical scroll and touch for changing reels with smooth animation
  useEffect(() => {
    let startY = 0
    let startTime = 0

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault()
      
      if (isTransitioning) return
      
      if (e.deltaY > 0 && currentReelIndex < reelsData.length - 1) {
        // Scroll down - next reel
        setSlideDirection('up')
        setNextReelIndex(currentReelIndex + 1)
        setIsTransitioning(true)
        
        setTimeout(() => {
          setCurrentReelIndex(prev => prev + 1)
          setSlideDirection(null)
          setNextReelIndex(null)
          setIsTransitioning(false)
        }, 700)
      } else if (e.deltaY < 0 && currentReelIndex > 0) {
        // Scroll up - previous reel
        setSlideDirection('down')
        setNextReelIndex(currentReelIndex - 1)
        setIsTransitioning(true)
        
        setTimeout(() => {
          setCurrentReelIndex(prev => prev - 1)
          setSlideDirection(null)
          setNextReelIndex(null)
          setIsTransitioning(false)
        }, 700)
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY
      startTime = Date.now()
    }

    const handleTouchEnd = (e: TouchEvent) => {
      if (isTransitioning) return
      
      const endY = e.changedTouches[0].clientY
      const deltaY = startY - endY
      const deltaTime = Date.now() - startTime
      const velocity = Math.abs(deltaY) / deltaTime
      
      // Require minimum swipe distance and velocity
      if (Math.abs(deltaY) > 50 && velocity > 0.3) {
        if (deltaY > 0 && currentReelIndex < reelsData.length - 1) {
          // Swipe up - next reel
          setSlideDirection('up')
          setNextReelIndex(currentReelIndex + 1)
          setIsTransitioning(true)
          
          setTimeout(() => {
            setCurrentReelIndex(prev => prev + 1)
            setSlideDirection(null)
            setNextReelIndex(null)
            setIsTransitioning(false)
          }, 700)
        } else if (deltaY < 0 && currentReelIndex > 0) {
          // Swipe down - previous reel
          setSlideDirection('down')
          setNextReelIndex(currentReelIndex - 1)
          setIsTransitioning(true)
          
          setTimeout(() => {
            setCurrentReelIndex(prev => prev - 1)
            setSlideDirection(null)
            setNextReelIndex(null)
            setIsTransitioning(false)
          }, 700)
        }
      }
    }

    const container = containerRef.current
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false })
      container.addEventListener('touchstart', handleTouchStart, { passive: true })
      container.addEventListener('touchend', handleTouchEnd, { passive: true })
    }

    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel)
        container.removeEventListener('touchstart', handleTouchStart)
        container.removeEventListener('touchend', handleTouchEnd)
      }
    }
  }, [currentReelIndex, isTransitioning])







  const nextReel = nextReelIndex !== null ? reelsData[nextReelIndex] : null

  const renderReelContent = (reel: TravelEntry) => (
    <>
      {/* Fullscreen Background Image */}
      <div className="reel-background">
        <img 
          src={reel.images[0]} 
          alt={reel.title}
          className="reel-image"
        />
        {/* Dark Overlay */}
        <div className="reel-overlay" />
      </div>

      {/* Author Header - Positioned over image */}
      <div className="reel-header">
        <div className="author-profile">
          <img src={reel.author.avatar} alt={reel.author.name} className="author-avatar" />
          <div className="author-info">
            <span className="author-name">{reel.author.name}</span>
            <span className="author-username">@{reel.author.username}</span>
          </div>
          <button className="follow-button">Follow</button>
        </div>
        <button className="more-options">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Content Overlay - Positioned over image */}
      <div className="reel-content">
        <h1 className="reel-title">{reel.title}</h1>
        
        {/* Location Details */}
        <div className="reel-location">
          <MapPin size={16} />
          <span className="location-text">{reel.location}</span>
          <span className="location-date">• {new Date(reel.date).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
          })}</span>
        </div>
        
        <p className="reel-headline">
          {reel.headline}
        </p>

        {/* Action Button */}
        <button 
          className="reel-action-button"
          onClick={(e) => {
            e.stopPropagation()
            navigate(`/post/${reel.id}`)
          }}
        >
          <ArrowRight size={20} />
          <span>Read More</span>
        </button>
      </div>

      {/* Right-side Social Actions */}
      <div className="reel-social-actions">
        {/* Like Button with Count */}
        <div className="like-section">
          <button 
            className={`social-action-btn like-btn ${likedPosts.has(reel.id) ? 'liked' : ''}`}
            onClick={(e) => handleLike(e, reel.id)}
          >
            <Heart size={28} fill={likedPosts.has(reel.id) ? '#ff3040' : 'none'} />
          </button>
          <span className="likes-count">
            {reel.likes + (likedPosts.has(reel.id) ? 1 : 0)}
          </span>
        </div>
        
        {/* Comment Button with Count */}
        <div className="comment-section">
          <button 
            className="social-action-btn comment-btn"
            onClick={(e) => handleComment(e, reel.id)}
          >
            <MessageCircle size={28} />
          </button>
          <span className="comment-count">
            {reel.comments.length}
          </span>
        </div>
        
        {/* Share Button with Count */}
        <div className="share-section">
          <button 
            className="social-action-btn share-btn"
            onClick={(e) => handleShare(e, reel.id)}
          >
            <Share size={28} />
          </button>
          <span className="share-count">
            {reel.shares}
          </span>
        </div>

        {/* Save/Bookmark Button */}
        <div className="save-section">
          <button 
            className={`social-action-btn save-btn ${savedPosts.has(reel.id) ? 'saved' : ''}`}
            onClick={(e) => handleSave(e, reel.id)}
          >
            <Bookmark size={28} fill={savedPosts.has(reel.id) ? '#fff' : 'none'} />
          </button>
        </div>
      </div>


    </>
  )

  return (
    <div className="logs-page">
      {/* Fixed Header */}
      <Header />
      
      {/* Scrollable Logs Container */}
      <div ref={containerRef} className={`logs-container ${isTransitioning ? 'transitioning' : ''}`}>
        {/* Current Reel */}
        <div className={`reel-item current ${slideDirection ? `slide-${slideDirection}` : ''}`}>
          {renderReelContent(currentReel)}
        </div>

        {/* Next Reel (only visible during transition) */}
        {nextReel && isTransitioning && (
          <div className={`reel-item next ${slideDirection ? `enter-${slideDirection}` : ''}`}>
            {renderReelContent(nextReel)}
          </div>
        )}

        {/* Progress Indicator - Bottom of screen */}
        <div className="reel-progress">
          <div className="progress-dots">
            {reelsData.map((_, index) => (
              <div 
                key={index}
                className={`progress-dot ${index === currentReelIndex ? 'active' : ''}`}
              />
            ))}
          </div>
          <span className="progress-text">{currentReelIndex + 1} / {reelsData.length}</span>
        </div>
      </div>
    </div>
  )
}

export default Logs