import Button from "./components/Button"

function App() {
  
  const listBaju = [
    {
      id: 1,
      title: "KEMEJA SATIN GRAFIS",
      price: "Rp 1.099.000",
      image: "https://static.zara.net/assets/public/049e/58ab/e7624fcaba60/abc20308479e/06085432250-p/06085432250-p.jpg?ts=1780647403404&w=256"
    },
    {
      id: 2,
      title: "KEMEJA LINEN RELAXED",
      price: "Rp 899.000",
      image: "https://static.zara.net/assets/public/4db0/aca7/398d46a69fb6/7c2dc1e937bb/05070904250-081-p/05070904250-081-p.jpg?ts=1780383098101&w=256"
    }
  ];

  return (
    <>
      <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh', padding: '20px'}}>
          <div style={{backgroundColor: '#fff', padding: '20fx', borderRadius: '8px', boxShadow:'0 1px 3 px rgba(0,0,0,0.1)'}}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '15px'}}>Login</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px'}}>
              <input type="email" placeholder="Email Address" style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
            <input type="password" placeholder="Password" style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
            <Button text="Sign In" color="black" onClick={() => alert('Login Statis')} />
            </div>
          </div>

          {/*navbar*/}
          <div style={{ display: 'flex', background: '#1f2937', color:'#fff', padding:'10px 20px', borderRadius: '6px', justifyContent:'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <span style={{ fontWeight: 'bold' }}>ZARA ADMIN</span>
            <div style={{ display: 'flex', gap: '15px', fontSize: '14px'}}>
              <span style={{ cursor: 'pointer', textDecoration: 'underline' }}>Dashboard</span>
            <span style={{ cursor: 'pointer' }}>Products</span>
            <span style={{ cursor: 'pointer', color: '#f87171' }}>Logout</span>
            </div>
          </div>

          {/*list*/}
          <div style={{ marginBottom: '40px', border:'1px solid #ddd', padding: '15px', borderRadius:'6px'}}>
              <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBlock: '15px'}}>Product</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px'}}>
                <thead>
                  <tr style={{ backgroundColor: '#f3f4f6', borderBottom: '2px solid #ddd', textAlign: 'left'}}>
                    <th style={{ padding: '10px' }}>Gambar</th>
                    <th style={{ padding: '10px' }}>Nama Pakaian</th>
                    <th style={{ padding: '10px' }}>Harga</th>
                    <th style={{ padding: '10px' }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {listBaju.map((baju) =>
                    <tr key={baju.id} style={{borderBottom: '1px solid #eee'}}>
                      <td style={{ padding: '10px' }}><img src={baju.image} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px'}}/></td>
                      <td style={{ padding: '10px', fontWeight: 'bold' }}>{baju.title}</td>
                      <td style={{ padding: '10px' }}>{baju.price}</td>
                      <td style={{ padding: '10px', display: 'flex', gap: '5px' }}>
                        <button style={{ padding: '4px 8px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                        <button style={{ padding: '4px 8px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Hapus</button>
                      </td>

                    </tr>
                  )}
                </tbody>
              </table>
          </div>

          {/*add edit form sama */}
          <div style={{ padding: '20px', border:'1px solid #ddd', borderRadius: '6px', maxWidth: '450px'}}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '5px'}}>Form</h3>
            <div style={{ display:'flex', flexDirection: 'column', gap:'12px'}}>
              <div>
                <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px'}}>Nama Produk</label>
                <input type="text" placeholder="Masukan nama" style={{ width: '100px', padding: '8px', boxSizzing: 'border-box', borderRadius:'4px', border: '1px solid #ccc' }}/>
              </div>
              <div>
              <label style={{ fontSize: '13px', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>Harga</label>
              <input type="text" placeholder="Contoh: Rp 899.000" style={{ width: '100%', padding: '8px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }} />
              </div>
          
              <textarea 
                placeholder="Masukkan detail deskripsi " 
                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', height: '100px' }} 
              />

              <div style={{ padding: '20px', border:'1px solid #ddd', borderRadius: '6px', maxWidth: '450px', marginBottom: '20px' }}>
               
                
                <label style={{ fontSize: '12px' }}>Upload Gambar (URL):</label>
                <input type="text" placeholder="https://image-url.jpg" style={{ width: '100%', marginBottom: '10px' }} />
                
                <Button text="Save Data" color="black" />
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
                <Button text="Save Data" color="black" onClick={() => alert('Simpan data')} />
              </div>

            </div>
          </div>

          <div style={{ padding: '20px', border:'1px solid #ddd', borderRadius: '6px', maxWidth: '450px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 'bold' }}> Form Add Staff</h3>
            <input type="text" placeholder="Nama Staff" style={{ width: '100%', marginBottom: '10px' }} />
            <input type="email" placeholder="Email Staff" style={{ width: '100%', marginBottom: '10px' }} />
            <Button text="Add Staff" color="black" />
          </div>




      </div>
    </>
  )
}

export default App
