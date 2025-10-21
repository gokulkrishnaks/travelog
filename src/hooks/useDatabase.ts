import { useState, useEffect } from 'react'
import { DatabaseService, TravelPost, UserProfile, TravelHighlight, Booking } from '../database/db'

// Hook for posts
export const usePosts = () => {
  const [posts, setPosts] = useState<TravelPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadPosts = async () => {
    try {
      console.log('Loading posts from database...')
      setLoading(true)
      const allPosts = await DatabaseService.getAllPosts()
      console.log('Posts loaded:', allPosts.length)
      setPosts(allPosts)
      setError(null)
    } catch (err) {
      setError('Failed to load posts')
      console.error('Error loading posts:', err)
    } finally {
      setLoading(false)
    }
  }

  const addPost = async (post: Omit<TravelPost, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      await DatabaseService.addPost(post)
      await loadPosts() // Refresh posts
      return true
    } catch (err) {
      setError('Failed to add post')
      console.error('Error adding post:', err)
      return false
    }
  }

  const updatePost = async (id: number, updates: Partial<TravelPost>) => {
    try {
      await DatabaseService.updatePost(id, updates)
      await loadPosts() // Refresh posts
      return true
    } catch (err) {
      setError('Failed to update post')
      console.error('Error updating post:', err)
      return false
    }
  }

  const deletePost = async (id: number) => {
    try {
      await DatabaseService.deletePost(id)
      await loadPosts() // Refresh posts
      return true
    } catch (err) {
      setError('Failed to delete post')
      console.error('Error deleting post:', err)
      return false
    }
  }

  const searchPosts = async (query: string) => {
    try {
      setLoading(true)
      const results = await DatabaseService.searchPosts(query)
      setPosts(results)
      setError(null)
    } catch (err) {
      setError('Failed to search posts')
      console.error('Error searching posts:', err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadPosts()
  }, [])

  return {
    posts,
    loading,
    error,
    addPost,
    updatePost,
    deletePost,
    searchPosts,
    refreshPosts: loadPosts
  }
}

// Hook for user profile
export const useProfile = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadProfile = async () => {
    try {
      setLoading(true)
      const userProfile = await DatabaseService.getProfile()
      setProfile(userProfile || null)
      setError(null)
    } catch (err) {
      setError('Failed to load profile')
      console.error('Error loading profile:', err)
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async (updates: Partial<UserProfile>) => {
    try {
      await DatabaseService.updateProfile(updates)
      await loadProfile() // Refresh profile
      return true
    } catch (err) {
      setError('Failed to update profile')
      console.error('Error updating profile:', err)
      return false
    }
  }

  useEffect(() => {
    loadProfile()
  }, [])

  return {
    profile,
    loading,
    error,
    updateProfile,
    refreshProfile: loadProfile
  }
}

// Hook for highlights
export const useHighlights = () => {
  const [highlights, setHighlights] = useState<TravelHighlight[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadHighlights = async () => {
    try {
      setLoading(true)
      const allHighlights = await DatabaseService.getAllHighlights()
      setHighlights(allHighlights)
      setError(null)
    } catch (err) {
      setError('Failed to load highlights')
      console.error('Error loading highlights:', err)
    } finally {
      setLoading(false)
    }
  }

  const addHighlight = async (highlight: Omit<TravelHighlight, 'id' | 'createdAt'>) => {
    try {
      await DatabaseService.addHighlight(highlight)
      await loadHighlights() // Refresh highlights
      return true
    } catch (err) {
      setError('Failed to add highlight')
      console.error('Error adding highlight:', err)
      return false
    }
  }

  useEffect(() => {
    loadHighlights()
  }, [])

  return {
    highlights,
    loading,
    error,
    addHighlight,
    refreshHighlights: loadHighlights
  }
}

// Hook for bookings
export const useBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadBookings = async () => {
    try {
      setLoading(true)
      const allBookings = await DatabaseService.getAllBookings()
      setBookings(allBookings)
      setError(null)
    } catch (err) {
      setError('Failed to load bookings')
      console.error('Error loading bookings:', err)
    } finally {
      setLoading(false)
    }
  }

  const addBooking = async (booking: Omit<Booking, 'id' | 'createdAt'>) => {
    try {
      const id = await DatabaseService.addBooking(booking)
      await loadBookings() // Refresh bookings
      return id
    } catch (err) {
      setError('Failed to add booking')
      console.error('Error adding booking:', err)
      return null
    }
  }

  const updateBookingStatus = async (id: number, status: Booking['status']) => {
    try {
      await DatabaseService.updateBookingStatus(id, status)
      await loadBookings() // Refresh bookings
      return true
    } catch (err) {
      setError('Failed to update booking')
      console.error('Error updating booking:', err)
      return false
    }
  }

  useEffect(() => {
    loadBookings()
  }, [])

  return {
    bookings,
    loading,
    error,
    addBooking,
    updateBookingStatus,
    refreshBookings: loadBookings
  }
}

// Hook for favorites
export const useFavorites = (userId: string = '1') => {
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [loading, setLoading] = useState(true)

  const loadFavorites = async () => {
    try {
      setLoading(true)
      const userFavorites = await DatabaseService.getFavorites()
      const favoriteIds = new Set(userFavorites.map(fav => `${fav.itemType}-${fav.itemId}`))
      setFavorites(favoriteIds)
    } catch (err) {
      console.error('Error loading favorites:', err)
    } finally {
      setLoading(false)
    }
  }

  const toggleFavorite = async (itemType: 'post' | 'accommodation' | 'package' | 'guide' | 'ticket', itemId: string) => {
    const favoriteKey = `${itemType}-${itemId}`
    const isFavorited = favorites.has(favoriteKey)

    try {
      if (isFavorited) {
        await DatabaseService.removeFavorite(itemType, itemId)
        setFavorites(prev => {
          const newSet = new Set(prev)
          newSet.delete(favoriteKey)
          return newSet
        })
      } else {
        await DatabaseService.addFavorite({ itemType, itemId, itemData: {} })
        setFavorites(prev => new Set(prev).add(favoriteKey))
      }
      return true
    } catch (err) {
      console.error('Error toggling favorite:', err)
      return false
    }
  }

  const isFavorite = (itemType: 'post' | 'accommodation' | 'package' | 'guide' | 'ticket', itemId: string) => {
    return favorites.has(`${itemType}-${itemId}`)
  }

  useEffect(() => {
    loadFavorites()
  }, [userId])

  return {
    favorites,
    loading,
    toggleFavorite,
    isFavorite,
    refreshFavorites: loadFavorites
  }
}