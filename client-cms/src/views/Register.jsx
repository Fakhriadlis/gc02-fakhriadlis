import { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const BASE_URL = 'https://api.p2.gc01aio.foxhub.space';

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${BASE_URL}/apis/auth/add-user`,
        new URLSearchParams({ username, email, password, role: 'Staff', phoneNumber, address }),
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );
      toast.success('Staf berhasil didaftarkan!');
      navigate('/admin');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Gagal registrasi');
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh' }}>
  
      <div style={{ display: 'flex', background: '#1f2937', color: '#fff', padding: '12px 24px', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <span style={{ fontWeight: 'bold' }}>ZARA ADMIN</span>
        <div style={{ display: 'flex', gap: '20px', fontSize: '14px' }}>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/admin')}>Products</span>
          <span style={{ cursor: 'pointer' }} onClick={() => navigate('/entitas-kedua')}>Entitas Kedua</span>
          <span style={{ cursor: 'pointer', textDecoration: 'underline' }}>Add Staff</span>
        </div>
      </div>

      <div style={{ maxWidth: '450px', margin: '0 auto', backgroundColor: '#fff', padding: '24px', borderRadius: '8px', border: '1px solid #ddd' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px' }}>Tambah Staf Baru</h3>
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Username</label>
            <input type="text" placeholder="john_blogger" value={username} onChange={e => setUsername(e.target.value)} required
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Email</label>
            <input type="email" placeholder="email@example.com" value={email} onChange={e => setEmail(e.target.value)} required
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Password</label>
            <input type="password" placeholder="Min 6 karakter" value={password} onChange={e => setPassword(e.target.value)} required
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>No. Telepon (opsional)</label>
            <input type="text" placeholder="+62..." value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)}
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
          <div>
            <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Alamat (opsional)</label>
            <input type="text" placeholder="Alamat..." value={address} onChange={e => setAddress(e.target.value)}
              style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }} />
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="submit" style={{ padding: '8px 16px', backgroundColor: '#111827', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              Daftarkan Staf
            </button>
            <button type="button" onClick={() => navigate('/admin')} style={{ padding: '8px 16px', borderRadius: '4px', border: '1px solid #ccc', cursor: 'pointer' }}>
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;