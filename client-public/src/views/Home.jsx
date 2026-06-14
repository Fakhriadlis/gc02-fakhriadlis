import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';
import ProductCard from '../components/ProductCard';

function Home() {
  const navigate = useNavigate();
  const [listBaju, setListBaju] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [categories, setCategories] = useState([]);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const abortControllerRef = useRef(null);
  const debounceRef = useRef(null);

  const fetchProduct = async (searchVal, categoryVal, pageVal) => {
    if (abortControllerRef.current) abortControllerRef.current.abort();
    abortControllerRef.current = new AbortController();

    try {
      setLoading(true);
      const response = await axios.get('https://api.p2.gc01aio.foxhub.space/apis/pub/products/products', {
        params: {
          page: pageVal,
          q: searchVal === '' ? null : searchVal,
          i: categoryVal === '' ? null : categoryVal,
          sort: 'DESC',
          limit: 12
        },
        signal: abortControllerRef.current.signal
      });
      setListBaju(response.data.data);
      setTotalPages(response.data.meta.totalPages);
    } catch (error) {
      if (axios.isCancel(error)) return;
      console.error("Error API:", error.response?.data);
      toast.error('Gagal muat data');
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get('https://api.p2.gc01aio.foxhub.space/apis/pub/products/categories');
      setCategories(response.data.data);
    } catch (error) {
      console.error("Gagal memuat kategori");
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchProduct('', '', 1);
  }, []);

  useEffect(() => {
    fetchProduct(search, category, pageNumber);
  }, [pageNumber]);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setPageNumber(1);
      fetchProduct(value, category, 1);
    }, 500);
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setCategory(value);
    setPageNumber(1);
    fetchProduct(search, value, 1);
  };

  const paginationPages = Array.from({ length: totalPages }, (_, i) => i + 1)
    .filter(p => p === 1 || p === totalPages || Math.abs(p - pageNumber) <= 1)
    .reduce((acc, p, idx, arr) => {
      if (idx > 0 && p - arr[idx - 1] > 1) acc.push('...');
      acc.push(p);
      return acc;
    }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      <div style={{backgroundColor: '#111827', color: 'white', padding: '40px 20px', textAlign: 'center', marginBottom: '30px', borderRadius: '0 0 15px 15px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                <h1 style={{ fontSize: '32px', fontWeight: 'bold', margin: '0 0 10px 0', letterSpacing: '2px' }}>ZARA CATALOG</h1>
                <p style={{ fontSize: '14px', color: '#d1d5db', margin: 0 }}>Temukan koleksi pakaian terbaik kami.</p>
                </div>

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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', justifyItems: 'center' }}>
          {listBaju.map((baju) => (
            <ProductCard
              key={baju.id}
              name={baju.name}
              price={baju.price}
              description={baju.description}
              image={baju.imgUrl}
              onDetail={() => navigate(`/product/${baju.id}`)}
            />
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: '5px', alignItems: 'center', marginTop: '20px' }}>
        <button
          onClick={() => setPageNumber(Math.max(1, pageNumber - 1))}
          disabled={pageNumber === 1}
          style={{ padding: '8px 16px', borderRadius: '6px', cursor: pageNumber === 1 ? 'not-allowed' : 'pointer' }}
        >
          Prev
        </button>

        {paginationPages.map((item, idx) =>
          item === '...' ? (
            <span key={`dots-${idx}`} style={{ padding: '0 4px' }}>...</span>
          ) : (
            <button
              key={item}
              onClick={() => setPageNumber(item)}
              style={{ padding: '8px 12px', borderRadius: '6px', backgroundColor: pageNumber === item ? '#111827' : '#ffffff', color: pageNumber === item ? '#ffffff' : '#111827' }}
            >
              {item}
            </button>
          )
        )}

        <button
          onClick={() => setPageNumber(Math.min(totalPages, pageNumber + 1))}
          disabled={pageNumber === totalPages}
          style={{ padding: '8px 16px', borderRadius: '6px', cursor: pageNumber === totalPages ? 'not-allowed' : 'pointer' }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Home;