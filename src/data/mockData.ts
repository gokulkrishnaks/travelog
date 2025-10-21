import type {
  Accommodation,
  TravelPackage,
  LocalGuide,
  Ticket
} from '../types/booking'
import type { TravelEntry } from '../types/index'

// Mock Accommodations Data - Indian Destinations
export const mockAccommodations: Accommodation[] = [
  {
    id: 'acc-1',
    name: 'Heritage Haveli Jaipur',
    description: 'Luxurious heritage hotel in the heart of Pink City with royal Rajasthani architecture',
    images: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop'
    ],
    rating: 4.8,
    reviewCount: 456,
    price: 8500,
    originalPrice: 12000,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T15:30:00Z',
    type: 'hotel',
    location: {
      address: 'City Palace Road',
      city: 'Jaipur',
      country: 'India',
      coordinates: [26.9124, 75.7873]
    },
    amenities: ['Pool', 'Heritage Architecture', 'WiFi', 'Restaurant', 'Parking', 'AC'],
    roomTypes: [
      {
        id: 'room-1',
        name: 'Maharaja Suite',
        capacity: 2,
        beds: '1 King Bed',
        size: '45 sqm',
        amenities: ['City View', 'Private Balcony', 'Traditional Decor'],
        price: 8500
      }
    ],
    policies: {
      checkIn: '15:00',
      checkOut: '11:00',
      cancellation: 'Free cancellation up to 24 hours before check-in'
    },
    category: 'luxury',
    superhost: true
  },
  {
    id: 'acc-2',
    name: 'Backwater Villa Kerala',
    description: 'Serene villa overlooking the famous backwaters of Alleppey with traditional Kerala architecture',
    images: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop'
    ],
    rating: 4.6,
    reviewCount: 234,
    price: 6500,
    originalPrice: 8500,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-18T15:30:00Z',
    type: 'villa',
    location: {
      address: 'Backwater Road',
      city: 'Alleppey',
      country: 'India',
      coordinates: [9.4981, 76.3388]
    },
    amenities: ['Backwater View', 'Traditional Decor', 'WiFi', 'Boat Access', 'Garden', 'AC'],
    roomTypes: [
      {
        id: 'room-2',
        name: 'Backwater Suite',
        capacity: 3,
        beds: '1 King + 1 Single',
        size: '40 sqm',
        amenities: ['Water View', 'Private Deck', 'Kerala Style'],
        price: 6500
      }
    ],
    policies: {
      checkIn: '14:00',
      checkOut: '12:00',
      cancellation: 'Free cancellation up to 48 hours before check-in'
    },
    category: 'mid',
    superhost: false
  },
  {
    id: 'acc-3',
    name: 'Desert Camp Jaisalmer',
    description: 'Authentic desert camping experience with luxury tents in the heart of Thar Desert',
    images: [
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    ],
    rating: 4.4,
    reviewCount: 189,
    price: 4500,
    originalPrice: 6000,
    currency: 'INR',
    availability: true,
    instantBooking: false,
    verified: true,
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-15T15:30:00Z',
    type: 'camp',
    location: {
      address: 'Sam Sand Dunes',
      city: 'Jaisalmer',
      country: 'India',
      coordinates: [26.9157, 70.9083]
    },
    amenities: ['Desert View', 'Camel Safari', 'WiFi', 'Cultural Show', 'Bonfire', 'Traditional Food'],
    roomTypes: [
      {
        id: 'room-3',
        name: 'Luxury Tent',
        capacity: 2,
        beds: '1 Double Bed',
        size: '25 sqm',
        amenities: ['Desert View', 'Private Bathroom', 'Traditional Decor'],
        price: 4500
      }
    ],
    policies: {
      checkIn: '16:00',
      checkOut: '10:00',
      cancellation: 'Free cancellation up to 72 hours before check-in'
    },
    category: 'budget',
    superhost: true
  },
  {
    id: 'acc-4',
    name: 'Mountain Resort Manali',
    description: 'Cozy mountain resort with stunning Himalayan views and adventure activities',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop'
    ],
    rating: 4.7,
    reviewCount: 312,
    price: 7500,
    originalPrice: 9500,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-08T10:00:00Z',
    updatedAt: '2024-01-22T15:30:00Z',
    type: 'resort',
    location: {
      address: 'Old Manali Road',
      city: 'Manali',
      country: 'India',
      coordinates: [32.2396, 77.1887]
    },
    amenities: ['Mountain View', 'Adventure Sports', 'WiFi', 'Spa', 'Restaurant', 'Heating'],
    roomTypes: [
      {
        id: 'room-4',
        name: 'Mountain View Suite',
        capacity: 4,
        beds: '2 Double Beds',
        size: '50 sqm',
        amenities: ['Valley View', 'Balcony', 'Fireplace'],
        price: 7500
      }
    ],
    policies: {
      checkIn: '15:00',
      checkOut: '11:00',
      cancellation: 'Free cancellation up to 24 hours before check-in'
    },
    category: 'luxury',
    superhost: true
  },
  {
    id: 'acc-5',
    name: 'Goa Beach Resort',
    description: 'Beachfront resort with private beach access and water sports facilities',
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop'
    ],
    rating: 4.5,
    reviewCount: 278,
    price: 9500,
    originalPrice: 12000,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-12T10:00:00Z',
    updatedAt: '2024-01-25T15:30:00Z',
    type: 'resort',
    location: {
      address: 'Calangute Beach Road',
      city: 'Goa',
      country: 'India',
      coordinates: [15.5527, 73.7603]
    },
    amenities: ['Beach Access', 'Water Sports', 'WiFi', 'Pool', 'Spa', 'Restaurant'],
    roomTypes: [
      {
        id: 'room-5',
        name: 'Ocean View Suite',
        capacity: 2,
        beds: '1 King Bed',
        size: '55 sqm',
        amenities: ['Ocean View', 'Private Balcony', 'Mini Bar'],
        price: 9500
      }
    ],
    policies: {
      checkIn: '15:00',
      checkOut: '11:00',
      cancellation: 'Free cancellation up to 24 hours before check-in'
    },
    category: 'luxury',
    superhost: true
  },
  {
    id: 'acc-6',
    name: 'Rishikesh Yoga Retreat',
    description: 'Peaceful ashram-style accommodation with yoga classes and Ganges views',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=400&h=300&fit=crop'
    ],
    rating: 4.3,
    reviewCount: 145,
    price: 3500,
    originalPrice: 4500,
    currency: 'INR',
    availability: true,
    instantBooking: false,
    verified: true,
    createdAt: '2024-01-07T10:00:00Z',
    updatedAt: '2024-01-19T15:30:00Z',
    type: 'retreat',
    location: {
      address: 'Laxman Jhula Road',
      city: 'Rishikesh',
      country: 'India',
      coordinates: [30.0869, 78.2676]
    },
    amenities: ['Yoga Classes', 'Meditation', 'WiFi', 'Vegetarian Meals', 'River View', 'Library'],
    roomTypes: [
      {
        id: 'room-6',
        name: 'Ganges View Room',
        capacity: 2,
        beds: '2 Single Beds',
        size: '30 sqm',
        amenities: ['River View', 'Meditation Corner', 'Simple Decor'],
        price: 3500
      }
    ],
    policies: {
      checkIn: '14:00',
      checkOut: '12:00',
      cancellation: 'Free cancellation up to 48 hours before check-in'
    },
    category: 'budget',
    superhost: false
  },
  {
    id: 'acc-7',
    name: 'Udaipur Lake Palace View',
    description: 'Luxury hotel with stunning Lake Pichola views and royal Rajasthani hospitality',
    images: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=300&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 389,
    price: 11500,
    originalPrice: 15000,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-09T10:00:00Z',
    updatedAt: '2024-01-23T15:30:00Z',
    type: 'hotel',
    location: {
      address: 'Lake Palace Road',
      city: 'Udaipur',
      country: 'India',
      coordinates: [24.5854, 73.7125]
    },
    amenities: ['Lake View', 'Royal Decor', 'WiFi', 'Fine Dining', 'Spa', 'Boat Service'],
    roomTypes: [
      {
        id: 'room-7',
        name: 'Lake Palace Suite',
        capacity: 3,
        beds: '1 King + 1 Single',
        size: '60 sqm',
        amenities: ['Lake View', 'Royal Decor', 'Private Terrace'],
        price: 11500
      }
    ],
    policies: {
      checkIn: '15:00',
      checkOut: '12:00',
      cancellation: 'Free cancellation up to 24 hours before check-in'
    },
    category: 'luxury',
    superhost: true
  },
  {
    id: 'acc-8',
    name: 'Darjeeling Tea Estate Stay',
    description: 'Colonial-era bungalow amidst tea gardens with Kanchenjunga mountain views',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop'
    ],
    rating: 4.4,
    reviewCount: 167,
    price: 5500,
    originalPrice: 7000,
    currency: 'INR',
    availability: true,
    instantBooking: false,
    verified: true,
    createdAt: '2024-01-06T10:00:00Z',
    updatedAt: '2024-01-18T15:30:00Z',
    type: 'bungalow',
    location: {
      address: 'Tea Estate Road',
      city: 'Darjeeling',
      country: 'India',
      coordinates: [27.0410, 88.2663]
    },
    amenities: ['Tea Garden', 'Mountain View', 'WiFi', 'Tea Tasting', 'Colonial Decor', 'Fireplace'],
    roomTypes: [
      {
        id: 'room-8',
        name: 'Colonial Suite',
        capacity: 2,
        beds: '1 Double Bed',
        size: '40 sqm',
        amenities: ['Mountain View', 'Tea Garden View', 'Vintage Decor'],
        price: 5500
      }
    ],
    policies: {
      checkIn: '14:00',
      checkOut: '11:00',
      cancellation: 'Free cancellation up to 48 hours before check-in'
    },
    category: 'mid',
    superhost: false
  }
]

