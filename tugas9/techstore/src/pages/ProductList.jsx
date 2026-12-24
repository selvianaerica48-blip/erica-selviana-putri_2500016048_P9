
import { useState } from 'react';
import ProductCard from '../components/ProductCard';

const products = [
  {
    id: 1,
    name: 'Floral Summer Dress',
    category: 'Dress',
    price: 189000,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600'
  },
  {
    id: 2,
    name: 'Elegant White Blouse',
    category: 'Blouse',
    price: 149000,
    image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600'
  },
  {
    id: 3,
    name: 'Soft Knit Cardigan',
    category: 'Cardigan',
    price: 179000,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600'
  },
  {
    id: 4,
    name: 'Classic Pleated Skirt',
    category: 'Skirt',
    price: 159000,
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600'
  },
  {
    id: 5,
    name: 'Casual Denim Jeans',
    category: 'Jeans',
    price: 199000,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600'
  },
  {
    id: 6,
    name: 'Chic Outerwear',
    category: 'Outer',
    price: 229000,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600'
  }
];

function ProductList() {
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase()) ||
    product.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{
      padding: '50px 7%',
      backgroundColor: '#fffaf5',
      minHeight: '70vh'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '35px' }}>
        <p style={{
          color: '#a17c62',
          letterSpacing: '4px',
          fontSize: '13px'
        }}>
          OUR COLLECTION
        </p>

        <h1 style={{
          color: '#49382f',
          fontSize: '36px',
          margin: '12px 0'
        }}>
          Fashion Collection
        </h1>

        <p style={{ color: '#806b5d' }}>
          Temukan outfit favoritmu bersama LAVÉRA.
        </p>
      </div>

      <input
        type="text"
        placeholder="Cari nama atau kategori produk..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          display: 'block',
          width: '100%',
          maxWidth: '450px',
          padding: '13px',
          margin: '0 auto 35px',
          border: '1px solid #d8c5b5',
          borderRadius: '6px',
          outline: 'none',
          fontSize: '14px'
        }}
      />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: '25px'
      }}>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p style={{
            gridColumn: '1 / -1',
            textAlign: 'center',
            color: '#806b5d'
          }}>
            Produk tidak ditemukan.
          </p>
        )}
      </div>
    </div>
  );
}

export default ProductList;
