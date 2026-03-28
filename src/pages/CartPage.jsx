import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useCartTotal } from '../hooks/useCustomHooks.js'

function CartPage() {
  const { cartItems, removeFromCart, updateQuantity } = useCart()
  const { total } = useCartTotal(cartItems)

  if (cartItems.length === 0) {
    return (
      <div style={styles.empty}>
        <p style={styles.emptyText}>Your cart is empty.</p>
        <Link to="/products" style={styles.shopLink}>Continue Shopping</Link>
      </div>
    )
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Your Shopping Cart</h1>

      {/* list of cart items */}
      {cartItems.map(item => (
        <div key={item.id} style={styles.row}>
          <img src={item.image} alt={item.title} style={styles.img} />

          <div style={styles.itemInfo}>
            <p style={styles.itemTitle}>{item.title}</p>
            <p style={styles.itemPrice}>${item.price}</p>
          </div>

          {/* quantity controls - managed with local state in cart page */}
          <div style={styles.qtyRow}>
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              style={styles.qtyBtn}
            >-</button>
            <span style={styles.qty}>{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              style={styles.qtyBtn}
            >+</button>
          </div>

          <button onClick={() => removeFromCart(item.id)} style={styles.removeBtn}>
            Remove
          </button>
        </div>
      ))}

      {/* total */}
      <div style={styles.totalRow}>
        <span style={styles.totalLabel}>Total: ${total}</span>
      </div>

      <Link to="/checkout" style={styles.checkoutBtn}>
        Proceed to Checkout
      </Link>
    </div>
  )
}

const styles = {
  page: {
    padding: '24px',
    maxWidth: '700px',
    margin: '0 auto',
  },
  heading: {
    fontSize: '24px',
    fontWeight: 'bold',
    marginBottom: '20px',
    color: '#222',
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '14px 0',
    borderBottom: '1px solid #eee',
  },
  img: {
    width: '70px',
    height: '70px',
    objectFit: 'contain',
    flexShrink: 0,
  },
  itemInfo: {
    flex: 1,
  },
  itemTitle: {
    fontSize: '14px',
    color: '#333',
    marginBottom: '4px',
    lineHeight: '1.3',
  },
  itemPrice: {
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#222',
  },
  qtyRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  qtyBtn: {
    width: '28px',
    height: '28px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    background: '#fff',
    fontSize: '16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qty: {
    fontSize: '15px',
    minWidth: '24px',
    textAlign: 'center',
  },
  removeBtn: {
    padding: '5px 12px',
    background: 'transparent',
    border: 'none',
    color: '#dc3545',
    fontSize: '13px',
    fontWeight: 'bold',
  },
  totalRow: {
    textAlign: 'right',
    marginTop: '16px',
    marginBottom: '14px',
  },
  totalLabel: {
    fontSize: '17px',
    fontWeight: 'bold',
    color: '#222',
  },
  checkoutBtn: {
    display: 'block',
    width: 'fit-content',
    marginLeft: 'auto',
    padding: '10px 24px',
    background: '#ff9900',
    color: '#fff',
    borderRadius: '4px',
    fontWeight: 'bold',
    fontSize: '15px',
  },
  empty: {
    textAlign: 'center',
    padding: '60px 20px',
  },
  emptyText: {
    fontSize: '18px',
    color: '#888',
    marginBottom: '14px',
  },
  shopLink: {
    color: '#007bff',
    fontSize: '15px',
  },
}

export default CartPage
