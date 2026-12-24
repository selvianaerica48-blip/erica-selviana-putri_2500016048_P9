
import ProductCard from '../components/ProductCard';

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
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductList;
