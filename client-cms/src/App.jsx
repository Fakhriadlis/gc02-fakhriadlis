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
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [categories, setCategories] = useState([]);
  
  const [formName, setFormName] = useState('')
  const [formPrice, setFormPrice] = useState('')
  const [formDescription, setFormDescription] = useState('')
  const [formCategoryId, setFormCategoryId] = useState('')
  const [formImgUrl, setFormImgUrl] = useState('')
  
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
    

    const t = response.data.data.token; 
    
    if (t) {
      localStorage.setItem('token', t);
      setToken(t);
      toast.success('Login berhasil!');
      setPage('list');

      fetchProduk(); 
    } else {
      toast.error('Login error');
    }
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
        params: { q: debouncedSearch || '' }
      });
      search

      console.log("Data dari server:", response.data);
   
      setListProduk(response.data.data || response.data);
    } catch (error) {
      console.error(error);
      if (error.response?.status !== 429) toast.error('Gagal memuat produk');
   }
  };

 const fetchCategories = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await axios.get(`${BASE_URL}/apis/products/categories`, {
      headers: { Authorization: `Bearer ${token}` }
    });

    console.log("Data Kategori:", response.data);

  
    setCategories(response.data.data || response.data);
  } catch (error) {
    console.error('Gagal memuat kategori:', error);
    toast.error('Gagal memuat kategori');
  }
};

  const handleAdd = () => {
     setSelectedProduct(null)
     setFormName('')
     setFormPrice('')
     setFormDescription('')
     setFormImgUrl('')
     setPage('form')
  }

  const handleEdit = (produk) => {
    setSelectedProduct(produk)
    setFormName(produk.name)
    setFormPrice(produk.price)
    setFormDescription(produk.description)
    setFormCategoryId(produk.categoryId)
    setFormImgUrl(produk.imgUrl)
    setPage('form')
  }

    const handleSave = async () => {
    try {
      const body = {
        name: formName,
        price: Number(formPrice),
        description: formDescription,
        categoryId: Number(formCategoryId),
        imgUrl: formImgUrl
      }
      const headers = { Authorization: `Bearer ${localStorage.getItem('token')}` }

      if (selectedProduct) {
        await axios.put(`${BASE_URL}/apis/products/products/${selectedProduct.id}`, body, { headers })
        toast.success('Produk berhasil diupdate!')
      } else {
        await axios.post(`${BASE_URL}/apis/products/products`, body, { headers }) 
        toast.success('Produk berhasil ditambahkan!')
      }
      fetchProduk()
      setPage('list')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal menyimpan produk')
    }
  }

  const handleDelete = async (id) => {
  if (window.confirm("Yakin ingin menghapus produk ini?")) {
    try {
      const headers = { Authorization: `Bearer ${localStorage.getItem('token')}` };
      await axios.delete(`${BASE_URL}/apis/products/products/${id}`, { headers });
      toast.success('Produk berhasil dihapus!');
      fetchProduk();
    } catch (error) {
      toast.error('Gagal menghapus produk');
    }
  }
};

const handleUploadImage = async (id, file) => {
  if (!file) {
    toast.error("Pilih file terlebih dahulu!");
    return;
  }
  
  console.log("Mengirim file:", file);
  try {
    const formData = new FormData();
    formData.append('file', file); 
    const headers = { 
      Authorization: `Bearer ${localStorage.getItem('token')}`,

    };
    await axios.patch(`${BASE_URL}/apis/products/products/${id}`, formData, { headers });
    toast.success('Gambar berhasil diupdate!');
    fetchProduk();
  } catch (error) {
    console.error("Error Detail:", error.response?.data);
    toast.error('Gagal upload gambar');
  }
};



  useEffect(() => {
  if (token) {
    fetchCategories();
  }
}, [token]);


useEffect(() => {
  if (token) {
    fetchProduk();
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
              <span style={{ cursor: 'pointer', textDecoration: 'underline' }} onClick={() => { fetchProduk(); setPage('list'); }}>Products</span>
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
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
              <input 
                placeholder="Cari produk..." 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                style={{ padding: '8px', width: '70%' }}
              />
              <Button text="+ Tambah Produk" color="black" onClick={handleAdd} />
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
         
              <tbody>
          
                {listProduk
                  .filter((produk) => 
                    produk.name.toLowerCase().includes(search.toLowerCase())
                  )
                  .map((produk) => (
                    <tr key={produk.id} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '10px' }}><img src={produk.imgUrl} style={{ width: '50px', height: '50px', objectFit: 'cover' }} /></td>
                      <td style={{ padding: '10px' }}>{produk.name}</td>
                      <td style={{ padding: '10px' }}>Rp {produk.price?.toLocaleString()}</td>
                      <td style={{ padding: '10px' }}>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <button onClick={() => handleEdit(produk)} style={{ cursor: 'pointer' }}>Edit</button>
                        <button onClick={() => handleDelete(produk.id)} style={{ cursor: 'pointer', color: 'red' }}>Delete</button>
                        <label style={{ cursor: 'pointer', padding: '5px 10px', backgroundColor: '#e5e7eb', borderRadius: '4px', fontSize: '12px' }}>
                          Upload
                          <input 
                            type="file" 
                            onChange={(e) => handleUploadImage(produk.id, e.target.files[0])}
                            style={{ display: 'none' }} 
                          />
                        </label>
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}

        {page === 'form' && (
          <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '6px', maxWidth: '450px', margin: '0 auto'}}>
              <h3 style={{ fontSize: '16px', fontWeight:'bold', marginTop: '15px'}}>{selectedProduct ? 'Edit Produk' : 'Tambah Produk'}</h3>
              <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
                <div>
                  <label style={{fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px'}}>Nama produk</label>
                  <input type="text" value={formName} onChange={e => setFormName(e.target.value)} style={{width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px',  border: '1px solid #ccc'}}/>
                </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Harga</label>
                <input type="number" value={formPrice} onChange={e => setFormPrice(e.target.value)}
                  style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }} />
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Deskripsi</label>
                <textarea value={formDescription} onChange={e => setFormDescription(e.target.value)}
                  style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', height: '100px' }} />
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Kategori</label>
                <select value={formCategoryId} onChange={e => setFormCategoryId(e.target.value)}
                  style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}>
                  <option value="">Pilih Kategori</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>URL Gambar</label>
                <input type="text" value={formImgUrl} onChange={e => setFormImgUrl(e.target.value)}
                  style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }} />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Button text="Simpan" color="black" onClick={handleSave} />
                <button onClick={() => setPage('list')} style={{ padding: '8px 16px', borderRadius: '4px', border: '1px solid #ccc', cursor: 'pointer' }}>Batal</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;