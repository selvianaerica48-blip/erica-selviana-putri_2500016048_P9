
import { useParams, useNavigate } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Floral Summer Dress',
    category: 'Dress',
    price: 189000,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600',
    description: 'Dress floral dengan desain feminin yang cocok digunakan untuk acara santai maupun liburan.'
  },
  {
    id: 2,
    name: 'Elegant White Blouse',
    category: 'Blouse',
    price: 149000,
    image: 'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=600',
    description: 'Blouse putih dengan tampilan minimalis dan elegan untuk berbagai aktivitas.'
  },
  {
    id: 3,
    name: 'Soft Knit Cardigan',
    category: 'Cardigan',
    price: 179000,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600',
    description: 'Cardigan rajut yang nyaman dan mudah dipadukan dengan berbagai outfit.'
  },
  {
    id: 4,
    name: 'Classic Pleated Skirt',
    category: 'Skirt',
    price: 159000,
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600',
    description: 'Rok pleated dengan potongan klasik untuk tampilan feminin sehari-hari.'
  },
  {
    id: 5,
    name: 'Casual Denim Jeans',
    category: 'Jeans',
    price: 199000,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600',
    description: 'Celana denim kasual yang cocok dipadukan dengan blouse maupun kaos.'
  },
  {
    id: 6,
    name: 'Chic Outerwear',
    category: 'Outer',
    price: 229000,
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600',
    description: 'Outer modern untuk melengkapi penampilan agar terlihat lebih stylish.'
  }
];

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div style={{ padding: '60px', textAlign: 'center' }}>
        <h2>Produk tidak ditemukan.</h2>
        <button onClick={() => navigate('/products')}>
          Kembali ke Collection
        </button>
      </div>
    );
  }

  return (
    <div style={{
      padding: '60px 7%',
      backgroundColor: '#fffaf5',
      minHeight: '70vh'
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '40px',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px'
      }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: '100%',
            height: '450px',
            objectFit: 'cover',
            borderRadius: '8px'
          }}
        />

        <div>
          <p style={{
            color: '#a17c62',
            letterSpacing: '2px'
          }}>
            {product.category.toUpperCase()}
          </p>

          <h1 style={{
            color: '#49382f',
            margin: '15px 0',
            fontSize: '32px'
          }}>
            {product.name}
          </h1>

          <h2 style={{
            color: '#9a7055',
            marginBottom: '20px'
          }}>
            {new Intl.NumberFormat('id-ID', {
              style: 'currency',
              currency: 'IDR',
              maximumFractionDigits: 0
            }).format(product.price)}
          </h2>

          <p style={{
            color: '#806b5d',
            lineHeight: '1.8',
            marginBottom: '30px'
          }}>
            {product.description}
          </p>

          <button
            onClick={() => navigate('/products')}
            style={{
              backgroundColor: '#49382f',
              color: 'white',
              border: 'none',
              padding: '13px 25px',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            ← Kembali ke Collection
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