// Mock Travel Packages Data - Indian Destinations
export const mockTravelPackages: TravelPackage[] = [
  {
    id: 'pkg-1',
    name: 'Golden Triangle Complete',
    description: 'Comprehensive 7-day Delhi-Agra-Jaipur experience with heritage accommodations',
    images: [
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=300&fit=crop'
    ],
    rating: 4.8,
    reviewCount: 234,
    price: 45000,
    originalPrice: 55000,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    duration: {
      days: 7,
      nights: 6
    },
    groupSize: {
      min: 2,
      max: 12
    },
    inclusions: ['Accommodation', 'Breakfast', 'Taj Mahal Tour', 'City Palace Visit', 'Airport Transfer'],
    exclusions: ['Lunch', 'Dinner', 'Personal Expenses'],
    itinerary: [
      {
        day: 1,
        title: 'Delhi Arrival & Red Fort',
        activities: ['Airport pickup', 'Check-in', 'Red Fort tour', 'Chandni Chowk'],
        meals: ['Breakfast'],
        accommodation: 'Heritage Hotel Delhi'
      }
    ],
    difficulty: 'easy',
    category: 'luxury',
    destinations: ['Delhi', 'Agra', 'Jaipur']
  },
  {
    id: 'pkg-2',
    name: 'Kerala Backwaters & Hills',
    description: '5-day journey through Kerala\'s backwaters, tea gardens, and spice plantations',
    images: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=300&fit=crop'
    ],
    rating: 4.6,
    reviewCount: 189,
    price: 32000,
    originalPrice: 38000,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-12T10:00:00Z',
    updatedAt: '2024-01-18T10:00:00Z',
    duration: {
      days: 5,
      nights: 4
    },
    groupSize: {
      min: 2,
      max: 8
    },
    inclusions: ['Houseboat Stay', 'All Meals', 'Munnar Tour', 'Spice Garden Visit', 'Transfers'],
    exclusions: ['Airfare', 'Personal Expenses', 'Tips'],
    itinerary: [
      {
        day: 1,
        title: 'Cochin to Alleppey',
        activities: ['Airport pickup', 'Houseboat check-in', 'Backwater cruise'],
        meals: ['Lunch', 'Dinner'],
        accommodation: 'Traditional Houseboat'
      }
    ],
    difficulty: 'easy',
    category: 'mid',
    destinations: ['Cochin', 'Alleppey', 'Munnar']
  },
  {
    id: 'pkg-3',
    name: 'Rajasthan Desert Safari',
    description: '6-day royal Rajasthan experience with desert camping and palace visits',
    images: [
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&h=300&fit=crop'
    ],
    rating: 4.7,
    reviewCount: 156,
    price: 38000,
    originalPrice: 45000,
    currency: 'INR',
    availability: true,
    instantBooking: false,
    verified: true,
    createdAt: '2024-01-08T10:00:00Z',
    updatedAt: '2024-01-16T10:00:00Z',
    duration: {
      days: 6,
      nights: 5
    },
    groupSize: {
      min: 4,
      max: 16
    },
    inclusions: ['Desert Camp', 'Camel Safari', 'Palace Tours', 'Cultural Shows', 'All Transfers'],
    exclusions: ['Flights', 'Lunch', 'Personal Shopping'],
    itinerary: [
      {
        day: 1,
        title: 'Jaipur City Tour',
        activities: ['City Palace', 'Hawa Mahal', 'Amber Fort'],
        meals: ['Breakfast', 'Dinner'],
        accommodation: 'Heritage Hotel'
      }
    ],
    difficulty: 'moderate',
    category: 'luxury',
    destinations: ['Jaipur', 'Jodhpur', 'Jaisalmer']
  },
  {
    id: 'pkg-4',
    name: 'Himalayan Adventure Trek',
    description: '8-day trekking adventure in Himachal Pradesh with mountain views and local culture',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    ],
    rating: 4.5,
    reviewCount: 98,
    price: 28000,
    originalPrice: 35000,
    currency: 'INR',
    availability: true,
    instantBooking: false,
    verified: true,
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    duration: {
      days: 8,
      nights: 7
    },
    groupSize: {
      min: 6,
      max: 12
    },
    inclusions: ['Camping Equipment', 'Guide', 'All Meals', 'Permits', 'Transport'],
    exclusions: ['Personal Gear', 'Insurance', 'Tips'],
    itinerary: [
      {
        day: 1,
        title: 'Manali Base Camp',
        activities: ['Arrival', 'Equipment check', 'Acclimatization walk'],
        meals: ['Lunch', 'Dinner'],
        accommodation: 'Base Camp Tents'
      }
    ],
    difficulty: 'hard',
    category: 'budget',
    destinations: ['Manali', 'Solang Valley', 'Rohtang Pass']
  }
]

