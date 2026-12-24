
import { NavLink } from 'react-router-dom';

function Navbar() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#9a7055' : '#49382f',
    textDecoration: 'none',
    fontWeight: isActive ? 'bold' : '500',
    padding: '10px 14px',
    borderBottom: isActive ? '2px solid #9a7055' : '2px solid transparent'
  });

  return (
    <nav style={{
      backgroundColor: '#fffaf5',
      padding: '20px 7%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '15px',
      borderBottom: '1px solid #eadfd5'
    }}>
      <NavLink to="/" style={{
        color: '#49382f',
        fontSize: '27px',
        fontWeight: 'bold',
        letterSpacing: '3px',
        textDecoration: 'none'
      }}>
        LAVÉRA
      </NavLink>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        <NavLink to="/" end style={linkStyle}>Home</NavLink>
        <NavLink to="/products" style={linkStyle}>Collection</NavLink>
        <NavLink to="/users" style={linkStyle}>Users</NavLink>
        <NavLink to="/about" style={linkStyle}>About</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
