import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">404 - Page Not Found</h2>
      <p className="text-gray-400 mb-8 max-w-md">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-5 py-2 rounded-md bg-sky-500/90 text-white font-medium hover:bg-sky-500 transition"
      >
        Back To Home
      </Link>
    </div>
  )
}
