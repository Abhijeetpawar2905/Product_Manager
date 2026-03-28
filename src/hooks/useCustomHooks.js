import { useState, useEffect } from 'react'

// Hook 1: useFetch - fetch any URL
export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!url) return
    setLoading(true)
    setError(null)

    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then(json => {
        setData(json)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [url])

  return { data, loading, error }
}

// Hook 2: useDebounce - delay search input
export function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}

// Hook 3: useProducts - encapsulates product fetching + filtering + search + pagination
export function useProducts() {
  const { data, loading, error } = useFetch('https://fakestoreapi.com/products')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All Categories')
  const [page, setPage] = useState(1)
  const perPage = 8

  const debouncedSearch = useDebounce(search, 400)

  const products = data || []

  // get unique categories
  const categories = ['All Categories', ...new Set(products.map(p => p.category))]

  // filter products
  const filtered = products.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    const matchCat = category === 'All Categories' || p.category === category
    return matchSearch && matchCat
  })

  // pagination
  const totalPages = Math.ceil(filtered.length / perPage)
  const paginated = filtered.slice((page - 1) * perPage, page * perPage)

  // reset to page 1 when filters change
  useEffect(() => { setPage(1) }, [debouncedSearch, category])

  return {
    products: paginated,
    allFiltered: filtered,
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
  }
}

// Hook 4: useCartTotal - calculates cart total
export function useCartTotal(cartItems) {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  return { total: total.toFixed(2), count }
}
