'use client'

import React from 'react'
import Lottie from 'lottie-react'
import loaderAnimation from '../../public/loader-animation.json'

interface LottieLoaderProps {
  size?: number
  className?: string
}

const LottieLoader: React.FC<LottieLoaderProps> = ({ 
  size = 200, 
  className = '' 
}) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <Lottie 
        animationData={loaderAnimation}
        loop={true}
        style={{ width: size, height: size }}
      />
    </div>
  )
}

export default LottieLoader