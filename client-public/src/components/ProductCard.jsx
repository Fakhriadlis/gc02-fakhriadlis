import Button from "./Button";

export default function ProductCard({ name, image, price, onDetail }){
    return(
        <div style={{ border: '1px solid #ddd', padding: '5px', borderRadius: '8px', backgroundColor: '#fff', width: '250px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {}
        <img src={image} alt={name} style={{width: '100%', height:'150px', objectFit: 'cover', borderRadius: '4px' }}/>

        {}
        <h3 style={{fontSize: '14px', margin: '10px 0 5px 0'}}>{name}</h3>


        {}
        <p style={{fontSize: '13px', fontWeight:'bold', color:'10b981', margin: '10px 0'}}>{price}</p>

        {}
        <Button text="Cek Detail" color="blue" onClick={onDetail}/>
        </div>
    )
}

