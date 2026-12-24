
import { Link } from 'react-router-dom';

function ProductList() {
  const products = [
    {
      id: 1,
      name: 'Laptop Gaming',
      price: 15000000,
      category: 'Elektronik',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600'
    },
    {
      id: 2,
      name: 'Mechanical Keyboard',
      price: 1200000,
      category: 'Aksesoris',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600'
    },
    {
      id: 3,
      name: 'Monitor 4K',
      price: 5500000,
      category: 'Elektronik',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600'
    },
    {
      id: 4,
      name: 'Webcam HD',
      price: 750000,
      category: 'Aksesoris',
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600'
    },
    {
      id: 5,
      name: 'Mouse Wireless',
      price: 350000,
      category: 'Aksesoris',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=600'
    },
    {
      id: 6,
      name: 'SSD 1TB',
      price: 1100000,
      category: 'Storage',
      image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600'
    },
  ];

  const formatRupiah = (num) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  return (
    <div style={{
      maxWidth: '1100px',
      margin: '0 auto',
      padding: '2rem'
    }}>
      <h1 style={{ marginBottom: '1.5rem' }}>
        Daftar Produk
      </h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '1.5rem'
      }}>
        {products.map(product => (
          <div key={product.id} style={{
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

              <h3 style={{
                margin: '8px 0 4px',
                fontSize: '1.1rem'
              }}>
                {product.name}
              </h3>

              <p style={{
                color: '#38a169',
                fontWeight: 'bold',
                marginBottom: '12px'
              }}>
                {formatRupiah(product.price)}
              </p>

              <Link to={`/products/${product.id}`} style={{
                display: 'block',
                textAlign: 'center',
                backgroundColor: '#4299e1',
                color: 'white',
                padding: '8px',
                borderRadius: '6px',
                fontSize: '0.9rem'
              }}>
                Lihat Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
