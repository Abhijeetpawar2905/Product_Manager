import React from 'react'
import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.heading}>Welcome to ProductExplorer</h1>
        <p style={styles.sub}>
          Discover the best products at unbeatable prices. Electronics, Jewelry, Fashion, and more!
        </p>
        <Link to="/products" style={styles.btn}>Start Shopping</Link>
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: '80vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  hero: {
    textAlign: 'center',
    maxWidth: '480px',
    padding: '40px 20px',
  },
  heading: {
    fontSize: '30px',
    fontWeight: 'bold',
    color: '#222',
    marginBottom: '14px',
  },
  sub: {
    fontSize: '15px',
    color: '#555',
    lineHeight: '1.6',
    marginBottom: '24px',
  },
  btn: {
    display: 'inline-block',
    padding: '12px 28px',
    background: '#222',
    color: '#fff',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '15px',
  },
}

export default HomePage
