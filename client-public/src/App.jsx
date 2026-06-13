import { useEffect, useState, useRef } from 'react';
import Button from './components/Button'
import ProductCard from './components/ProductCard';
import axios from 'axios';
import { toast } from 'sonner';

function App() {
  const [page, setPage] = useState('home')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [listBaju, setListBaju] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [categories, setCategories] = useState([])
  const [pageNumber, setPageNumber] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const abortControllerRef = useRef(null)
  const debounceRef = useRef(null)

  const fetchProduct = async (searchVal, categoryVal, pageVal) => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
    abortControllerRef.current = new AbortController()

    try {
      setLoading(true)
      const response = await axios.get('https://api.p2.gc01aio.foxhub.space/apis/pub/products/products', {
        params: {
          page: pageVal,
          q: searchVal === '' ? null : searchVal,
          i: categoryVal === '' ? null : categoryVal,
          sort: 'DESC',
          limit: 12
        },
        signal: abortControllerRef.current.signal
      })
      setListBaju(response.data.data)
      setTotalPages(response.data.meta.totalPages)
      toast.success('Data Berhasil dimuat!')
    } catch (error) {
      if (axios.isCancel(error)) return
      console.error("Error API:", error.response?.data)
      toast.error('Gagal muat data')
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await axios.get('https://api.p2.gc01aio.foxhub.space/apis/pub/products/categories')
      setCategories(response.data.data)
    } catch (error) {
      console.error("Gagal memuat kategori")
    }
  }

  useEffect(() => {
    fetchCategories()
    fetchProduct('', '', 1)
  }, [])

  useEffect(() => {
    fetchProduct(search, category, pageNumber)
  }, [pageNumber])

  const handleSearchChange = (e) => {
    const value = e.target.value
    setSearch(value)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      setPageNumber(1)
      fetchProduct(value, category, 1)
    }, 500)
  }

  const handleCategoryChange = (e) => {
    const value = e.target.value
    setCategory(value)
    setPageNumber(1)
    fetchProduct(search, value, 1)
  }

  const handleGoToDetail = (baju) => {
    setSelectedProduct(baju)
    setPage('detail')
  }

  const paginationPages = Array.from({ length: totalPages }, (_, i) => i + 1)
    .filter(p => p === 1 || p === totalPages || Math.abs(p - pageNumber) <= 1)
    .reduce((acc, p, idx, arr) => {
      if (idx > 0 && p - arr[idx - 1] > 1) acc.push('...')
      acc.push(p)
      return acc
    }, [])

  return (
    <>
      <div style={{ padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
        
        {page === 'home' && (
          <div>
            <h1 style={{ color: '#393839', fontSize: '20px', fontWeight: 'bold', marginBottom: '5px' }}>ZARA CATALOG</h1>
            <p style={{ color: '#6b7280', fontSize: '13px', marginBottom: '20px' }}>Daftar Pakaian.</p>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <input
                type="text"
                placeholder="Cari produk..."
                value={search}
                onChange={handleSearchChange}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              />
              <select
                value={category}
                onChange={handleCategoryChange}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              >
                <option value="">Semua Kategori</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
            </div>

            {loading ? <p>Loading data...</p> : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', padding: '20px', justifyItems: 'center' }}>
                {listBaju.map((baju) => (
                  <ProductCard
                    key={baju.id}
                    name={baju.name}
                    price={baju.price}
                    description={baju.description}
                    image={baju.imgUrl}
                    onDetail={() => handleGoToDetail(baju)}
                  />
                ))}
              </div>
            )}

            <div style={{ display: 'flex', gap: '5px', alignItems: 'center', marginTop: '20px' }}>
              <button
                onClick={() => setPageNumber(Math.max(1, pageNumber - 1))}
                disabled={pageNumber === 1}
                style={{
                  padding: '8px 16px', borderRadius: '6px', border: '1px solid #ccc',
                  backgroundColor: pageNumber === 1 ? '#e5e7eb' : '#111827',
                  color: pageNumber === 1 ? '#9ca3af' : '#ffffff',
                  cursor: pageNumber === 1 ? 'not-allowed' : 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Prev
              </button>

              {paginationPages.map((item, idx) =>
                item === '...' ? (
                  <span key={`dots-${idx}`} style={{ padding: '0 4px', color: '#6b7280' }}>...</span>
                ) : (
                  <button
                    key={item}
                    onClick={() => setPageNumber(item)}
                    style={{
                      padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc',
                      backgroundColor: pageNumber === item ? '#111827' : '#ffffff',
                      color: pageNumber === item ? '#ffffff' : '#111827',
                      fontWeight: pageNumber === item ? 'bold' : 'normal',
                      cursor: pageNumber === item ? 'default' : 'pointer',
                    }}
                  >
                    {item}
                  </button>
                )
              )}

              <button
                onClick={() => setPageNumber(Math.min(totalPages, pageNumber + 1))}
                disabled={pageNumber === totalPages}
                style={{
                  padding: '8px 16px', borderRadius: '6px', border: '1px solid #ccc',
                  backgroundColor: pageNumber === totalPages ? '#e5e7eb' : '#111827',
                  color: pageNumber === totalPages ? '#9ca3af' : '#ffffff',
                  cursor: pageNumber === totalPages ? 'not-allowed' : 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Next 
              </button>
            </div>
          </div>
        )}

        {page === 'detail' && selectedProduct && (
          <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '8px', border: '1px solid #ddd', maxWidth: '400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Detail Pakaian</h2>
            <img src={selectedProduct.imgUrl} alt={selectedProduct.name} style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '6px', marginBottom: '15px' }} />
            <h3 style={{ fontSize: '16px', margin: '0 0 5px 0', fontWeight: 'bold' }}>{selectedProduct.name}</h3>
            <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#10b981', margin: '0 0 10px 0' }}>{selectedProduct.price}</p>
            <h4 style={{ margin: '15px 0 5px 0', fontSize: '12px', color: '#374151' }}>Deskripsi:</h4>
            <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 20px 0' }}>{selectedProduct.description}</p>
            <Button text="Kembali ke Katalog" color="black" onClick={() => setPage('home')} />
          </div>
        )}

      </div>
    </>
  )
}

export default App