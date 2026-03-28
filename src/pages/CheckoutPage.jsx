import React, { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { useCartTotal } from '../hooks/useCustomHooks.js'

function CheckoutPage() {
  const { cartItems, removeFromCart } = useCart()
  const { total } = useCartTotal(cartItems)

  // checkout form uses local state (as required by assignment)
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
  })
  const [orderPlaced, setOrderPlaced] = useState(false)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    // clear cart and show success
    cartItems.forEach(item => removeFromCart(item.id))
    setOrderPlaced(true)
  }

  // order success screen
  if (orderPlaced) {
    return (
      <div style={styles.success}>
        <h2 style={styles.successTitle}>🎉 Order Placed Successfully!</h2>
        <p style={styles.successSub}>Thank you for your purchase.</p>
      </div>
    )
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Checkout</h2>
      <p style={styles.total}>Order Total: ${total}</p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
          style={styles.input}
          required
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email Address"
          type="email"
          style={styles.input}
          required
        />
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Delivery Address"
          rows={3}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.placeBtn}>Place Order</button>
      </form>
    </div>
  )
}

const styles = {
  page: {
    padding: '24px',
    maxWidth: '460px',
    margin: '0 auto',
  },
  heading: {
    fontSize: '22px',
    fontWeight: 'bold',
    marginBottom: '6px',
    color: '#222',
  },
  total: {
    fontSize: '15px',
    color: '#555',
    marginBottom: '18px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  input: {
    padding: '10px 12px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '14px',
    outline: 'none',
    resize: 'vertical',
  },
  placeBtn: {
    padding: '11px',
    background: '#222',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    fontWeight: 'bold',
    fontSize: '15px',
    marginTop: '4px',
  },
  success: {
    textAlign: 'center',
    padding: '80px 20px',
  },
  successTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#222',
    marginBottom: '10px',
  },
  successSub: {
    fontSize: '15px',
    color: '#666',
  },
}

export default CheckoutPage
