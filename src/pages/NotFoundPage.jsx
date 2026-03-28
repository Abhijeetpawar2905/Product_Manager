import React from 'react'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <h2 style={{ fontSize: '36px', marginBottom: '10px' }}>404</h2>
      <p style={{ color: '#666', marginBottom: '16px' }}>Page not found.</p>
      <Link to="/" style={{ color: '#007bff' }}>Go Home</Link>
    </div>
  )
}

export default NotFoundPage
