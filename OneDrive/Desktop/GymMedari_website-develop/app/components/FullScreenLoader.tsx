'use client'

import React from 'react'
import LottieLoader from './LottieLoader'

interface FullScreenLoaderProps {
  loading: boolean
  message?: string
}

const FullScreenLoader: React.FC<FullScreenLoaderProps> = ({ 
  loading, 
  message = 'Loading...' 
}) => {
  if (!loading) return null

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black bg-opacity-80 backdrop-blur-md">
      <LottieLoader size={300} />
      <p className="mt-4 text-lg font-medium text-white">{message}</p>
    </div>
  )
}

export default FullScreenLoader