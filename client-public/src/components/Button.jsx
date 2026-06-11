

export default function Button({ text, onClick, type = "button", color = "blue"}){
    const buttonStyle = {
        padding: '8px 16px',
        fontSize: '12px',
        fontWeight: 'bold',
        borderRadius: '4px',
        cursor: 'pointer',
        backgroundColor: color === 'blue' ? '#2563eb' : '#000000',
        color: "#ffffff",
        marginRight: '5px'

    };
    return (
        <button type={type} onClick={onClick} style={buttonStyle}>
            {text}
        </button>
    )


}