// Mock Local Guides Data - Indian Guides
export const mockLocalGuides: LocalGuide[] = [
  {
    id: 'guide-1',
    name: 'Rajesh Kumar',
    description: 'Professional photographer and heritage guide specializing in Mughal architecture',
    images: [
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    ],
    rating: 4.9,
    reviewCount: 234,
    price: 2500,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    specialties: ['Photography', 'Heritage Tours', 'Mughal Architecture'],
    languages: ['English', 'Hindi', 'Urdu'],
    experience: 12,
    responseTime: '< 1 hour',
    hourlyRate: 2500,
    availableSlots: [
      {
        start: '09:00',
        end: '12:00',
        available: true
      }
    ],
    contactMethods: [
      {
        type: 'phone',
        value: '+91 98765 43210',
        preferred: true
      }
    ],
    certifications: ['Licensed Tour Guide', 'Photography Expert'],
    location: {
      address: 'Taj Ganj',
      city: 'Agra',
      country: 'India',
      coordinates: [27.1751, 78.0421]
    },
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 'guide-2',
    name: 'Priya Nair',
    description: 'Kerala cultural expert and backwater specialist with deep local knowledge',
    images: [
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
    ],
    rating: 4.8,
    reviewCount: 189,
    price: 2000,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-03T10:00:00Z',
    updatedAt: '2024-01-18T10:00:00Z',
    specialties: ['Backwaters', 'Cultural Tours', 'Spice Gardens'],
    languages: ['English', 'Malayalam', 'Tamil'],
    experience: 8,
    responseTime: '< 2 hours',
    hourlyRate: 2000,
    availableSlots: [
      {
        start: '08:00',
        end: '17:00',
        available: true
      }
    ],
    contactMethods: [
      {
        type: 'phone',
        value: '+91 98765 43211',
        preferred: true
      }
    ],
    certifications: ['Kerala Tourism Guide', 'Cultural Heritage Expert'],
    location: {
      address: 'Backwater Road',
      city: 'Alleppey',
      country: 'India',
      coordinates: [9.4981, 76.3388]
    },
    profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 'guide-3',
    name: 'Vikram Singh',
    description: 'Rajasthan desert guide and royal history expert with camel safari experience',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    ],
    rating: 4.7,
    reviewCount: 156,
    price: 1800,
    currency: 'INR',
    availability: true,
    instantBooking: false,
    verified: true,
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-16T10:00:00Z',
    specialties: ['Desert Safari', 'Royal History', 'Camel Trekking'],
    languages: ['English', 'Hindi', 'Rajasthani'],
    experience: 15,
    responseTime: '< 3 hours',
    hourlyRate: 1800,
    availableSlots: [
      {
        start: '06:00',
        end: '18:00',
        available: true
      }
    ],
    contactMethods: [
      {
        type: 'phone',
        value: '+91 98765 43212',
        preferred: true
      }
    ],
    certifications: ['Desert Guide License', 'Royal Heritage Expert'],
    location: {
      address: 'Sam Sand Dunes',
      city: 'Jaisalmer',
      country: 'India',
      coordinates: [26.9157, 70.9083]
    },
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 'guide-4',
    name: 'Amit Sharma',
    description: 'Himalayan trekking guide and adventure specialist with mountain rescue certification',
    images: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
    ],
    rating: 4.9,
    reviewCount: 98,
    price: 3000,
    currency: 'INR',
    availability: true,
    instantBooking: false,
    verified: true,
    createdAt: '2024-01-02T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    specialties: ['Mountain Trekking', 'Adventure Sports', 'Wildlife'],
    languages: ['English', 'Hindi', 'Nepali'],
    experience: 10,
    responseTime: '< 4 hours',
    hourlyRate: 3000,
    availableSlots: [
      {
        start: '05:00',
        end: '19:00',
        available: true
      }
    ],
    contactMethods: [
      {
        type: 'phone',
        value: '+91 98765 43213',
        preferred: true
      }
    ],
    certifications: ['Mountain Guide License', 'First Aid Certified', 'Rescue Operations'],
    location: {
      address: 'Old Manali Road',
      city: 'Manali',
      country: 'India',
      coordinates: [32.2396, 77.1887]
    },
    profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 'guide-5',
    name: 'Sunita Patel',
    description: 'Goa beach and Portuguese heritage specialist with water sports expertise',
    images: [
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    ],
    rating: 4.6,
    reviewCount: 178,
    price: 2200,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-04T10:00:00Z',
    updatedAt: '2024-01-19T10:00:00Z',
    specialties: ['Beach Tours', 'Portuguese Heritage', 'Water Sports'],
    languages: ['English', 'Hindi', 'Konkani', 'Portuguese'],
    experience: 7,
    responseTime: '< 2 hours',
    hourlyRate: 2200,
    availableSlots: [
      {
        start: '09:00',
        end: '17:00',
        available: true
      }
    ],
    contactMethods: [
      {
        type: 'phone',
        value: '+91 98765 43214',
        preferred: true
      }
    ],
    certifications: ['Goa Tourism Guide', 'Water Sports Instructor'],
    location: {
      address: 'Calangute Beach',
      city: 'Goa',
      country: 'India',
      coordinates: [15.5527, 73.7603]
    },
    profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 'guide-6',
    name: 'Ravi Gupta',
    description: 'Spiritual guide and yoga instructor specializing in Rishikesh ashrams and meditation',
    images: [
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    ],
    rating: 4.8,
    reviewCount: 134,
    price: 1500,
    currency: 'INR',
    availability: true,
    instantBooking: false,
    verified: true,
    createdAt: '2024-01-06T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    specialties: ['Yoga', 'Meditation', 'Spiritual Tours'],
    languages: ['English', 'Hindi', 'Sanskrit'],
    experience: 12,
    responseTime: '< 4 hours',
    hourlyRate: 1500,
    availableSlots: [
      {
        start: '06:00',
        end: '18:00',
        available: true
      }
    ],
    contactMethods: [
      {
        type: 'phone',
        value: '+91 98765 43215',
        preferred: true
      }
    ],
    certifications: ['Certified Yoga Instructor', 'Meditation Teacher', 'Spiritual Guide'],
    location: {
      address: 'Laxman Jhula',
      city: 'Rishikesh',
      country: 'India',
      coordinates: [30.0869, 78.2676]
    },
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 'guide-7',
    name: 'Meera Sharma',
    description: 'Udaipur lakes and palaces expert with royal history and architecture knowledge',
    images: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
    ],
    rating: 4.7,
    reviewCount: 201,
    price: 2300,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-08T10:00:00Z',
    updatedAt: '2024-01-22T10:00:00Z',
    specialties: ['Royal Palaces', 'Lake Tours', 'Architecture'],
    languages: ['English', 'Hindi', 'Rajasthani'],
    experience: 9,
    responseTime: '< 1 hour',
    hourlyRate: 2300,
    availableSlots: [
      {
        start: '08:00',
        end: '18:00',
        available: true
      }
    ],
    contactMethods: [
      {
        type: 'phone',
        value: '+91 98765 43216',
        preferred: true
      }
    ],
    certifications: ['Heritage Guide License', 'Architecture Expert'],
    location: {
      address: 'City Palace Complex',
      city: 'Udaipur',
      country: 'India',
      coordinates: [24.5854, 73.7125]
    },
    profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
  },
  {
    id: 'guide-8',
    name: 'Tenzin Norbu',
    description: 'Darjeeling tea culture and Himalayan views specialist with Buddhist monastery knowledge',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    ],
    rating: 4.9,
    reviewCount: 89,
    price: 1800,
    currency: 'INR',
    availability: true,
    instantBooking: false,
    verified: true,
    createdAt: '2024-01-07T10:00:00Z',
    updatedAt: '2024-01-21T10:00:00Z',
    specialties: ['Tea Culture', 'Buddhist Monasteries', 'Mountain Views'],
    languages: ['English', 'Hindi', 'Nepali', 'Tibetan'],
    experience: 11,
    responseTime: '< 3 hours',
    hourlyRate: 1800,
    availableSlots: [
      {
        start: '07:00',
        end: '17:00',
        available: true
      }
    ],
    contactMethods: [
      {
        type: 'phone',
        value: '+91 98765 43217',
        preferred: true
      }
    ],
    certifications: ['Tea Expert', 'Buddhist Culture Guide', 'Mountain Guide'],
    location: {
      address: 'Mall Road',
      city: 'Darjeeling',
      country: 'India',
      coordinates: [27.0410, 88.2663]
    },
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
  }
]

