import Dexie, { Table } from 'dexie'

// Database interfaces
export interface TravelPost {
  id?: number
  title: string
  location: string
  date: string
  headline: string
  story: string
  images: string[]
  tags: string[]
  author: {
    id: string
    name: string
    username: string
    avatar: string
  }
  likes: number
  shares: number
  comments: Comment[]
  createdAt: Date
  updatedAt: Date
}

export interface Comment {
  id: string
  author: {
    id: string
    name: string
    username: string
    avatar: string
  }
  content: string
  date: string
  likes: number
}

export interface Booking {
  id?: number
  serviceType: 'accommodation' | 'package' | 'guide' | 'ticket'
  serviceName: string
  serviceId: string
  price: number
  originalPrice?: number
  currency: string
  bookingDate: Date
  serviceDate?: string
  checkIn?: string
  checkOut?: string
  guests?: number
  status: 'pending' | 'confirmed' | 'cancelled'
  guestInfo: {
    name: string
    email: string
    phone: string
    specialRequests?: string
  }
  createdAt: Date
  updatedAt: Date
}

export interface UserProfile {
  id?: number
  name: string
  username: string
  bio: string
  avatar: string
  website?: string
  followers: number
  following: number
  posts: number
  verified: boolean
  joinedDate: string
  location: string
  createdAt: Date
  updatedAt: Date
}

export interface TravelHighlight {
  id?: number
  title: string
  cover: string
  photos: string[]
  location: string
  date: string
  description: string
  postIds: number[]
  createdAt: Date
  updatedAt: Date
}

export interface FavoriteItem {
  id?: number
  itemType: 'post' | 'accommodation' | 'package' | 'guide' | 'ticket'
  itemId: string | number
  itemData: any
  createdAt: Date
}

// Database class
class TravelogueDatabase extends Dexie {
  posts!: Table<TravelPost>
  bookings!: Table<Booking>
  profile!: Table<UserProfile>
  highlights!: Table<TravelHighlight>
  favorites!: Table<FavoriteItem>

  constructor() {
    super('TravelogueDatabase')
    this.version(1).stores({
      posts: '++id, title, location, date, createdAt',
      bookings: '++id, serviceType, bookingDate, status, createdAt',
      profile: '++id, username',
      highlights: '++id, title, date, createdAt',
      favorites: '++id, itemType, itemId, createdAt'
    })
  }
}

const db = new TravelogueDatabase()

