import { useState, useMemo } from 'react'
import {
    Search,
    MapPin,
    Calendar,
    Users,
    Filter,
    Bed,
    Plane,
    UserCheck,
    Ticket,
    Shield,
    Award,
    Clock,
    Star,
    Heart,

    ChevronRight,
    Phone,
    Mail,
    Globe,
    CreditCard
} from 'lucide-react'
import type { SearchState, ServiceTab, Accommodation, TravelPackage, LocalGuide, Ticket as TicketType } from '../types/booking'
import { mockAccommodations, mockTravelPackages, mockLocalGuides, mockTickets } from '../data/mockData'

const TravelogueInsider = () => {
    // State management
    const [searchState, setSearchState] = useState<SearchState>({
        query: '',
        location: 'Goa, India',
        checkIn: '',
        checkOut: '',
        guests: 2
    })

    const [activeTab, setActiveTab] = useState<ServiceTab>('accommodations')
    const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all')
    const [favorites, setFavorites] = useState<Set<string>>(new Set())
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
    const [selectedService, setSelectedService] = useState<any>(null)

    // Popular destinations for location selector
    const popularDestinations = [
        'Goa, India',
        'Jaipur, Rajasthan',
        'Kerala, India',
        'Agra, Uttar Pradesh',
        'Manali, Himachal Pradesh',
        'Rishikesh, Uttarakhand',
        'Udaipur, Rajasthan',
        'Munnar, Kerala',
        'Darjeeling, West Bengal',
        'Andaman Islands'
    ]

    // Price range options
    const priceRanges = [
        { label: 'All', value: 'all' },
        { label: 'Budget', value: 'budget' },
        { label: 'Mid-range', value: 'mid' },
        { label: 'Luxury', value: 'luxury' }
    ]

    const handleSearchChange = (field: keyof SearchState, value: string | number) => {
        setSearchState(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handleTabChange = (tab: ServiceTab) => {
        setActiveTab(tab)
    }

    const handlePriceRangeChange = (range: string) => {
        setSelectedPriceRange(range)
    }

    const toggleFavorite = (serviceId: string) => {
        setFavorites(prev => {
            const newFavorites = new Set(prev)
            if (newFavorites.has(serviceId)) {
                newFavorites.delete(serviceId)
            } else {
                newFavorites.add(serviceId)
            }
            return newFavorites
        })
    }

    const handleBookService = (service: any) => {
        setSelectedService(service)
        setIsBookingModalOpen(true)
    }

    // Filter services based on search and price range
    const filteredServices = useMemo(() => {
        let services: any[] = []

        switch (activeTab) {
            case 'accommodations':
                services = mockAccommodations
                break
            case 'packages':
                services = mockTravelPackages
                break
            case 'guides':
                services = mockLocalGuides
                break
            case 'tickets':
                services = mockTickets
                break
        }

        return services.filter(service => {
            const matchesSearch = searchState.query === '' ||
                service.name.toLowerCase().includes(searchState.query.toLowerCase()) ||
                service.description.toLowerCase().includes(searchState.query.toLowerCase())

            const matchesLocation = service.location?.city?.toLowerCase().includes(searchState.location.split(',')[0].toLowerCase()) ?? true

            const matchesPriceRange = selectedPriceRange === 'all' ||
                (service.category && service.category === selectedPriceRange)

            return matchesSearch && matchesLocation && matchesPriceRange
        })
    }, [activeTab, searchState, selectedPriceRange])

    return (
        <div className="travelogue-insider">
            {/* Header Section */}
            <div className="insider-header">
                <div className="header-content">
                    <h1 className="page-title">Travelogue Insider</h1>
                    <p className="page-subtitle">Your gateway to authentic travel experiences</p>
                </div>

                {/* Search Section */}
                <div className="search-section">
                    <div className="search-container">
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            placeholder="Search accommodations, packages, guides..."
                            value={searchState.query}
                            onChange={(e) => handleSearchChange('query', e.target.value)}
                            className="search-input"
                        />
                    </div>

                    {/* Booking Controls */}
                    <div className="booking-controls">
                        <div className="control-group">
                            <MapPin size={16} />
                            <select
                                value={searchState.location}
                                onChange={(e) => handleSearchChange('location', e.target.value)}
                                className="location-select"
                            >
                                {popularDestinations.map((destination) => (
                                    <option key={destination} value={destination}>
                                        {destination}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="control-group">
                            <Calendar size={16} />
                            <input
                                type="date"
                                value={searchState.checkIn}
                                onChange={(e) => handleSearchChange('checkIn', e.target.value)}
                                className="date-input"
                                placeholder="Check-in"
                            />
                        </div>

                        <div className="control-group">
                            <Calendar size={16} />
                            <input
                                type="date"
                                value={searchState.checkOut}
                                onChange={(e) => handleSearchChange('checkOut', e.target.value)}
                                className="date-input"
                                placeholder="Check-out"
                            />
                        </div>

                        <div className="control-group">
                            <Users size={16} />
                            <select
                                value={searchState.guests}
                                onChange={(e) => handleSearchChange('guests', Number(e.target.value))}
                                className="guests-select"
                            >
                                <option value={1}>1 Guest</option>
                                <option value={2}>2 Guests</option>
                                <option value={3}>3 Guests</option>
                                <option value={4}>4 Guests</option>
                                <option value={5}>5+ Guests</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Service Tabs */}
            <div className="service-tabs">
                <button
                    className={`service-tab ${activeTab === 'accommodations' ? 'active' : ''}`}
                    onClick={() => handleTabChange('accommodations')}
                >
                    <Bed size={20} />
                    <span>Accommodations</span>
                </button>
                <button
                    className={`service-tab ${activeTab === 'packages' ? 'active' : ''}`}
                    onClick={() => handleTabChange('packages')}
                >
                    <Plane size={20} />
                    <span>Travel Packages</span>
                </button>
                <button
                    className={`service-tab ${activeTab === 'guides' ? 'active' : ''}`}
                    onClick={() => handleTabChange('guides')}
                >
                    <UserCheck size={20} />
                    <span>Local Guides</span>
                </button>
                <button
                    className={`service-tab ${activeTab === 'tickets' ? 'active' : ''}`}
                    onClick={() => handleTabChange('tickets')}
                >
                    <Ticket size={20} />
                    <span>Tickets & Passes</span>
                </button>
            </div>

            {/* Filters Section */}
            <div className="filters-section">
                <div className="filter-group">
                    <Filter size={16} />
                    <span>Price Range:</span>
                    <div className="price-filters">
                        {priceRanges.map((range) => (
                            <button
                                key={range.value}
                                className={`price-filter ${selectedPriceRange === range.value ? 'active' : ''}`}
                                onClick={() => handlePriceRangeChange(range.value)}
                            >
                                {range.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="tab-content">
                {filteredServices.length === 0 ? (
                    <div className="no-results">
                        <div className="no-results-card">
                            <h3>No results found</h3>
                            <p>Try adjusting your search criteria or filters</p>
                        </div>
                    </div>
                ) : (
                    <div className={`services-grid ${activeTab}-grid`}>
                        {filteredServices.map((service) => (
                            <div key={service.id}>
                                {activeTab === 'accommodations' && (
                                    <AccommodationCard
                                        accommodation={service as Accommodation}
                                        isFavorite={favorites.has(service.id)}
                                        onToggleFavorite={() => toggleFavorite(service.id)}
                                        onBook={() => handleBookService(service)}
                                    />
                                )}
                                {activeTab === 'packages' && (
                                    <PackageCard
                                        package={service as TravelPackage}
                                        isFavorite={favorites.has(service.id)}
                                        onToggleFavorite={() => toggleFavorite(service.id)}
                                        onBook={() => handleBookService(service)}
                                    />
                                )}
                                {activeTab === 'guides' && (
                                    <GuideCard
                                        guide={service as LocalGuide}
                                        isFavorite={favorites.has(service.id)}
                                        onToggleFavorite={() => toggleFavorite(service.id)}
                                        onBook={() => handleBookService(service)}
                                    />
                                )}
                                {activeTab === 'tickets' && (
                                    <TicketCard
                                        ticket={service as TicketType}
                                        isFavorite={favorites.has(service.id)}
                                        onToggleFavorite={() => toggleFavorite(service.id)}
                                        onBook={() => handleBookService(service)}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Booking Modal */}
            {isBookingModalOpen && selectedService && (
                <BookingModal
                    service={selectedService}
                    onClose={() => setIsBookingModalOpen(false)}
                    searchState={searchState}
                />
            )}

            {/* Trust & Security Section */}
            <div className="trust-section">
                <div className="trust-content">
                    <div className="trust-item">
                        <Shield size={24} />
                        <h3>Secure Booking</h3>
                        <p>Your payments are protected with bank-level security</p>
                    </div>
                    <div className="trust-item">
                        <Award size={24} />
                        <h3>Verified Partners</h3>
                        <p>All our partners are verified and highly rated</p>
                    </div>
                    <div className="trust-item">
                        <Clock size={24} />
                        <h3>24/7 Support</h3>
                        <p>Get help anytime with our round-the-clock support</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

// Accommodation Card Component
interface AccommodationCardProps {
    accommodation: Accommodation
    isFavorite: boolean
    onToggleFavorite: () => void
    onBook: () => void
}

const AccommodationCard = ({ accommodation, isFavorite, onToggleFavorite, onBook }: AccommodationCardProps) => {
    const discount = accommodation.originalPrice ?
        Math.round(((accommodation.originalPrice - accommodation.price) / accommodation.originalPrice) * 100) : 0

    return (
        <div className="accommodation-card">
            <div className="card-image-container">
                <img src={accommodation.images[0]} alt={accommodation.name} className="card-image" />
                {discount > 0 && (
                    <div className="discount-badge">{discount}% OFF</div>
                )}
                {accommodation.superhost && (
                    <div className="superhost-badge">
                        <Award size={12} />
                        Superhost
                    </div>
                )}
                <button
                    className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
                    onClick={onToggleFavorite}
                >
                    <Heart size={16} fill={isFavorite ? '#ef4444' : 'none'} />
                </button>
            </div>

            <div className="card-content">
                <div className="card-header">
                    <h3 className="accommodation-name">{accommodation.name}</h3>
                    <div className="rating">
                        <Star size={14} fill="#fbbf24" color="#fbbf24" />
                        <span>{accommodation.rating}</span>
                        <span className="reviews">({accommodation.reviewCount})</span>
                    </div>
                </div>

                <p className="accommodation-type">{accommodation.type} • {accommodation.location.city}</p>

                <div className="amenities">
                    {accommodation.amenities.slice(0, 4).map((amenity, index) => (
                        <span key={index} className="amenity-tag">{amenity}</span>
                    ))}
                    {accommodation.amenities.length > 4 && (
                        <span className="amenity-more">+{accommodation.amenities.length - 4} more</span>
                    )}
                </div>

                <div className="card-footer">
                    <div className="pricing">
                        <span className="current-price">₹{accommodation.price}</span>
                        {accommodation.originalPrice && accommodation.originalPrice > accommodation.price && (
                            <span className="original-price">₹{accommodation.originalPrice}</span>
                        )}
                        <span className="price-unit">/ night</span>
                    </div>

                    <div className="booking-actions">
                        {accommodation.instantBooking && (
                            <span className="instant-book">
                                <Shield size={12} />
                                Instant Book
                            </span>
                        )}
                        <button className="book-btn" onClick={onBook}>
                            Book Now
                            <ChevronRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

// Package Card Component
interface PackageCardProps {
    package: TravelPackage
    isFavorite: boolean
    onToggleFavorite: () => void
    onBook: () => void
}

const PackageCard = ({ package: pkg, isFavorite, onToggleFavorite, onBook }: PackageCardProps) => {
    const discount = pkg.originalPrice ?
        Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100) : 0

    return (
        <div className="package-card">
            <div className="card-image-container">
                <img src={pkg.images[0]} alt={pkg.name} className="card-image" />
                {discount > 0 && (
                    <div className="discount-badge">{discount}% OFF</div>
                )}
                <button
                    className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
                    onClick={onToggleFavorite}
                >
                    <Heart size={16} fill={isFavorite ? '#ef4444' : 'none'} />
                </button>
            </div>

            <div className="card-content">
                <div className="card-header">
                    <h3 className="package-name">{pkg.name}</h3>
                    <div className="rating">
                        <Star size={14} fill="#fbbf24" color="#fbbf24" />
                        <span>{pkg.rating}</span>
                        <span className="reviews">({pkg.reviewCount})</span>
                    </div>
                </div>

                <div className="package-details">
                    <div className="detail-item">
                        <Clock size={14} />
                        <span>{pkg.duration.days} Days / {pkg.duration.nights} Nights</span>
                    </div>
                    <div className="detail-item">
                        <Users size={14} />
                        <span>{pkg.groupSize.min}-{pkg.groupSize.max} people</span>
                    </div>
                </div>

                <div className="package-includes">
                    <h4>Includes:</h4>
                    <ul>
                        {pkg.inclusions.slice(0, 3).map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                        {pkg.inclusions.length > 3 && (
                            <li>+{pkg.inclusions.length - 3} more</li>
                        )}
                    </ul>
                </div>

                <div className="card-footer">
                    <div className="pricing">
                        <span className="current-price">₹{pkg.price}</span>
                        {pkg.originalPrice && pkg.originalPrice > pkg.price && (
                            <span className="original-price">₹{pkg.originalPrice}</span>
                        )}
                        <span className="price-unit">/ person</span>
                    </div>

                    <button className="book-btn" onClick={onBook}>
                        Book Package
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    )
}

// Guide Card Component
interface GuideCardProps {
    guide: LocalGuide
    isFavorite: boolean
    onToggleFavorite: () => void
    onBook: () => void
}

const GuideCard = ({ guide, isFavorite, onToggleFavorite, onBook }: GuideCardProps) => {
    return (
        <div className="guide-card">
            <div className="guide-header">
                <div className="guide-avatar">
                    <img src={guide.profileImage} alt={guide.name} className="avatar-image" />
                    {guide.verified && (
                        <div className="verified-badge">
                            <Shield size={12} />
                        </div>
                    )}
                </div>

                <div className="guide-info">
                    <h3 className="guide-name">{guide.name}</h3>
                    <p className="guide-specialty">{guide.specialties.join(', ')}</p>

                    <div className="guide-stats">
                        <div className="rating">
                            <Star size={14} fill="#fbbf24" color="#fbbf24" />
                            <span>{guide.rating}</span>
                            <span className="reviews">({guide.reviewCount})</span>
                        </div>
                        <div className="experience">
                            <Award size={14} />
                            <span>{guide.experience} years</span>
                        </div>
                    </div>
                </div>

                <div className="guide-pricing">
                    <span className="price">₹{guide.hourlyRate}</span>
                    <span className="price-unit">/ hour</span>
                </div>

                <button
                    className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
                    onClick={onToggleFavorite}
                >
                    <Heart size={16} fill={isFavorite ? '#ef4444' : 'none'} />
                </button>
            </div>

            <div className="guide-details">
                <div className="languages">
                    <Globe size={14} />
                    <span>Languages: {guide.languages.join(', ')}</span>
                </div>

                <div className="response-time">
                    <Clock size={14} />
                    <span>Responds {guide.responseTime}</span>
                </div>
            </div>

            <div className="guide-actions">
                <button className="contact-btn">
                    <Mail size={16} />
                    Message
                </button>
                <button className="call-btn">
                    <Phone size={16} />
                    Call
                </button>
                <button className="book-btn primary" onClick={onBook}>
                    Book Guide
                    <ChevronRight size={16} />
                </button>
            </div>
        </div>
    )
}

// Ticket Card Component
interface TicketCardProps {
    ticket: TicketType
    isFavorite: boolean
    onToggleFavorite: () => void
    onBook: () => void
}

const TicketCard = ({ ticket, isFavorite, onToggleFavorite, onBook }: TicketCardProps) => {
    const discount = ticket.originalPrice ?
        Math.round(((ticket.originalPrice - ticket.price) / ticket.originalPrice) * 100) : 0

    return (
        <div className="ticket-card">
            <div className="card-image-container">
                <img src={ticket.images[0]} alt={ticket.name} className="card-image" />
                {discount > 0 && (
                    <div className="discount-badge">{discount}% OFF</div>
                )}
                {ticket.deliveryMethod === 'digital' && (
                    <div className="instant-delivery-badge">
                        <Shield size={12} />
                        Instant Delivery
                    </div>
                )}
                <button
                    className={`favorite-btn ${isFavorite ? 'favorited' : ''}`}
                    onClick={onToggleFavorite}
                >
                    <Heart size={16} fill={isFavorite ? '#ef4444' : 'none'} />
                </button>
            </div>

            <div className="card-content">
                <div className="card-header">
                    <h3 className="ticket-name">{ticket.name}</h3>
                    <span className="ticket-type">{ticket.type}</span>
                </div>

                <div className="ticket-details">
                    <div className="detail-item">
                        <Clock size={14} />
                        <span>Valid for {ticket.validity.duration}</span>
                    </div>
                </div>

                <div className="ticket-includes">
                    <h4>Includes:</h4>
                    <ul>
                        {ticket.inclusions.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                </div>

                <div className="card-footer">
                    <div className="pricing">
                        <span className="current-price">₹{ticket.price}</span>
                        {ticket.originalPrice && ticket.originalPrice > ticket.price && (
                            <span className="original-price">₹{ticket.originalPrice}</span>
                        )}
                    </div>

                    <button className="book-btn" onClick={onBook}>
                        <CreditCard size={16} />
                        Buy Ticket
                    </button>
                </div>
            </div>
        </div>
    )
}

// Booking Modal Component
interface BookingModalProps {
    service: any
    onClose: () => void
    searchState: SearchState
}

const BookingModal = ({ service, onClose, searchState }: BookingModalProps) => {
    const [bookingStep, setBookingStep] = useState<'details' | 'payment' | 'confirmation'>('details')
    const [guestInfo, setGuestInfo] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
    })

    const handleBookingSubmit = () => {
        setBookingStep('payment')
    }

    const handlePaymentSubmit = () => {
        setBookingStep('confirmation')
    }

    return (
        <div className="booking-modal-overlay" onClick={onClose}>
            <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Book {service.name}</h2>
                    <button className="close-btn" onClick={onClose}>×</button>
                </div>

                <div className="modal-content">
                    {bookingStep === 'details' && (
                        <div className="booking-details">
                            <div className="service-summary">
                                <img src={service.images[0]} alt={service.name} className="service-image" />
                                <div className="service-info">
                                    <h3>{service.name}</h3>
                                    <p className="service-price">₹{service.price} {service.hourlyRate ? '/ hour' : '/ night'}</p>
                                </div>
                            </div>

                            <div className="booking-form">
                                <h4>Guest Information</h4>
                                <div className="form-grid">
                                    <input
                                        type="text"
                                        placeholder="First Name"
                                        value={guestInfo.firstName}
                                        onChange={(e) => setGuestInfo(prev => ({ ...prev, firstName: e.target.value }))}
                                        className="form-input"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Last Name"
                                        value={guestInfo.lastName}
                                        onChange={(e) => setGuestInfo(prev => ({ ...prev, lastName: e.target.value }))}
                                        className="form-input"
                                    />
                                    <input
                                        type="email"
                                        placeholder="Email"
                                        value={guestInfo.email}
                                        onChange={(e) => setGuestInfo(prev => ({ ...prev, email: e.target.value }))}
                                        className="form-input"
                                    />
                                    <input
                                        type="tel"
                                        placeholder="Phone"
                                        value={guestInfo.phone}
                                        onChange={(e) => setGuestInfo(prev => ({ ...prev, phone: e.target.value }))}
                                        className="form-input"
                                    />
                                </div>

                                {searchState.checkIn && searchState.checkOut && (
                                    <div className="booking-dates">
                                        <h4>Booking Details</h4>
                                        <p>Check-in: {searchState.checkIn}</p>
                                        <p>Check-out: {searchState.checkOut}</p>
                                        <p>Guests: {searchState.guests}</p>
                                    </div>
                                )}
                            </div>

                            <button className="continue-btn" onClick={handleBookingSubmit}>
                                Continue to Payment
                            </button>
                        </div>
                    )}

                    {bookingStep === 'payment' && (
                        <div className="payment-section">
                            <h4>Payment Information</h4>
                            <div className="payment-form">
                                <input type="text" placeholder="Card Number" className="form-input" />
                                <div className="form-row">
                                    <input type="text" placeholder="MM/YY" className="form-input" />
                                    <input type="text" placeholder="CVC" className="form-input" />
                                </div>
                                <input type="text" placeholder="Cardholder Name" className="form-input" />
                            </div>

                            <div className="payment-summary">
                                <div className="summary-row">
                                    <span>Service Price:</span>
                                    <span>₹{service.price}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Service Fee:</span>
                                    <span>₹150</span>
                                </div>
                                <div className="summary-row total">
                                    <span>Total:</span>
                                    <span>₹{service.price + 150}</span>
                                </div>
                            </div>

                            <button className="pay-btn" onClick={handlePaymentSubmit}>
                                Complete Booking
                            </button>
                        </div>
                    )}

                    {bookingStep === 'confirmation' && (
                        <div className="confirmation-section">
                            <div className="success-icon">✓</div>
                            <h3>Booking Confirmed!</h3>
                            <p>Your booking for {service.name} has been confirmed.</p>
                            <p>Confirmation details have been sent to your email.</p>

                            <button className="done-btn" onClick={onClose}>
                                Done
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default TravelogueInsider