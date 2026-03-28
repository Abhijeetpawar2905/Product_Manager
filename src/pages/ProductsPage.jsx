import React from 'react'
import ProductCard from '../components/ProductCard.jsx'
import { useProducts } from '../hooks/useCustomHooks.js'

function ProductsPage() {
  const {
    products,
    loading,
    error,
    search,
    setSearch,
    category,
    setCategory,
    categories,
    page,
    setPage,
    totalPages,
  } = useProducts()

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Product Explorer</h1>

      {/* search and filter bar */}
      <div style={styles.filterRow}>
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={styles.searchInput}
        />
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          style={styles.select}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* loading and error states */}
      {loading && <p style={styles.info}>Loading products...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {/* product grid */}
      {!loading && (
        <div style={styles.grid}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      {!loading && products.length === 0 && (
        <p style={styles.info}>No products found.</p>
      )}

      {/* pagination */}
      {totalPages > 1 && (
        <div style={styles.pagination}>
          <button
            onClick={() => setPage(p => p - 1)}
            disabled={page === 1}
            style={styles.pageBtn}
          >
            Prev
          </button>
          <span style={styles.pageInfo}>Page {page} of {totalPages}</span>
          <button
            onClick={() => setPage(p => p + 1)}
            disabled={page === totalPages}
            style={styles.pageBtn}
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

const styles = {
  page: {
    padding: '24px',
    maxWidth: '1000px',
    margin: '0 auto',
  },
  heading: {
    fontSize: '26px',
    fontWeight: 'bold',
    marginBottom: '16px',
    color: '#222',
  },
  filterRow: {
    display: 'flex',
    gap: '12px',
    marginBottom: '20px',
    flexWrap: 'wrap',
  },
  searchInput: {
    flex: 1,
    minWidth: '200px',
    padding: '8px 12px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '14px',
    outline: 'none',
  },
  select: {
    padding: '8px 12px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '14px',
    outline: 'none',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '16px',
  },
  info: {
    color: '#888',
    fontSize: '14px',
    padding: '30px 0',
  },
  pagination: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
    marginTop: '28px',
  },
  pageBtn: {
    padding: '8px 18px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    background: '#fff',
    fontSize: '14px',
    cursor: 'pointer',
  },
  pageInfo: {
    fontSize: '14px',
    color: '#555',
  },
}

export default ProductsPage
