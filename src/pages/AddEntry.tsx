import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Calendar, Camera, Tag, Save } from 'lucide-react'

const AddEntry = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    date: '',
    headline: '',
    story: '',
    tags: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save to a database
    console.log('New travel entry:', formData)
    alert('Travel entry saved successfully!')
    navigate('/entries')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div style={{ padding: '40px 0', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{ marginBottom: '40px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '16px', color: '#e4e6ea' }}>
            Add New Travel Entry
          </h1>
          <p style={{ color: '#b0b3b8', fontSize: '1.1rem' }}>
            Share your latest adventure with the world
          </p>
        </div>

        <form onSubmit={handleSubmit} className="card" style={{ padding: '40px' }}>
          <div style={{ marginBottom: '32px' }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '12px',
              fontWeight: '600',
              color: '#e4e6ea'
            }}>
              <Camera size={18} />
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Sunset at Santorini"
              required
              style={{
                width: '100%',
                padding: '16px',
                border: '2px solid #3a3b3c',
                borderRadius: '8px',
                fontSize: '1rem',
                backgroundColor: '#242526',
                color: '#e4e6ea',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#3a3b3c'}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
            <div>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '12px',
                fontWeight: '600',
                color: '#e4e6ea'
              }}>
                <MapPin size={18} />
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g., Santorini, Greece"
                required
                style={{
                  width: '100%',
                  padding: '16px',
                  border: '2px solid #3a3b3c',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  backgroundColor: '#242526',
                  color: '#e4e6ea',
                  transition: 'border-color 0.2s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#3a3b3c'}
              />
            </div>

            <div>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '12px',
                fontWeight: '600',
                color: '#e4e6ea'
              }}>
                <Calendar size={18} />
                Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                style={{
                  width: '100%',
                  padding: '16px',
                  border: '2px solid #3a3b3c',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  backgroundColor: '#242526',
                  color: '#e4e6ea',
                  transition: 'border-color 0.2s ease'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#3a3b3c'}
              />
            </div>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <label style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '12px',
              fontWeight: '600',
              color: '#e4e6ea'
            }}>
              <Tag size={18} />
              Tags
            </label>
            <input
              type="text"
              name="tags"
              value={formData.tags}
              onChange={handleChange}
              placeholder="e.g., sunset, greece, islands, photography (comma separated)"
              style={{
                width: '100%',
                padding: '16px',
                border: '2px solid #3a3b3c',
                borderRadius: '8px',
                fontSize: '1rem',
                backgroundColor: '#242526',
                color: '#e4e6ea',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#3a3b3c'}
            />
          </div>

          <div style={{ marginBottom: '32px' }}>
            <label style={{
              display: 'block',
              marginBottom: '12px',
              fontWeight: '600',
              color: '#e4e6ea'
            }}>
              Headline
            </label>
            <input
              type="text"
              name="headline"
              value={formData.headline}
              onChange={handleChange}
              placeholder="A catchy one-line description of your experience..."
              required
              style={{
                width: '100%',
                padding: '16px',
                border: '2px solid #3a3b3c',
                borderRadius: '8px',
                fontSize: '1rem',
                backgroundColor: '#242526',
                color: '#e4e6ea',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#3a3b3c'}
            />
          </div>

          <div style={{ marginBottom: '32px' }}>
            <label style={{
              display: 'block',
              marginBottom: '12px',
              fontWeight: '600',
              color: '#e4e6ea'
            }}>
              Story
            </label>
            <textarea
              name="story"
              value={formData.story}
              onChange={handleChange}
              placeholder="Tell us the full story of your experience..."
              required
              rows={8}
              style={{
                width: '100%',
                padding: '16px',
                border: '2px solid #3a3b3c',
                borderRadius: '8px',
                fontSize: '1rem',
                backgroundColor: '#242526',
                color: '#e4e6ea',
                resize: 'vertical',
                fontFamily: 'inherit',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#667eea'}
              onBlur={(e) => e.target.style.borderColor = '#3a3b3c'}
            />
          </div>

          <div style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'flex-end'
          }}>
            <button
              type="button"
              onClick={() => navigate('/entries')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Save size={18} />
              Save Entry
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddEntry