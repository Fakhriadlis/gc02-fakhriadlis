
import { useState } from 'react';
import Button from './components/Button'
import ProductCard from './components/ProductCard';

function App() {
  const [page] = useState('home')

  const [ setSelectedProduct] = useState(null)


  const listBaju = [
    {
      id: 1,
      title: "KEMEJA SATIN GRAFIS",
      price: "Rp 1.099.000",
      description: "Kemeja kain satin dengan kerah bowling dan lengan pendek.",
      image: "https://static.zara.net/assets/public/049e/58ab/e7624fcaba60/abc20308479e/06085432250-p/06085432250-p.jpg?ts=1780647403404&w=256"
    },
    {
      id: 2,
      title: "KEMEJA LINEN RELAXED",
      price: "Rp 899.000",
      description: "Kemeja relaxed fit terbuat dari kain linen 100% yang adem.",
      image: "https://static.zara.net/assets/public/4db0/aca7/398d46a69fb6/7c2dc1e937bb/05070904250-081-p/05070904250-081-p.jpg?ts=1780383098101&w=256"
    }
  ];

  const handleGoToDetail = (baju) => {
    setSelectedProduct(baju)
  
  
  }

  return (
    <>
      <div style={{ padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
        {page === 'home' && (
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '5px' }}>Zara Catalog (Cek Data & Gambar)</h1>
          <p style={{ color: '#6b7280', fontSize: '13px', marginBottom: '20px' }}>Daftar Pakaian.</p>


          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <input type="text" placeholder="Cari kemeja..." style={{ padding: '6px 12px', fontSize: '13px', border: '1px solid #ccc', borderRadius: '4px', width: '200px' }} />
              <select style={{ padding: '6px 12px', fontSize: '13px', border: '1px solid #ccc', borderRadius: '4px' }}>
                <option value="">Semua Kategori</option>
                <option value="satin">Satin Premium</option>
                <option value="linen">Linen Casual</option>
              </select>
            </div>


            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginBottom: '30px' }}>
              {listBaju.map((baju) => (
                <ProductCard 
                  key={baju.id}
                  title={baju.title}
                  price={baju.price}
                  description={baju.description}
                  image={baju.image}
                  onDetail={() => handleGoToDetail(baju)}
                />
              ))}
            </div>

            <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
              <Button text="← Prev" color="black" onClick={() => alert('Halaman Sebelumnya')} />
              <span style={{ fontSize: '13px', fontWeight: 'bold', padding: '0 10px' }}>Halaman 1</span>
              <Button text="Next →" color="black" onClick={() => alert('Halaman Berikutnya')} />
            </div>
          </div>
          )}
        
       </div>
    </>
  );
}

export default App