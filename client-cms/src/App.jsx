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





      </div>
    </>
  )
}

export default App
