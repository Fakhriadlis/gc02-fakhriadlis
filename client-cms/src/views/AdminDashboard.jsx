import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const BASE_URL = 'https://api.p2.gc01aio.foxhub.space';

function AdminDashboard({ setToken }) {
  const navigate = useNavigate();
  const [listProduk, setListProduk] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [formName, setFormName] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formCategoryId, setFormCategoryId] = useState('');
  const [formImgUrl, setFormImgUrl] = useState('');

  const [search, setSearch] = useState('');
  const [page, setPage] = useState('list');

  const fetchProduk = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/apis/products/products`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setListProduk(response.data.data || response.data);
    } catch (error) { toast.error('Gagal memuat produk'); }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/apis/products/categories`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setCategories(response.data.data || response.data);
    } catch (error) { toast.error('Gagal memuat kategori'); }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken('');
    navigate('/login');
    toast.success('Logout berhasil!');
  };

  const handleAdd = () => {
    setSelectedProduct(null);
    setFormName(''); setFormPrice(''); setFormDescription('');
    setFormCategoryId(''); setFormImgUrl('');
    setPage('form');
  };

  const handleEdit = (produk) => {
    setSelectedProduct(produk);
    setFormName(produk.name);
    setFormPrice(produk.price);
    setFormDescription(produk.description);
    setFormCategoryId(produk.categoryId);
    setFormImgUrl(produk.imgUrl);
    setPage('form');
  };

  const handleSave = async () => {
    if (!formName || !formPrice || !formCategoryId) {
      toast.error("Nama, Harga, dan Kategori wajib diisi!");
      return;
    }
    try {
      const body = {
        name: formName,
        price: parseInt(formPrice),
        description: formDescription,
        categoryId: parseInt(formCategoryId),
        imgUrl: formImgUrl
      };
      const headers = { Authorization: `Bearer ${localStorage.getItem('token')}` };
      if (selectedProduct) {
        await axios.put(`${BASE_URL}/apis/products/products/${selectedProduct.id}`, body, { headers });
        toast.success('Produk diupdate!');
      } else {
        await axios.post(`${BASE_URL}/apis/products/products`, body, { headers });
        toast.success('Produk ditambah!');
      }
      fetchProduk();
      setPage('list');
    } catch (error) { toast.error(error.response?.data?.message || "Gagal menyimpan"); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Yakin hapus?")) {
      try {
        await axios.delete(`${BASE_URL}/apis/products/products/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        toast.success('Produk dihapus!');
        fetchProduk();
      } catch (error) { toast.error('Gagal hapus'); }
    }
  };

  const handleUploadImage = async (id, file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      await axios.patch(`${BASE_URL}/apis/products/products/${id}`, formData, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      toast.success('Gambar diupdate!');
      fetchProduk();
    } catch (error) { toast.error('Gagal upload'); }
  };

  useEffect(() => {
    fetchProduk();
    fetchCategories();
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh' }}>
     
      <div style={{ display: 'flex', background: '#1f2937', color: '#fff', padding: '12px 24px', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <span style={{ fontWeight: 'bold', fontSize: '16px' }}>ZARA ADMIN</span>
        <div style={{ display: 'flex', gap: '20px', fontSize: '14px' }}>
          <span style={{ cursor: 'pointer', textDecoration: page === 'list' ? 'underline' : 'none' }} onClick={() => { setPage('list'); navigate('/admin'); }}>Products</span>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/entitas-kedua')}>Category</span>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/register-staff')}>Add Staff</span>
          <span style={{ cursor: 'pointer', color: '#f87171' }} onClick={handleLogout}>Logout</span>
        </div>
      </div>

  
      {page === 'list' && (
        <div style={{ padding: '0 24px' }}>
          <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <input
                placeholder="Cari produk..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #ccc', width: '250px' }}
              />
              <Button text="+ Tambah Produk" color="black" onClick={handleAdd} />
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ backgroundColor: '#f3f4f6', borderBottom: '2px solid #ddd', textAlign: 'left' }}>
                  <th style={{ padding: '10px' }}>Gambar</th>
                  <th style={{ padding: '10px' }}>Nama</th>
                  <th style={{ padding: '10px' }}>Harga</th>
                  <th style={{ padding: '10px' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {listProduk.filter(p => p.name.toLowerCase().includes(search.toLowerCase())).map((produk) => (
                  <tr key={produk.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px' }}>
                      <img src={produk.imgUrl} alt={produk.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                    </td>
                    <td style={{ padding: '10px', fontWeight: 'bold' }}>{produk.name}</td>
                    <td style={{ padding: '10px' }}>Rp {produk.price?.toLocaleString()}</td>
                    <td style={{ padding: '10px' }}>
                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <button onClick={() => handleEdit(produk)} style={{ padding: '4px 10px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                        <button onClick={() => handleDelete(produk.id)} style={{ padding: '4px 10px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Hapus</button>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={e => handleUploadImage(produk.id, e.target.files[0])}
                          style={{ fontSize: '11px', width: '100px' }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

   
      {page === 'form' && (
        <div style={{ padding: '0 24px' }}>
          <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', padding: '24px', maxWidth: '500px', margin: '0 auto' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px' }}>
              {selectedProduct ? 'Edit Produk' : 'Tambah Produk'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Nama Produk</label>
                <input type="text" value={formName} onChange={e => setFormName(e.target.value)}
                  style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }} />
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Harga</label>
                <input type="number" value={formPrice} onChange={e => setFormPrice(e.target.value)}
                  style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }} />
              </div>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Deskripsi</label>
                <textarea value={formDescription} onChange={e => setFormDescription(e.target.value)}
                  style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', height: '100px', boxSizing: 'border-box' }} />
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
                <button onClick={() => setPage('list')}
                  style={{ padding: '8px 16px', borderRadius: '4px', border: '1px solid #ccc', cursor: 'pointer', backgroundColor: '#171616' }}>
                  Batal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;