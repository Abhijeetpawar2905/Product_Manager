import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useFetch } from '../hooks/useCustomHooks.js'
import { useCart } from '../context/CartContext.jsx'

function ProductDetailPage() {
  const { id } = useParams()
  const { data: product, loading, error } = useFetch(`https://fakestoreapi.com/products/${id}`)
  const { addToCart } = useCart()

  if (loading) return <p style={styles.info}>Loading product...</p>
  if (error) return <p style={{ color: 'red', padding: '24px' }}>Error: {error}</p>
  if (!product) return null

  return (
    <div style={styles.page}>
      <Link to="/products" style={styles.back}>← Back to Products</Link>

      <div style={styles.card}>
        <img src={product.image} alt={product.title} style={styles.img} />
        <div style={styles.info}>
          <p style={styles.category}>{product.category}</p>
          <h2 style={styles.title}>{product.title}</h2>
          <p style={styles.price}>${product.price}</p>
          <p style={styles.desc}>{product.description}</p>
          <p style={styles.rating}>
            ⭐ {product.rating?.rate} ({product.rating?.count} reviews)
          </p>
          <button onClick={() => addToCart(product)} style={styles.addBtn}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  page: {
    padding: '24px',
    maxWidth: '800px',
    margin: '0 auto',
  },
  back: {
    fontSize: '14px',
    color: '#007bff',
    display: 'inline-block',
    marginBottom: '20px',
  },
  card: {
    display: 'flex',
    gap: '30px',
    flexWrap: 'wrap',
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '24px',
  },
  img: {
    width: '220px',
    height: '220px',
    objectFit: 'contain',
  },
  info: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  category: {
    fontSize: '12px',
    color: '#888',
    textTransform: 'capitalize',
  },
  title: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#222',
    lineHeight: '1.4',
  },
  price: {
    fontSize: '22px',
    fontWeight: 'bold',
    color: '#222',
  },
  desc: {
    fontSize: '14px',
    color: '#555',
    lineHeight: '1.6',
  },
  rating: {
    fontSize: '14px',
    color: '#555',
  },
  addBtn: {
    padding: '10px 20px',
    background: '#ff9900',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontWeight: 'bold',
    fontSize: '14px',
    width: 'fit-content',
    marginTop: '6px',
  },
}

export default ProductDetailPage
