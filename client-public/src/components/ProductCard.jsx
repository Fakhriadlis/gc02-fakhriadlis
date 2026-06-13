import Button from "./Button";

export default function ProductCard({ name, image, price, onDetail }){
    return(
        <div style={{ 
            width: '100%', 
            maxWidth: '250px',
            border: '1px solid #ddd', 
            padding: '15px', 
            borderRadius: '12px',
            display: 'flex', 
            flexDirection: 'column',
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
            }}>
   
        <img src={image} alt={name} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px' }} />
      
        <h3 style={{ fontSize: '15px', margin: '10px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</h3>
      
        <p style={{ fontSize: '14px', fontWeight: 'bold', color: '#10b981', marginBottom: '15px' }}>
            Rp {price.toLocaleString()}
        </p>
            <Button text="Cek Detail" color="blue" onClick={onDetail}/>
        </div>
    )
}