// Mock Tickets Data - Indian Attractions
export const mockTickets: Ticket[] = [
  {
    id: 'ticket-1',
    name: 'ASI Monument Pass',
    description: 'Access to all ASI monuments in Agra including Taj Mahal for 3 days',
    images: [
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=300&fit=crop'
    ],
    rating: 4.7,
    reviewCount: 456,
    price: 1500,
    originalPrice: 2000,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    type: 'museum',
    validity: {
      duration: '3 Days',
      restrictions: ['Valid from first use', 'Non-transferable']
    },
    inclusions: ['Taj Mahal', 'Agra Fort', 'Itimad-ud-Daulah'],
    deliveryMethod: 'digital',
    location: {
      address: 'Multiple Monuments',
      city: 'Agra',
      country: 'India',
      coordinates: [27.1751, 78.0421]
    },
    category: 'budget'
  },
  {
    id: 'ticket-2',
    name: 'Kerala Backwater Cruise Pass',
    description: 'Full day backwater cruise with traditional lunch and cultural performances',
    images: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=300&fit=crop'
    ],
    rating: 4.6,
    reviewCount: 234,
    price: 2500,
    originalPrice: 3000,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-03T10:00:00Z',
    updatedAt: '2024-01-18T10:00:00Z',
    type: 'experience',
    validity: {
      duration: '1 Day',
      restrictions: ['Valid for selected date only', 'Weather dependent']
    },
    inclusions: ['Houseboat Cruise', 'Traditional Lunch', 'Cultural Show', 'Pickup/Drop'],
    deliveryMethod: 'digital',
    location: {
      address: 'Backwater Jetty',
      city: 'Alleppey',
      country: 'India',
      coordinates: [9.4981, 76.3388]
    },
    category: 'mid'
  },
  {
    id: 'ticket-3',
    name: 'Rajasthan Palace Combo',
    description: 'Combined entry to City Palace, Hawa Mahal, and Amber Fort in Jaipur',
    images: [
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=300&fit=crop'
    ],
    rating: 4.8,
    reviewCount: 189,
    price: 1200,
    originalPrice: 1800,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-16T10:00:00Z',
    type: 'attraction',
    validity: {
      duration: '2 Days',
      restrictions: ['Valid from first use', 'ID required']
    },
    inclusions: ['City Palace', 'Hawa Mahal', 'Amber Fort', 'Audio Guide'],
    deliveryMethod: 'digital',
    location: {
      address: 'Multiple Palaces',
      city: 'Jaipur',
      country: 'India',
      coordinates: [26.9124, 75.7873]
    },
    category: 'budget'
  },
  {
    id: 'ticket-4',
    name: 'Adventure Sports Package',
    description: 'Paragliding, river rafting, and zip-lining combo in Manali adventure zone',
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop'
    ],
    rating: 4.5,
    reviewCount: 98,
    price: 4500,
    originalPrice: 6000,
    currency: 'INR',
    availability: true,
    instantBooking: false,
    verified: true,
    createdAt: '2024-01-02T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    type: 'adventure',
    validity: {
      duration: '1 Day',
      restrictions: ['Weather dependent', 'Age 16+', 'Medical clearance required']
    },
    inclusions: ['Paragliding', 'River Rafting', 'Zip-lining', 'Safety Equipment', 'Instructor'],
    deliveryMethod: 'physical',
    location: {
      address: 'Solang Valley',
      city: 'Manali',
      country: 'India',
      coordinates: [32.2396, 77.1887]
    },
    category: 'luxury'
  },
  {
    id: 'ticket-5',
    name: 'Wildlife Safari Pass',
    description: 'Ranthambore National Park safari with naturalist guide and photography tips',
    images: [
      'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400&h=300&fit=crop'
    ],
    rating: 4.9,
    reviewCount: 167,
    price: 3500,
    originalPrice: 4200,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-04T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    type: 'wildlife',
    validity: {
      duration: '1 Day',
      restrictions: ['Advance booking required', 'Park timings apply']
    },
    inclusions: ['Safari Vehicle', 'Naturalist Guide', 'Park Entry', 'Photography Tips'],
    deliveryMethod: 'digital',
    location: {
      address: 'Ranthambore Gate',
      city: 'Ranthambore',
      country: 'India',
      coordinates: [26.0173, 76.5026]
    },
    category: 'mid'
  },
  {
    id: 'ticket-6',
    name: 'Goa Beach Activities Pass',
    description: 'All-inclusive water sports and beach activities pass for Calangute and Baga beaches',
    images: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&h=300&fit=crop'
    ],
    rating: 4.4,
    reviewCount: 156,
    price: 3200,
    originalPrice: 4000,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-06T10:00:00Z',
    updatedAt: '2024-01-19T10:00:00Z',
    type: 'activity',
    validity: {
      duration: '1 Day',
      restrictions: ['Weather dependent', 'Age 12+', 'Swimming ability required']
    },
    inclusions: ['Jet Ski', 'Parasailing', 'Banana Boat', 'Beach Volleyball', 'Equipment'],
    deliveryMethod: 'digital',
    location: {
      address: 'Calangute Beach',
      city: 'Goa',
      country: 'India',
      coordinates: [15.5527, 73.7603]
    },
    category: 'mid'
  },
  {
    id: 'ticket-7',
    name: 'Spiritual Rishikesh Pass',
    description: 'Complete spiritual experience with yoga classes, meditation, and ashram visits',
    images: [
      'https://images.unsplash.com/photo-1599447421416-3414500d18a5?w=400&h=300&fit=crop'
    ],
    rating: 4.7,
    reviewCount: 123,
    price: 2200,
    originalPrice: 2800,
    currency: 'INR',
    availability: true,
    instantBooking: false,
    verified: true,
    createdAt: '2024-01-08T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
    type: 'spiritual',
    validity: {
      duration: '3 Days',
      restrictions: ['Advance booking required', 'Dress code applies']
    },
    inclusions: ['Yoga Classes', 'Meditation Sessions', 'Ashram Visits', 'Ganga Aarti', 'Vegetarian Meals'],
    deliveryMethod: 'digital',
    location: {
      address: 'Laxman Jhula Area',
      city: 'Rishikesh',
      country: 'India',
      coordinates: [30.0869, 78.2676]
    },
    category: 'budget'
  },
  {
    id: 'ticket-8',
    name: 'Udaipur Royal Heritage Pass',
    description: 'Exclusive access to City Palace, Lake Palace boat ride, and cultural performances',
    images: [
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&h=300&fit=crop'
    ],
    rating: 4.8,
    reviewCount: 234,
    price: 2800,
    originalPrice: 3500,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-09T10:00:00Z',
    updatedAt: '2024-01-22T10:00:00Z',
    type: 'heritage',
    validity: {
      duration: '2 Days',
      restrictions: ['Valid from first use', 'Photography charges extra']
    },
    inclusions: ['City Palace', 'Lake Palace Boat Ride', 'Cultural Show', 'Audio Guide', 'Royal Museum'],
    deliveryMethod: 'digital',
    location: {
      address: 'City Palace Complex',
      city: 'Udaipur',
      country: 'India',
      coordinates: [24.5854, 73.7125]
    },
    category: 'luxury'
  },
  {
    id: 'ticket-9',
    name: 'Darjeeling Tea & Toy Train Experience',
    description: 'UNESCO World Heritage toy train ride with tea garden tours and tasting sessions',
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop'
    ],
    rating: 4.6,
    reviewCount: 178,
    price: 1800,
    originalPrice: 2200,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-07T10:00:00Z',
    updatedAt: '2024-01-21T10:00:00Z',
    type: 'experience',
    validity: {
      duration: '1 Day',
      restrictions: ['Weather dependent', 'Train schedule applies']
    },
    inclusions: ['Toy Train Ride', 'Tea Garden Tour', 'Tea Tasting', 'Factory Visit', 'Lunch'],
    deliveryMethod: 'physical',
    location: {
      address: 'Darjeeling Railway Station',
      city: 'Darjeeling',
      country: 'India',
      coordinates: [27.0410, 88.2663]
    },
    category: 'mid'
  },
  {
    id: 'ticket-10',
    name: 'Mumbai City Explorer Pass',
    description: 'Complete Mumbai experience with Gateway of India, Bollywood tour, and street food walk',
    images: [
      'https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=400&h=300&fit=crop'
    ],
    rating: 4.5,
    reviewCount: 267,
    price: 2500,
    originalPrice: 3200,
    currency: 'INR',
    availability: true,
    instantBooking: true,
    verified: true,
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-23T10:00:00Z',
    type: 'city',
    validity: {
      duration: '1 Day',
      restrictions: ['Valid for selected date', 'Group size max 15']
    },
    inclusions: ['Gateway of India', 'Bollywood Studio Tour', 'Street Food Walk', 'Local Transport', 'Guide'],
    deliveryMethod: 'digital',
    location: {
      address: 'Gateway of India',
      city: 'Mumbai',
      country: 'India',
      coordinates: [18.9220, 72.8347]
    },
    category: 'mid'
  }
]

