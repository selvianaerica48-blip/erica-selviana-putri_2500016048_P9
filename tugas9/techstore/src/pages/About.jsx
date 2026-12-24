
function About() {
  return (
    <div style={{
      backgroundColor: '#fffaf5',
      minHeight: '70vh',
      padding: '60px 8%'
    }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '45px'
      }}>
        <p style={{
          color: '#a17c62',
          letterSpacing: '4px',
          fontSize: '13px'
        }}>
          GET TO KNOW US
        </p>

        <h1 style={{
          fontSize: '38px',
          color: '#49382f',
          margin: '15px 0'
        }}>
          About LAVÉRA
        </h1>

        <p style={{
          maxWidth: '700px',
          margin: 'auto',
          color: '#806b5d',
          lineHeight: '1.9'
        }}>
          LAVÉRA adalah fashion store yang menghadirkan
          berbagai pilihan pakaian wanita dengan desain
          modern, elegan, dan nyaman digunakan.
          Kami percaya bahwa setiap orang memiliki gaya
          unik yang layak untuk ditampilkan.
        </p>
      </div>

      <img
        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200"
        alt="LAVÉRA Fashion Collection"
        style={{
          width: '100%',
          height: '350px',
          objectFit: 'cover',
          borderRadius: '10px',
          marginBottom: '45px'
        }}
      />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '25px'
      }}>
        <div style={{
          backgroundColor: '#f1e7dd',
          padding: '30px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <h2>Our Vision</h2>
          <p style={{ color: '#806b5d', marginTop: '15px', lineHeight: '1.7' }}>
            Menjadi fashion store pilihan yang menginspirasi
            gaya dan kepercayaan diri.
          </p>
        </div>

        <div style={{
          backgroundColor: '#f1e7dd',
          padding: '30px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <h2>Our Mission</h2>
          <p style={{ color: '#806b5d', marginTop: '15px', lineHeight: '1.7' }}>
            Menghadirkan produk fashion berkualitas dengan
            desain menarik dan harga terjangkau.
          </p>
        </div>

        <div style={{
          backgroundColor: '#f1e7dd',
          padding: '30px',
          borderRadius: '10px',
          textAlign: 'center'
        }}>
          <h2>Our Style</h2>
          <p style={{ color: '#806b5d', marginTop: '15px', lineHeight: '1.7' }}>
            Minimalis, feminin, modern, dan timeless.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
