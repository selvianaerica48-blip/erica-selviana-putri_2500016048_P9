
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <section style={{
        minHeight: '550px',
        background: 'linear-gradient(90deg, rgba(40,25,18,0.7), rgba(40,25,18,0.1)), url("https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600") center/cover',
        display: 'flex',
        alignItems: 'center',
        padding: '70px 8%',
        color: 'white'
      }}>
        <div style={{ maxWidth: '550px' }}>
          <p style={{
            letterSpacing: '5px',
            marginBottom: '20px',
            color: '#f0d7c2'
          }}>
            NEW COLLECTION 2026
          </p>

          <h1 style={{
            fontSize: 'clamp(38px, 6vw, 65px)',
            lineHeight: '1.2',
            marginBottom: '20px'
          }}>
            Elegance in Every Outfit.
          </h1>

          <p style={{
            fontSize: '16px',
            lineHeight: '1.8',
            marginBottom: '30px'
          }}>
            Temukan koleksi fashion pilihan dengan gaya
            modern, elegan, dan nyaman untuk setiap momen.
          </p>

          <Link to="/products" style={{
            display: 'inline-block',
            backgroundColor: '#fffaf5',
            color: '#49382f',
            padding: '14px 30px',
            textDecoration: 'none',
            fontWeight: 'bold',
            borderRadius: '4px'
          }}>
            SHOP NOW
          </Link>
        </div>
      </section>

      <section style={{
        padding: '65px 8%',
        textAlign: 'center'
      }}>
        <p style={{
          color: '#a17c62',
          letterSpacing: '4px',
          fontSize: '13px'
        }}>
          WELCOME TO LAVÉRA
        </p>

        <h2 style={{
          fontSize: '32px',
          margin: '15px 0',
          color: '#49382f'
        }}>
          Discover Your Style
        </h2>

        <p style={{
          color: '#806b5d',
          maxWidth: '600px',
          margin: 'auto',
          lineHeight: '1.8'
        }}>
          LAVÉRA hadir untuk menemani setiap langkahmu
          dengan pilihan outfit yang stylish, timeless,
          dan membuatmu semakin percaya diri.
        </p>
      </section>

      <section style={{
        padding: '20px 8% 65px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '25px'
      }}>
        {[
          {
            image: 'photo-1483985988355-763728e1935b',
            title: 'Everyday Outfit',
            desc: 'Tampil stylish setiap hari.'
          },
          {
            image: 'photo-1485230895905-ec40ba36b9bc',
            title: 'Elegant Collection',
            desc: 'Gaya elegan untuk setiap kesempatan.'
          },
          {
            image: 'photo-1490481651871-ab68de25d43d',
            title: 'Timeless Fashion',
            desc: 'Koleksi klasik yang selalu menarik.'
          }
        ].map((item, index) => (
          <div key={index} style={{ textAlign: 'center' }}>
            <img
              src={`https://images.unsplash.com/${item.image}?w=600`}
              alt={item.title}
              style={{
                width: '100%',
                height: '300px',
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />

            <h3 style={{ margin: '18px 0 8px' }}>
              {item.title}
            </h3>

            <p style={{ color: '#806b5d' }}>
              {item.desc}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Home;
