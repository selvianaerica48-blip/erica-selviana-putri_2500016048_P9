
import { Link } from 'react-router-dom';

function ProductCard({ product }) {
  const formatRupiah = (num) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    }}>
      <img
        src={product.image}
        alt={product.name}
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'cover',
          display: 'block'
        }}
      />

      <div style={{ padding: '1rem' }}>
        <span style={{
          fontSize: '0.75rem',
          backgroundColor: '#ebf8ff',
          color: '#2b6cb0',
          padding: '2px 8px',
          borderRadius: '10px'
        }}>
          {product.category}
        </span>

        <h3 style={{ margin: '8px 0 4px' }}>
          {product.name}
        </h3>

        <p style={{
          color: '#38a169',
          fontWeight: 'bold',
          marginBottom: '12px'
        }}>
          {formatRupiah(product.price)}
        </p>

        <Link
          to={`/products/${product.id}`}
          style={{
            display: 'block',
            textAlign: 'center',
            backgroundColor: '#4299e1',
            color: 'white',
            padding: '8px',
            borderRadius: '6px',
            fontSize: '0.9rem'
          }}
        >
          Lihat Detail
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
