
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  return (
    <div style={{
      backgroundColor: '#fff',
      overflow: 'hidden',
      borderRadius: '10px',
      boxShadow: '0 3px 15px rgba(73,56,47,0.08)'
    }}>
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: '100%',
          height: '280px',
          objectFit: 'cover'
        }}
      />

      <div style={{ padding: '18px' }}>
        <p style={{
          color: '#a17c62',
          fontSize: '13px'
        }}>
          {product.category}
        </p>

        <h3 style={{
          color: '#49382f',
          margin: '10px 0'
        }}>
          {product.name}
        </h3>

        <p style={{
          color: '#9a7055',
          fontWeight: 'bold',
          fontSize: '17px'
        }}>
          {new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0
          }).format(product.price)}
        </p>

        <Link to={`/products/${product.id}`} style={{
          display: 'block',
          textAlign: 'center',
          backgroundColor: '#49382f',
          color: 'white',
          padding: '11px',
          borderRadius: '6px',
          textDecoration: 'none',
          marginTop: '15px'
        }}>
          Lihat Detail
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
