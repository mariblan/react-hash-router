import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <h3>Logo</h3>
      <ul>
        <li>
          <NavLink className={({ isActive }) => (isActive ? 'text-red-200' : 'text-blue-200')} to='/'>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to='/app/about-us'
            style={({ isActive }) => (isActive ? { color: 'rosybrown' } : { color: 'cornflowerblue' })}
          >
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
