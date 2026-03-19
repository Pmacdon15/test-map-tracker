import { useCallback, useEffect, useState } from '@lynx-js/react'
import { useNavigate } from 'react-router'

import '../App.css'
import arrow from '../assets/arrow.png'
import lynxLogo from '../assets/lynx-logo.png'
import reactLynxLogo from '../assets/react-logo.png'

export function Home() {
  const navigate = useNavigate()
  const [locationName, setLocationName] = useState('Detecting...')
  const [alterLogo, setAlterLogo] = useState(false)

  useEffect(() => {
    fetch('http://ip-api.com/json/?fields=status,country,city')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'success') {
          setLocationName(`${data.city}, ${data.country}`)
        }
      })
      .catch(() => {
        setLocationName('New York, USA')
      })
  }, [])

  const navigateToTracker = useCallback(() => {
    'background only'
    navigate('/tracker')
  }, [navigate])

  const toggleLogo = useCallback(() => {
    'background only'
    setAlterLogo(prev => !prev)
  }, [])

  return (
    <view style={{ flex: 1 }}>
      <view className='Background' />
      <view className='App'>
        <view className='Banner'>
          <view className='Logo' bindtap={toggleLogo}>
            {alterLogo
              ? <image src={reactLynxLogo} className='Logo--react' />
              : <image src={lynxLogo} className='Logo--lynx' />}
          </view>
          <text className='Title'>MapTracker</text>
          <text className='Subtitle'>Live GPS Tracking</text>
        </view>
        <view className='Content'>
          <image src={arrow} className='Arrow' />
          <text className='Description'>Location: {locationName}</text>
          <view className='Button' bindtap={navigateToTracker}>
            <text className='ButtonText'>Go to Tracker</text>
          </view>
        </view>
        <view style={{ flex: 1 }} />
      </view>
    </view>
  )
}
