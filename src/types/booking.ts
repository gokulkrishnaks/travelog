// Core booking system types for Travelogue Insider Dashboard

export interface ServiceBase {
  id: string
  name: string
  description: string
  images: string[]
  rating: number
  reviewCount: number
  price: number
  originalPrice?: number
  currency: string
  availability: boolean
  instantBooking: boolean
  verified: boolean
  createdAt: string
  updatedAt: string
}

export interface Location {
  address: string
  city: string
  country: string
  coordinates: [number, number]
}

export interface TimeSlot {
  start: string
  end: string
  available: boolean
}

export interface ContactMethod {
  type: 'phone' | 'email' | 'whatsapp' | 'message'
  value: string
  preferred: boolean
}

// Accommodation Types
export interface RoomType {
  id: string
  name: string
  capacity: number
  beds: string
  size: string
  amenities: string[]
  price: number
}

export interface Accommodation extends ServiceBase {
  type: 'hotel' | 'resort' | 'villa' | 'apartment' | 'hostel' | 'guesthouse' | 'camp' | 'retreat' | 'bungalow'
  location: Location
  amenities: string[]
  roomTypes: RoomType[]
  policies: {
    checkIn: string
    checkOut: string
    cancellation: string
    petPolicy?: string
  }
  category: 'budget' | 'mid' | 'luxury'
  superhost?: boolean
}

// Travel Package Types
export interface ItineraryDay {
  day: number
  title: string
  activities: string[]
  meals: string[]
  accommodation?: string
}

export interface TravelPackage extends ServiceBase {
  duration: {
    days: number
    nights: number
  }
  groupSize: {
    min: number
    max: number
  }
  inclusions: string[]
  exclusions: string[]
  itinerary: ItineraryDay[]
  difficulty: 'easy' | 'moderate' | 'challenging' | 'hard'
  category: 'budget' | 'mid' | 'luxury'
  destinations: string[]
}

// Local Guide Types
export interface LocalGuide extends ServiceBase {
  specialties: string[]
  languages: string[]
  experience: number
  responseTime: string
  hourlyRate: number
  availableSlots: TimeSlot[]
  contactMethods: ContactMethod[]
  certifications: string[]
  location: Location
  profileImage: string
}

// Ticket Types
export interface Ticket extends ServiceBase {
  type: 'attraction' | 'museum' | 'activity' | 'transport' | 'experience' | 'adventure' | 'wildlife' | 'spiritual' | 'heritage' | 'city'
  validity: {
    duration: string
    restrictions: string[]
  }
  inclusions: string[]
  deliveryMethod: 'digital' | 'physical' | 'pickup'
  ageRestrictions?: {
    minAge: number
    maxAge?: number
  }
  location: Location
  category: 'budget' | 'mid' | 'luxury'
}

// Search and Filter Types
export interface SearchState {
  query: string
  location: string
  checkIn: string
  checkOut: string
  guests: number
}

export interface FilterState {
  priceRange: [number, number]
  ratings: number[]
  categories: string[]
  serviceTypes: string[]
  amenities: string[]
  instantBooking: boolean
}

export interface BookingState {
  selectedService?: ServiceBase
  bookingDetails?: {
    dates: {
      checkIn: string
      checkOut: string
    }
    guests: number
    specialRequests?: string
  }
  paymentMethod?: string
  totalAmount: number
}

// UI State Types
export type ServiceTab = 'accommodations' | 'packages' | 'guides' | 'tickets'

export interface UIState {
  activeTab: ServiceTab
  isBookingModalOpen: boolean
  isFilterPanelOpen: boolean
  loading: boolean
  error?: string
}