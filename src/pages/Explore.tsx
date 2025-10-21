import { useState } from 'react'
import { Search, MapPin, Users, Navigation, Star, Camera, Utensils, Mountain, Compass } from 'lucide-react'

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLocation, setSelectedLocation] = useState<number | null>(null)
  const [mapView, setMapView] = useState<'nearby' | 'hidden-gems'>('nearby')
  const [userLocation, setUserLocation] = useState('Santorini, Greece')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  
  // Distance-based filtering: 2km (default) to 0.5km (detailed view)
  const [viewDistance, setViewDistance] = useState(2) // km - default state

  // All destinations and gems - more appear when zooming in
  const allDestinations = [
    // Close destinations (always visible)
    {
      id: 1,
      name: 'Secret Sunset Spot at Skaros Rock',
      category: 'viewpoint',
      distance: '0.8 km',
      distanceKm: 0.8,
      rating: 4.9,
      visitors: 23,
      description: 'Hidden viewpoint with no crowds, perfect for sunset photos',
      image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=300&h=200&fit=crop',

      tags: ['sunset', 'photography', 'quiet', 'romantic'],
      difficulty: 'easy'
    },
    {
      id: 5,
      name: 'Fisherman\'s Morning Market',
      category: 'activity',
      distance: '0.5 km',
      distanceKm: 0.5,
      rating: 4.5,
      visitors: 89,
      description: 'Early morning fish market where locals buy fresh catch',
      image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=300&h=200&fit=crop',

      tags: ['culture', 'morning', 'local-life', 'authentic'],
      difficulty: 'easy'
    },
    // Medium distance destinations
    {
      id: 2,
      name: 'Local Taverna "Mama\'s Kitchen"',
      category: 'food',
      distance: '1.2 km',
      distanceKm: 1.2,
      rating: 4.8,
      visitors: 67,
      description: 'Family-run taverna serving authentic Greek dishes, locals only',
      image: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?w=300&h=200&fit=crop',

      tags: ['authentic', 'local', 'traditional', 'affordable'],
      difficulty: 'easy'
    },
    {
      id: 4,
      name: 'Ancient Windmill Ruins',
      category: 'culture',
      distance: '1.5 km',
      distanceKm: 1.5,
      rating: 4.6,
      visitors: 34,
      description: 'Abandoned windmills with panoramic views, great for exploration',
      image: 'https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?w=300&h=200&fit=crop',

      tags: ['history', 'architecture', 'views', 'photography'],
      difficulty: 'easy'
    },
    // Far destinations
    {
      id: 3,
      name: 'Hidden Beach Cave',
      category: 'nature',
      distance: '2.1 km',
      distanceKm: 2.1,
      rating: 4.7,
      visitors: 12,
      description: 'Secret cave accessible only during low tide, crystal clear waters',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=300&h=200&fit=crop',

      tags: ['swimming', 'adventure', 'secluded', 'nature'],
      difficulty: 'moderate'
    },
    {
      id: 6,
      name: 'Hiking Trail to Monastery',
      category: 'adventure',
      distance: '3.2 km',
      distanceKm: 3.2,
      rating: 4.9,
      visitors: 15,
      description: 'Challenging hike to abandoned monastery with breathtaking views',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=300&h=200&fit=crop',

      tags: ['hiking', 'spiritual', 'challenging', 'views'],
      difficulty: 'hard'
    },
    // Very close destinations (only visible when zoomed in)
    {
      id: 7,
      name: 'Artisan Coffee Corner',
      category: 'food',
      distance: '0.3 km',
      distanceKm: 0.3,
      rating: 4.7,
      visitors: 156,
      description: 'Tiny coffee shop with the best espresso on the island',
      image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=300&h=200&fit=crop',

      tags: ['coffee', 'local', 'cozy', 'morning'],
      difficulty: 'easy'
    },
    {
      id: 8,
      name: 'Secret Garden Terrace',
      category: 'viewpoint',
      distance: '0.4 km',
      distanceKm: 0.4,
      rating: 4.8,
      visitors: 45,
      description: 'Hidden rooftop garden with panoramic sea views',
      image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop',

      tags: ['garden', 'views', 'peaceful', 'hidden'],
      difficulty: 'easy'
    },
    {
      id: 9,
      name: 'Local Pottery Workshop',
      category: 'activity',
      distance: '0.6 km',
      distanceKm: 0.6,
      rating: 4.6,
      visitors: 78,
      description: 'Traditional pottery making with local artisans',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop',

      tags: ['art', 'workshop', 'traditional', 'hands-on'],
      difficulty: 'easy'
    },
    {
      id: 10,
      name: 'Vintage Bookstore Cafe',
      category: 'culture',
      distance: '0.7 km',
      distanceKm: 0.7,
      rating: 4.5,
      visitors: 92,
      description: 'Charming bookstore with rare books and great tea',
      image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop',

      tags: ['books', 'cafe', 'vintage', 'quiet'],
      difficulty: 'easy'
    }
  ]

  // Filter destinations based on current view distance and search query
  const hiddenGems = allDestinations.filter(destination => {
    const matchesDistance = destination.distanceKm <= viewDistance * 1.2
    const matchesSearch = searchQuery === '' || 
      destination.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      destination.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      destination.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    return matchesDistance && matchesSearch
  })

  const categories = [
    { id: 'viewpoint', name: 'Viewpoints', icon: Camera, color: '#3b82f6' },
    { id: 'food', name: 'Local Food', icon: Utensils, color: '#ef4444' },
    { id: 'nature', name: 'Nature', icon: Mountain, color: '#22c55e' },
    { id: 'culture', name: 'Culture', icon: Star, color: '#f59e0b' },
    { id: 'activity', name: 'Activities', icon: Compass, color: '#8b5cf6' },
    { id: 'adventure', name: 'Adventure', icon: Navigation, color: '#06b6d4' }
  ]

  const trendingTags = [
    '#sunset', '#travel', '#photography', '#adventure', '#nature', '#wanderlust', 
    '#explore', '#vacation', '#backpacking', '#culture', '#food', '#architecture'
  ]

  // Function to select gem and sort it to the top
  const selectGem = (gemId: number) => {
    setSelectedLocation(gemId)
    
    setTimeout(() => {
      const gemElement = document.getElementById(`gem-${gemId}`)
      if (gemElement) {
        gemElement.classList.add('gem-highlighted')
        setTimeout(() => {
          gemElement.classList.remove('gem-highlighted')
        }, 2000)
      }
    }, 100)
  }

  return (
    <div className="explore-page">
      {/* Search Header */}
      <div className="explore-header">
        <div className="search-container">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search hidden gems, activities, or local spots..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {/* Location Detection Section */}
      <section className="explore-section">
        <div className="location-detector">
          <div className="current-location">
            <Navigation size={16} className="location-icon" />
            <span className="location-text">You're in: {userLocation}</span>
            <button className="detect-location-btn" onClick={() => {
              setUserLocation('Santorini, Greece')
            }}>
              Detect Location
            </button>
          </div>
        </div>
      </section>

      {/* View Controls and Category Filters */}
      <section className="explore-section">
        <div className="view-controls">
          <button 
            className={`view-control-btn ${mapView === 'nearby' ? 'active' : ''}`}
            onClick={() => {
              setMapView('nearby')
              setViewDistance(2) // Show nearby view
            }}
          >
            Nearby (2km)
          </button>
          <button 
            className={`view-control-btn ${mapView === 'hidden-gems' ? 'active' : ''}`}
            onClick={() => {
              setMapView('hidden-gems')
              setViewDistance(0.8) // Show detailed view for hidden gems
            }}
          >
            Hidden Gems
          </button>
        </div>
        
        {/* Category Filter */}
        <div className="category-filter">
          <button 
            className={`category-filter-btn ${selectedCategory === null ? 'active' : ''}`}
            onClick={() => setSelectedCategory(null)}
          >
            All
          </button>
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <button
                key={category.id}
                className={`category-filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
                style={{ borderColor: selectedCategory === category.id ? category.color : 'transparent' }}
              >
                <IconComponent size={16} style={{ color: category.color }} />
                {category.name}
              </button>
            )
          })}
        </div>
      </section>



      {/* Hidden Gems List */}
      <section className="explore-section">
        <div className="section-header">
          <Star size={20} />
          <h2>Hidden Gems Near You ({hiddenGems.length} found)</h2>
        </div>
        <div className="gems-list">
          {hiddenGems
            .filter(gem => selectedCategory === null || gem.category === selectedCategory)
            .sort((a, b) => {
              // If a gem is selected, put it at the top
              if (selectedLocation === a.id) return -1
              if (selectedLocation === b.id) return 1
              // Otherwise sort by distance
              return parseFloat(a.distance) - parseFloat(b.distance)
            })
            .map((gem) => {
              const category = categories.find(c => c.id === gem.category)
              const IconComponent = category?.icon || MapPin
              
              return (
                <div 
                  key={gem.id} 
                  id={`gem-${gem.id}`}
                  className={`gem-card ${selectedLocation === gem.id ? 'selected' : ''}`} 
                  onClick={() => selectGem(gem.id)}
                >
                  <img src={gem.image} alt={gem.name} className="gem-image" />
                  <div className="gem-content">
                    <div className="gem-header">
                      <div className="gem-title-section">
                        <div className="gem-category-icon" style={{ backgroundColor: category?.color }}>
                          <IconComponent size={16} />
                        </div>
                        <div>
                          <h3 className="gem-title">{gem.name}</h3>
                          <p className="gem-category">{category?.name}</p>
                        </div>
                      </div>
                      <div className="gem-meta">
                        <div className="gem-rating">
                          <Star size={14} fill="#fbbf24" color="#fbbf24" />
                          <span>{gem.rating}</span>
                        </div>
                        <span className="gem-distance">{gem.distance}</span>
                      </div>
                    </div>
                    <p className="gem-description">{gem.description}</p>
                    <div className="gem-footer">
                      <div className="gem-tags">
                        {gem.tags.slice(0, 3).map((tag, index) => (
                          <span key={index} className="gem-tag">#{tag}</span>
                        ))}
                      </div>
                      <div className="gem-stats">
                        <span className="visitor-count">{gem.visitors} visited</span>
                        <span className={`difficulty-badge difficulty-${gem.difficulty}`}>
                          {gem.difficulty}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
        </div>
      </section>

      {/* Trending Tags */}
      <section className="explore-section">
        <div className="section-header">
          <Users size={20} />
          <h2>Popular Tags</h2>
        </div>
        <div className="tags-container">
          {trendingTags.map((tag, index) => (
            <button key={index} className="tag-button">
              {tag}
            </button>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="explore-section">
        <div className="section-header">
          <h2>Explore Categories</h2>
        </div>
        <div className="categories-grid">
          <div className="category-card">
            <span className="category-emoji">🏔️</span>
            <span className="category-name">Mountains</span>
          </div>
          <div className="category-card">
            <span className="category-emoji">🏖️</span>
            <span className="category-name">Beaches</span>
          </div>
          <div className="category-card">
            <span className="category-emoji">🏛️</span>
            <span className="category-name">Culture</span>
          </div>
          <div className="category-card">
            <span className="category-emoji">🍜</span>
            <span className="category-name">Food</span>
          </div>
          <div className="category-card">
            <span className="category-emoji">🎨</span>
            <span className="category-name">Art</span>
          </div>
          <div className="category-card">
            <span className="category-emoji">🌃</span>
            <span className="category-name">Cities</span>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Explore