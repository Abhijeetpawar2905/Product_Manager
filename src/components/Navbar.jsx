import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

function Navbar() {
  const { totalItems } = useCart()

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>ProductExplorer</Link>
      <div style={styles.links}>
        <Link to="/products" style={styles.link}>Shop</Link>
        <Link to="/cart" style={styles.cartLink}>
          🛒 Cart ({totalItems})
        </Link>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 24px',
    background: '#222',
    color: '#fff',
  },
  brand: {
    fontWeight: 'bold',
    fontSize: '18px',
    color: '#fff',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  link: {
    color: '#fff',
    fontSize: '15px',
  },
  cartLink: {
    color: '#fff',
    fontSize: '15px',
  },
}

export default Navbar
