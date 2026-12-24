
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{
      minHeight: '65vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
      backgroundColor: '#fffaf5',
      padding: '30px'
    }}>
      <h1 style={{
        fontSize: '90px',
        color: '#9a7055'
      }}>
        404
      </h1>

      <h2 style={{ color: '#49382f', marginBottom: '12px' }}>
        Oops! Page Not Found
      </h2>

      <p style={{ color: '#806b5d' }}>
        Halaman yang kamu cari tidak tersedia.
      </p>

      <Link to="/" style={{
        backgroundColor: '#49382f',
        color: 'white',
        padding: '13px 25px',
        borderRadius: '5px',
        textDecoration: 'none',
        marginTop: '25px'
      }}>
        Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
