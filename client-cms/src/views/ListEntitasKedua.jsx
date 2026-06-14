import { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const BASE_URL = 'https://api.p2.gc01aio.foxhub.space';

function ListEntitasKedua() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/apis/products/categories`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setData(response.data.data || response.data);
    } catch (error) {
      toast.error('Gagal memuat data kategori');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh' }}>
  
      <div style={{ display: 'flex', background: '#1f2937', color: '#fff', padding: '12px 24px', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <span style={{ fontWeight: 'bold' }}>ZARA ADMIN</span>
        <div style={{ display: 'flex', gap: '20px', fontSize: '14px' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/admin')}>Products</span>
          <span style={{ cursor: 'pointer', textDecoration: 'underline' }}>Category</span>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/register-staff')}>Add Staff</span>
        </div>
      </div>

      <div style={{ padding: '0 24px' }}>
        <div style={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #ddd', padding: '20px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px' }}>Daftar Kategori</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: '#f3f4f6', borderBottom: '2px solid #ddd', textAlign: 'center' }}>
                <th style={{ padding: '10px' }}>ID</th>
                <th style={{ padding: '10px' }}>Nama Kategori</th>
              </tr>
            </thead>
            <tbody>
              {data.sort((a, b) => a.id - b.id).map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '10px', color: '#6b7280' }}>{item.id}</td>
                  <td style={{ padding: '10px', fontWeight: 'bold' }}>{item.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ListEntitasKedua;