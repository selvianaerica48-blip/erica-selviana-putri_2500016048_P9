
import { useEffect, useState } from 'react';

function UserAPI() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Gagal mengambil data');
        }

        return response.json();
      })
      .then((data) => {
        setUsers(data);
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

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
          CUSTOMER INFORMATION
        </p>

        <h1 style={{
          color: '#49382f',
          fontSize: '34px',
          margin: '12px 0'
        }}>
          User Data
        </h1>

        <p style={{ color: '#806b5d' }}>
          Data pengguna dari API JSONPlaceholder.
        </p>
      </div>

      {loading ? (
        <p style={{ textAlign: 'center' }}>
          Memuat data...
        </p>
      ) : users.length === 0 ? (
        <p style={{ textAlign: 'center' }}>
          Data gagal dimuat. Silakan coba lagi.
        </p>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
          gap: '20px'
        }}>
          {users.map((user) => (
            <div key={user.id} style={{
              backgroundColor: 'white',
              padding: '25px',
              borderRadius: '10px',
              boxShadow: '0 3px 12px rgba(73,56,47,0.08)'
            }}>
              <h3 style={{
                color: '#49382f',
                marginBottom: '15px'
              }}>
                {user.name}
              </h3>

              <p style={{ color: '#806b5d', marginBottom: '8px' }}>
                📧 {user.email}
              </p>

              <p style={{ color: '#806b5d', marginBottom: '8px' }}>
                🏢 {user.company.name}
              </p>

              <p style={{ color: '#806b5d' }}>
                🌐 {user.website}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserAPI;
