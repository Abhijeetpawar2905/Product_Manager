import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

// ProductCard receives product as prop (as required by assignment)
function ProductCard({ product }) {
  const { addToCart } = useCart()

  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.title} style={styles.img} />
      <p style={styles.title}>{product.title}</p>
      <p style={styles.price}>${product.price}</p>
      <Link to={`/products/${product.id}`} style={styles.viewLink}>View Details</Link>
      <button onClick={() => addToCart(product)} style={styles.addBtn}>
        Add to Cart
      </button>
    </div>
  )
}

const styles = {
  card: {
    border: '1px solid #ddd',
    borderRadius: '6px',
    padding: '14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    background: '#fff',
  },
  img: {
    width: '100%',
    height: '160px',
    objectFit: 'contain',
  },
  title: {
    fontSize: '13px',
    color: '#333',
    lineHeight: '1.4',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  price: {
    fontWeight: 'bold',
    fontSize: '15px',
    color: '#222',
  },
  viewLink: {
    fontSize: '13px',
    color: '#007bff',
  },
  addBtn: {
    padding: '8px',
    background: '#ff9900',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontWeight: 'bold',
    fontSize: '13px',
    marginTop: '4px',
  },
}

export default ProductCard