// Mock Travel Posts/Logs Data - 5 Diverse Indian Travel Experiences
export const mockTravelPosts: TravelEntry[] = [
  {
    id: "1",
    title: "Sunrise at Tiger's Nest - Ranthambore Safari",
    location: "Ranthambore National Park, Rajasthan",
    date: "2024-01-20T06:30:00Z",
    headline: "Witnessed a magnificent tigress with cubs at the waterhole during golden hour",
    story: "The jeep rumbled through the dusty trails at 5:30 AM, and there she was - a magnificent tigress with her two cubs drinking at the waterhole. The golden morning light filtering through the trees created the perfect frame. After 3 safaris, this moment made every early morning worth it. The guide whispered that this was Machli's granddaughter, continuing the royal lineage of Ranthambore's most famous tigress.",
    images: [
      "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&h=400&fit=crop"
    ],
    tags: ["wildlife", "safari", "rajasthan", "tigers", "photography"],
    author: {
      id: "user-1",
      name: "Arjun Mehta",
      username: "arjun_wildlife",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
      bio: "Wildlife photographer and nature enthusiast"
    },
    likes: 234,
    comments: [
      {
        id: "1",
        author: {
          id: "user-2",
          name: "Priya Sharma",
          username: "priya_lens",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face"
        },
        content: "Incredible shot! Which lens did you use?",
        date: "2024-01-20T08:15:00Z",
        likes: 12
      },
      {
        id: "2",
        author: {
          id: "user-3",
          name: "Wildlife Lover",
          username: "wild_explorer",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
        },
        content: "Ranthambore is magical! Planning my trip next month.",
        date: "2024-01-20T10:30:00Z",
        likes: 8
      }
    ],
    shares: 45
  },
  {
    id: "2",
    title: "Floating Through Paradise - Alleppey Backwaters",
    location: "Alleppey, Kerala",
    date: "2024-01-18T18:45:00Z",
    headline: "Woke up to gentle lapping of water against our traditional houseboat",
    story: "Woke up to the gentle lapping of water against our traditional houseboat. The backwaters of Kerala stretched endlessly, lined with coconut palms and paddy fields. Our boat chef prepared the most amazing fish curry using fresh catch from the lake. Watching the sunset paint the sky orange while sipping coconut water - this is what peace feels like. The local fishermen waved as they passed by in their small canoes, their nets glistening in the evening light.",
    images: [
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop"
    ],
    tags: ["kerala", "backwaters", "houseboat", "peaceful", "sunset"],
    author: {
      id: "user-4",
      name: "Meera Nair",
      username: "meera_kerala",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face",
      bio: "Kerala travel enthusiast"
    },
    likes: 189,
    comments: [
      {
        id: "1",
        author: {
          id: "user-5",
          name: "Rahul Kumar",
          username: "rahul_traveler",
          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face"
        },
        content: "Kerala is on my bucket list! How was the food on the houseboat?",
        date: "2024-01-18T20:00:00Z",
        likes: 5
      }
    ],
    shares: 32
  },
  {
    id: "3",
    title: "Spiritual Dawn at the Golden Temple",
    location: "Amritsar, Punjab",
    date: "2024-01-17T04:30:00Z",
    headline: "4 AM at Harmandir Sahib - the Golden Temple glowing like a jewel",
    story: "4 AM at Harmandir Sahib - the Golden Temple glowing like a jewel in the sacred pool. The morning prayers echoed across the complex as devotees took their holy dip in the Amrit Sarovar. The langar hall was already serving hot tea and parathas to thousands of pilgrims. There's something profoundly moving about this place - the selfless service, the equality, the peace. Spent hours just sitting by the pool, watching the temple's reflection shimmer in the water.",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
    ],
    tags: ["punjab", "spiritual", "golden-temple", "amritsar", "peace"],
    author: {
      id: "user-6",
      name: "Simran Kaur",
      username: "simran_spiritual",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop&crop=face",
      bio: "Spiritual traveler and photographer"
    },
    likes: 312,
    comments: [
      {
        id: "1",
        author: {
          id: "user-7",
          name: "Devotee",
          username: "devotee_traveler",
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face"
        },
        content: "Waheguru! The Golden Temple is truly divine.",
        date: "2024-01-17T06:00:00Z",
        likes: 15
      },
      {
        id: "2",
        author: {
          id: "user-8",
          name: "Travel Seeker",
          username: "travel_seeker",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
        },
        content: "The langar experience is life-changing. Such beautiful service.",
        date: "2024-01-17T08:15:00Z",
        likes: 22
      }
    ],
    shares: 67
  },
  {
    id: "4",
    title: "Chasing Clouds in Munnar's Tea Gardens",
    location: "Munnar, Kerala",
    date: "2024-01-16T16:20:00Z",
    headline: "Driving through endless carpets of emerald tea plantations",
    story: "Driving through endless carpets of emerald tea plantations as morning mist danced between the hills. The tea pickers, mostly women in colorful saris, moved gracefully through the bushes with their wicker baskets. Stopped at a century-old tea factory where the aroma of fresh tea leaves filled the air. The view from Top Station was breathtaking - rolling hills disappearing into clouds. Sipped the freshest tea of my life while watching the sunset paint the Western Ghats in shades of gold.",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
    ],
    tags: ["munnar", "tea-gardens", "kerala", "hills", "mist"],
    author: {
      id: "user-9",
      name: "Aditya Pillai",
      username: "aditya_hills",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=50&h=50&fit=crop&crop=face",
      bio: "Hill station explorer"
    },
    likes: 156,
    comments: [
      {
        id: "1",
        author: {
          id: "user-10",
          name: "Tea Lover",
          username: "tea_enthusiast",
          avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face"
        },
        content: "Munnar's tea is the best! Did you visit the tea museum?",
        date: "2024-01-16T18:00:00Z",
        likes: 8
      }
    ],
    shares: 28
  },
  {
    id: "5",
    title: "Desert Dreams in the Thar",
    location: "Jaisalmer, Rajasthan",
    date: "2024-01-15T20:30:00Z",
    headline: "Camel safari into the heart of the Thar Desert as the sun began its descent",
    story: "Camel safari into the heart of the Thar Desert as the sun began its descent. The golden sand dunes stretched endlessly, creating ripples that looked like frozen waves. Our camel guide sang traditional Rajasthani folk songs as we swayed with the rhythm of our ships of the desert. The night camp was magical - sitting around a bonfire under a canopy of stars, listening to local musicians play the ravanhatha. The silence of the desert is profound, broken only by the distant call of desert foxes.",
    images: [
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=600&h=400&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
    ],
    tags: ["rajasthan", "desert", "camel-safari", "jaisalmer", "stars"],
    author: {
      id: "user-11",
      name: "Vikram Singh",
      username: "vikram_desert",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
      bio: "Desert adventure specialist"
    },
    likes: 278,
    comments: [
      {
        id: "1",
        author: {
          id: "user-12",
          name: "Desert Explorer",
          username: "desert_wanderer",
          avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face"
        },
        content: "The Thar Desert is pure magic! How was the camel ride?",
        date: "2024-01-15T22:00:00Z",
        likes: 18
      },
      {
        id: "2",
        author: {
          id: "user-13",
          name: "Stargazer",
          username: "night_sky_lover",
          avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face"
        },
        content: "Desert nights have the clearest skies. Perfect for astronomy!",
        date: "2024-01-16T07:30:00Z",
        likes: 12
      }
    ],
    shares: 52
  }
]