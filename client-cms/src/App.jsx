import { useEffect, useState } from "react";
import axios from "axios";
import { toast, Toaster } from "sonner";
import Button from "./components/Button";

const BASE_URL = 'https://api.p2.gc01aio.foxhub.space';

function App() {
  const [page, setPage] = useState('login');
  const [token, setToken] = useState(localStorage.getItem('token') || '');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [listProduk, setListProduk] = useState([]);
  const [categories, setCategories] = useState([]);


  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');


  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);


  const handleLogin = async () => {
    try {
      const response = await axios.post(`${BASE_URL}/apis/auth/login`, { email, password });
      const t = response.data.token;
      localStorage.setItem('token', t);
      setToken(t);
      toast.success('Login berhasil!');
      setPage('list');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login gagal');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
    setPage('login');
    toast.success('Logout berhasil!');
  };

 
  const fetchProduk = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/apis/products/products`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        params: { search: debouncedSearch }
      });
   
      setListProduk(response.data.data || response.data);
    } catch (error) {
      console.error(error);
      toast.error('Gagal memuat produk');
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/apis/products/categories`);
      setCategories(response.data.data || response.data);
    } catch (error) {
      console.error('Gagal memuat kategori');
    }
  };


  useEffect(() => {
    if (token) {
      fetchProduk();
      fetchCategories();
    }
  }, [token, debouncedSearch]);

  return (
    <>
      <Toaster position="top-right" />
      <div style={{ padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh' }}>
        

        {page !== 'login' && (
          <div style={{ display: 'flex', background: '#1f2937', color: '#fff', padding: '10px 20px', borderRadius: '6px', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <span style={{ fontWeight: 'bold' }}>ZARA ADMIN</span>
            <div style={{ display: 'flex', gap: '15px', fontSize: '14px' }}>
              <span style={{ cursor: 'pointer', textDecoration: 'underline' }} onClick={fetchProduk}>Products</span>
              <span style={{ cursor: 'pointer', color: '#f87171' }} onClick={handleLogout}>Logout</span>
            </div>
          </div>
        )}

       
        {page === 'login' && (
          <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', maxWidth: '400px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '15px' }}>Login</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }} />
              <Button text="Sign In" color="black" onClick={handleLogin} />
            </div>
          </div>
        )}

   
        {page === 'list' && (
          <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #ddd' }}>
            <input 
              placeholder="Cari produk..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              style={{ marginBottom: '15px', padding: '8px', width: '100%' }}
            />
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f4f6', textAlign: 'left' }}>
                  <th style={{ padding: '10px' }}>Gambar</th>
                  <th style={{ padding: '10px' }}>Nama</th>
                  <th style={{ padding: '10px' }}>Harga</th>
                </tr>
              </thead>
              <tbody>
                {listProduk.map((produk) => (
                  <tr key={produk.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px' }}><img src={produk.imgUrl} style={{ width: '50px', height: '50px', objectFit: 'cover' }} /></td>
                    <td style={{ padding: '10px' }}>{produk.name}</td>
                    <td style={{ padding: '10px' }}>Rp {produk.price?.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}

export default App;