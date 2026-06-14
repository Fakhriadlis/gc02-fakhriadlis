import { useState } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const BASE_URL = 'https://api.p2.gc01aio.foxhub.space';

function LoginPage({ setToken }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();


  const handleLogin = async () => {
    try {
      const response = await axios.post(
            `${BASE_URL}/apis/auth/login`,
            new URLSearchParams({ email, password }),
            { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
            )
      const t = response.data.data.token;
      if (t) {
        localStorage.setItem('token', t);
        setToken(t);
        toast.success('Login berhasil!');
        navigate('/admin');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login gagal');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', maxWidth: '400px', margin: '0 auto' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '15px' }}>Login</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }} />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }} />
          <Button text="Sign In" color="black" onClick={handleLogin} />
        </div>
      </div>
    </div>
  );
}
export default LoginPage;