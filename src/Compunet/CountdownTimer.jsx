import React, { useState, useEffect } from 'react'
import formatTimer from '../Utility/formatTimer'
import '../Page/CountdownTimer.css'

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(30 * 60)

  useEffect(() => {
    if (timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft]) 

  return (
    <div className='card'>
      <h2 className='title'>🔥 تخفیف ویژه بهاره🔥</h2>
      {timeLeft > 0 ? (
        <p className='tsx'>
          زمان باقی مانده: <span className='time'>{formatTimer(timeLeft)}</span>
        </p>
      ) : (
        <p>End time</p>
      )}
      <button className='btn'> دریافت تخفیف</button>
    </div>
  )
}
