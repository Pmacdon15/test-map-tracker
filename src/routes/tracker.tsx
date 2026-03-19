import { useEffect, useState, useMemo } from '@lynx-js/react'
import { useNavigate } from 'react-router'
import '../App.css'

export function Tracker() {
  const navigate = useNavigate()

  const [isTracking, setIsTracking] = useState(false)
  const [locationName, setLocationName] = useState('Locating...')
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>(null)

  // 🌍 Get GPS
  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCurrentLocation({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          })
          setLocationName('Live Location')
        },
        () => fallback()
      )
    } else {
      fallback()
    }
  }, [])

  const fallback = () => {
    const calgary = { lat: 51.0447, lng: -114.0719 }
    setCurrentLocation(calgary)
    setLocationName('Calgary, CA')
  }

  // 🚶 Simulated movement
  useEffect(() => {
    let interval: any

    if (isTracking && currentLocation) {
      interval = setInterval(() => {
        setCurrentLocation((prev) => {
          if (!prev) return prev
          return {
            lat: prev.lat + (Math.random() - 0.5) * 0.0002,
            lng: prev.lng + (Math.random() - 0.5) * 0.0002,
          }
        })
      }, 4000)
    }

    return () => clearInterval(interval)
  }, [isTracking, currentLocation])

  // 🗺️ Static map (RELIABLE PROVIDER)
  const mapUrl = useMemo(() => {
    if (!currentLocation) return ''

    const { lat, lng } = currentLocation

    return `https://staticmap.openstreetmap.de/staticmap.php?center=${lat},${lng}&zoom=14&size=400x300&markers=${lat},${lng},red-pushpin`
  }, [currentLocation])

  return (
    <view className="App">
      <view className="Background" />

      <view className="TrackerPage">
        <view className="Header">
          <view className="BackButton" bindtap={() => navigate('/')}>
            <text style={{ fontSize: '24px' }}>←</text>
          </view>
          <text className="PageTitle">GPS Tracker</text>
        </view>

        {/* 🗺️ MAP (LYNX SAFE) */}
        <view
          style={{
            width: '90%',
            height: '300px',
            overflow: 'hidden',
            borderRadius: '12px',
          }}
        >
          {mapUrl ? (
            <image
              src={mapUrl}
              style={{ width: '100%', height: '100%' }}
              mode="aspectFill"
            />
          ) : (
            <text>Loading map...</text>
          )}
        </view>

        {/* 📍 Info */}
        <view className="StatusCard">
          <text className="StatusLabel">Current Location</text>
          <text className="StatusValue">{locationName}</text>

          {currentLocation && (
            <view style={{ marginTop: '10px' }}>
              <text className="StatusLabel">Coordinates</text>
              <text className="StatusValue">
                {currentLocation.lat.toFixed(5)}, {currentLocation.lng.toFixed(5)}
              </text>
            </view>
          )}
        </view>

        {/* 🎮 Controls */}
        <view className="Controls">
          <view
            className={`TrackButton ${isTracking ? 'TrackButton--active' : ''}`}
            bindtap={() => setIsTracking(!isTracking)}
          >
            <text className="TrackButtonText">
              {isTracking ? 'Stop Tracking' : 'Start Tracking'}
            </text>
          </view>
        </view>
      </view>
    </view>
  )
}