
import { useState } from 'react';
import Button from './components/Button'
import ProductCard from './components/ProductCard';

function App() {
  const [page, setPage] = useState('home')

  const [selectedProduct, setSelectedProduct] = useState(null)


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
    setPage('detail')
  
  
  }

  return (
    <>
      <div style={{ padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
        {page === 'home' && (
        <div>
          <h1 style={{ color: '#393839', fontSize: '20px', fontWeight: 'bold', marginBottom: '5px' }}>ZARA CATALOG </h1>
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
          {page === 'detail' && selectedProduct && (
          <div style={{ backgroundColor: '#ffffff', padding: '20px', borderRadius: '8px', border: '1px solid #ddd', maxWidth: '400px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px' }}>Detail Pakaian (Public Site)</h2>
            
            <img src={selectedProduct.image} alt={selectedProduct.title} style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '6px', marginBottom: '15px' }} />
            
            <h3 style={{ fontSize: '16px', margin: '0 0 5px 0', fontWeight: 'bold' }}>{selectedProduct.title}</h3>
            <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#10b981', margin: '0 0 10px 0' }}>{selectedProduct.price}</p>
            
            <h4 style={{ margin: '15px 0 5px 0', fontSize: '12px', color: '#374151' }}>Deskripsi:</h4>
            <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.5', margin: '0 0 20px 0' }}>{selectedProduct.description}</p>
            
            {}
            <Button text="Kembali ke Katalog" color="black" onClick={() => setPage('home')} />
          </div>
        )}
        
  
       
       </div>
    </>
  );
}

export default App