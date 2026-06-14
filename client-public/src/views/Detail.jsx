import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';
import Button from '../components/Button'; 

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`https://api.p2.gc01aio.foxhub.space/apis/pub/products/products/${id}`);
        setProduct(response.data.data);
      } catch (error) {
        console.error("Error fetching detail:", error);
        toast.error("Gagal memuat detail produk");
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  if (loading) return <div style={{ padding: '20px', textAlign: 'center' }}>Loading...</div>;

  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      {product && (
        <div style={{ backgroundColor: '#333039', padding: '20px', borderRadius: '8px', border: '1px solid #fbf2f2', maxWidth: '400px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Detail Pakaian</h2>
          
          <img 
            src={product.imgUrl} 
            alt={product.name} 
            style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '6px', marginBottom: '15px' }} 
          />
          
          <h3 style={{ fontSize: '16px', margin: '0 0 5px 0', fontWeight: 'bold' }}>{product.name}</h3>
          
          <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#10b981', margin: '0 0 10px 0' }}>
            Rp {product.price?.toLocaleString()}
          </p>
          
          <h4 style={{ margin: '15px 0 5px 0', fontSize: '12px', color: '#374151' }}>Deskripsi:</h4>
          
          <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 20px 0' }}>
            {product.description}
          </p>
          
          <Button text="Kembali ke Katalog" color="black" onClick={() => navigate('/')} />
        </div>
      )}
    </div>
  );
}

export default Detail;