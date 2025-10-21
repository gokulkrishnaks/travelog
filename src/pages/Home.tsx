import { Link } from 'react-router-dom'
import { Plus, Star, MapPin, Users, Clock, ChevronRight } from 'lucide-react'
import SocialPost from '../components/SocialPost'
import { mockTravelPosts, mockAccommodations, mockTravelPackages, mockLocalGuides, mockTickets } from '../data/mockData'

const Home = () => {
  // Get random suggestions from insider data
  const getRandomSuggestions = () => {
    const allServices = [
      ...mockAccommodations.slice(0, 3),
      ...mockTravelPackages.slice(0, 2),
      ...mockLocalGuides.slice(0, 2),
      ...mockTickets.slice(0, 3)
    ]
    return allServices.sort(() => Math.random() - 0.5).slice(0, 4)
  }

  const suggestions = getRandomSuggestions()

  const renderSuggestionCard = (service: any) => {
    const isAccommodation = mockAccommodations.some(acc => acc.id === service.id)
    const isPackage = mockTravelPackages.some(pkg => pkg.id === service.id)
    const isGuide = mockLocalGuides.some(guide => guide.id === service.id)
    const isTicket = mockTickets.some(ticket => ticket.id === service.id)

    let serviceType = ''
    let priceUnit = ''
    let icon = '🏨'

    if (isAccommodation) {
      serviceType = 'Stay'
      priceUnit = '/night'
      icon = '🏨'
    } else if (isPackage) {
      serviceType = 'Package'
      priceUnit = '/person'
      icon = '✈️'
    } else if (isGuide) {
      serviceType = 'Guide'
      priceUnit = '/hour'
      icon = '👨‍🏫'
    } else if (isTicket) {
      serviceType = 'Experience'
      priceUnit = ''
      icon = '🎫'
    }

    return (
      <div key={service.id} className="suggestion-card">
        <div className="suggestion-image">
          <img src={service.images?.[0] || service.profileImage} alt={service.name} />
          <div className="suggestion-type">
            <span className="type-icon">{icon}</span>
            <span className="type-text">{serviceType}</span>
          </div>
        </div>
        
        <div className="suggestion-content">
          <div className="suggestion-header">
            <h4 className="suggestion-title">{service.name}</h4>
            <div className="suggestion-rating">
              <Star size={12} fill="#fbbf24" color="#fbbf24" />
              <span>{service.rating}</span>
            </div>
          </div>
          
          <div className="suggestion-location">
            <MapPin size={12} />
            <span>{service.location?.city || service.destinations?.[0] || 'India'}</span>
          </div>
          
          <div className="suggestion-details">
            {isPackage && (
              <div className="detail-item">
                <Clock size={12} />
                <span>{service.duration?.days}D/{service.duration?.nights}N</span>
              </div>
            )}
            {isGuide && (
              <div className="detail-item">
                <Users size={12} />
                <span>{service.experience} years exp</span>
              </div>
            )}
            {(isAccommodation || isTicket) && (
              <div className="detail-item">
                <Users size={12} />
                <span>{service.reviewCount} reviews</span>
              </div>
            )}
          </div>
          
          <div className="suggestion-footer">
            <div className="suggestion-price">
              <span className="price">₹{service.price || service.hourlyRate}</span>
              <span className="price-unit">{priceUnit}</span>
            </div>
            <Link to="/insider" className="suggestion-cta">
              <span>Book</span>
              <ChevronRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="home-container">
      <div className="social-feed">
        {mockTravelPosts.length > 0 ? (
          mockTravelPosts.map((post, index) => (
            <div key={post.id}>
              <SocialPost entry={post} />
              
              {/* Insert suggestions after every 2nd post */}
              {(index + 1) % 2 === 0 && index < mockTravelPosts.length - 1 && (
                <div className="suggestions-section">
                  <div className="suggestions-header">
                    <h3>Suggested for you</h3>
                    <Link to="/insider" className="see-all-link">See all</Link>
                  </div>
                  <div className="suggestions-grid">
                    {suggestions.slice(index === 1 ? 0 : 2, index === 1 ? 2 : 4).map((service) => 
                      renderSuggestionCard(service)
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="card text-center" style={{
            padding: '80px 20px',
            color: '#b0b3b8',
            margin: '0 4px'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '24px' }}>✈️</div>
            <h2 className="mb-4" style={{ color: '#e4e6ea' }}>No travel posts yet</h2>
            <p>Start documenting your adventures by adding your first travel story!</p>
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

export default Home