// Database service layer
export class DatabaseService {
  // Posts
  static async addPost(post: Omit<TravelPost, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> {
    const now = new Date()
    return await db.posts.add({
      ...post,
      createdAt: now,
      updatedAt: now
    })
  }

  static async getAllPosts(): Promise<TravelPost[]> {
    return await db.posts.orderBy('createdAt').reverse().toArray()
  }

  static async getPost(id: number): Promise<TravelPost | undefined> {
    return await db.posts.get(id)
  }

  static async updatePost(id: number, updates: Partial<TravelPost>): Promise<number> {
    return await db.posts.update(id, {
      ...updates,
      updatedAt: new Date()
    })
  }

  static async deletePost(id: number): Promise<void> {
    await db.posts.delete(id)
  }

  static async searchPosts(query: string): Promise<TravelPost[]> {
    return await db.posts
      .filter(post => 
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.location.toLowerCase().includes(query.toLowerCase()) ||
        post.story.toLowerCase().includes(query.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
      )
      .toArray()
  }

  // Profile
  static async createProfile(profile: Omit<UserProfile, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> {
    const now = new Date()
    return await db.profile.add({
      ...profile,
      createdAt: now,
      updatedAt: now
    })
  }

  static async getProfile(): Promise<UserProfile | undefined> {
    return await db.profile.orderBy('id').first()
  }

  static async updateProfile(updates: Partial<UserProfile>): Promise<number> {
    const profile = await this.getProfile()
    if (profile?.id) {
      return await db.profile.update(profile.id, {
        ...updates,
        updatedAt: new Date()
      })
    }
    throw new Error('Profile not found')
  }

  // Highlights
  static async addHighlight(highlight: Omit<TravelHighlight, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> {
    const now = new Date()
    return await db.highlights.add({
      ...highlight,
      createdAt: now,
      updatedAt: now
    })
  }

  static async getAllHighlights(): Promise<TravelHighlight[]> {
    return await db.highlights.orderBy('createdAt').reverse().toArray()
  }

  // Bookings
  static async addBooking(booking: Omit<Booking, 'id' | 'createdAt' | 'updatedAt'>): Promise<number> {
    const now = new Date()
    return await db.bookings.add({
      ...booking,
      createdAt: now,
      updatedAt: now
    })
  }

  static async getAllBookings(): Promise<Booking[]> {
    return await db.bookings.orderBy('createdAt').reverse().toArray()
  }

  static async updateBookingStatus(id: number, status: Booking['status']): Promise<number> {
    return await db.bookings.update(id, {
      status,
      updatedAt: new Date()
    })
  }

  // Favorites
  static async addFavorite(favorite: Omit<FavoriteItem, 'id' | 'createdAt'>): Promise<number> {
    return await db.favorites.add({
      ...favorite,
      createdAt: new Date()
    })
  }

  static async removeFavorite(itemType: string, itemId: string | number): Promise<number> {
    return await db.favorites
      .where({ itemType, itemId })
      .delete()
  }

  static async getFavorites(itemType?: string): Promise<FavoriteItem[]> {
    if (itemType) {
      return await db.favorites.where('itemType').equals(itemType).toArray()
    }
    return await db.favorites.toArray()
  }

  static async isFavorite(itemType: string, itemId: string | number): Promise<boolean> {
    const count = await db.favorites
      .where({ itemType, itemId })
      .count()
    return count > 0
  }

  // Utility functions
  static async clearAllData(): Promise<void> {
    await db.posts.clear()
    await db.bookings.clear()
    await db.profile.clear()
    await db.highlights.clear()
    await db.favorites.clear()
  }

  static async exportData(): Promise<any> {
    return {
      posts: await db.posts.toArray(),
      bookings: await db.bookings.toArray(),
      profile: await db.profile.toArray(),
      highlights: await db.highlights.toArray(),
      favorites: await db.favorites.toArray()
    }
  }

  static async importData(data: any): Promise<void> {
    if (data.posts) await db.posts.bulkAdd(data.posts)
    if (data.bookings) await db.bookings.bulkAdd(data.bookings)
    if (data.profile) await db.profile.bulkAdd(data.profile)
    if (data.highlights) await db.highlights.bulkAdd(data.highlights)
    if (data.favorites) await db.favorites.bulkAdd(data.favorites)
  }
}

// Initialize database with sample data if empty
export const initializeDatabase = async (): Promise<void> => {
  try {
    // Check if data already exists
    const existingProfile = await DatabaseService.getProfile()
    const existingPosts = await DatabaseService.getAllPosts()
    
    // Only initialize if both profile and posts are empty
    if (!existingProfile && existingPosts.length === 0) {
      // Create default profile
      await DatabaseService.createProfile({
        name: 'Priya Sharma',
        username: 'priya_travels_india',
        bio: '🇮🇳 Indian Travel Blogger & Photographer\n🏔️ Exploring Incredible India one state at a time\n📸 Capturing the beauty of Bharat\n🕉️ Currently in: Goa, India',
        avatar: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjZmY5OTMzIi8+CjxjaXJjbGUgY3g9Ijc1IiBjeT0iNjAiIHI9IjI1IiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMzAgMTIwYzAtMjUgMjAtNDUgNDUtNDVzNDUgMjAgNDUgNDV2MzBIMzB2LTMweiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+',
        website: 'www.incredibleindiatravels.com',
        followers: 25847,
        following: 1205,
        posts: 0,
        verified: true,
        joinedDate: 'January 2021',
        location: 'Goa, India'
      })

      // Import and use the new travel posts
      const { mockTravelPosts } = await import('../data/mockData')
      
      // Convert mockTravelPosts to database format
      for (const post of mockTravelPosts) {
        await DatabaseService.addPost({
          title: post.title,
          location: post.location,
          date: post.date,
          headline: post.story.substring(0, 150) + '...',
          story: post.story,
          images: post.images,
          tags: post.tags,
          author: {
            id: '1',
            name: 'Priya Sharma',
            username: 'priya_travels_india',
            avatar: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiBmaWxsPSIjZmY5OTMzIi8+CjxjaXJjbGUgY3g9Ijc1IiBjeT0iNjAiIHI9IjI1IiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMzAgMTIwYzAtMjUgMjAtNDUgNDUtNDVzNDUgMjAgNDUgNDV2MzBIMzB2LTMweiIgZmlsbD0id2hpdGUiLz4KPC9zdmc+'
          },
          likes: post.likes,
          shares: post.shares,
          comments: post.comments.map((comment: any) => ({
            id: comment.id.toString(),
            author: {
              id: comment.author,
              name: comment.author,
              username: comment.author.toLowerCase().replace(' ', '_'),
              avatar: comment.authorAvatar
            },
            content: comment.content,
            date: comment.timestamp,
            likes: Math.floor(Math.random() * 20) + 1
          }))
        })
      }

      // Add sample highlights
      const sampleHighlights = [
        {
          title: 'Golden Triangle',
          cover: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=80&h=80&fit=crop',
          photos: ['https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=400&fit=crop'],
          location: 'Delhi, Agra, Jaipur',
          date: '2024-10-15',
          description: 'Classic India tour covering iconic monuments',
          postIds: [1, 2, 3]
        },
        {
          title: 'Kerala Backwaters',
          cover: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=80&h=80&fit=crop',
          photos: ['https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=400&h=400&fit=crop'],
          location: 'Kerala, India',
          date: '2024-10-10',
          description: 'Serene houseboat experiences in God\'s Own Country',
          postIds: [2, 4, 10]
        },
        {
          title: 'Rajasthan Desert',
          cover: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=80&h=80&fit=crop',
          photos: ['https://images.unsplash.com/photo-1477587458883-47145ed94245?w=400&h=400&fit=crop'],
          location: 'Rajasthan, India',
          date: '2024-09-28',
          description: 'Desert adventures and royal heritage',
          postIds: [5, 9, 15]
        },
        {
          title: 'Himalayan Adventures',
          cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=80&h=80&fit=crop',
          photos: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop'],
          location: 'Himachal Pradesh',
          date: '2024-09-20',
          description: 'Mountain adventures in the Himalayas',
          postIds: [6, 11, 16]
        },
        {
          title: 'South India Temples',
          cover: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=80&h=80&fit=crop',
          photos: ['https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=400&h=400&fit=crop'],
          location: 'Karnataka, India',
          date: '2024-08-25',
          description: 'Ancient temples and heritage sites',
          postIds: [12, 18, 20]
        }
      ]

      for (const highlight of sampleHighlights) {
        await DatabaseService.addHighlight(highlight)
      }

      console.log('Database initialized with sample data')
    } else {
      console.log('Database already contains data, skipping initialization')
    }
  } catch (error) {
    console.error('Error initializing database:', error)
  }
}

// Function to reset database (useful for development)
export const resetDatabase = async (): Promise<void> => {
  try {
    await DatabaseService.clearAllData()
    await initializeDatabase()
    console.log('Database reset and reinitialized')
  } catch (error) {
    console.error('Error resetting database:', error)
  }
}

// Make cleanup function available globally for debugging
if (typeof window !== 'undefined') {
  (window as any).resetTravelogueDB = resetDatabase
}