import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <div className="nav-center-wrapper">
      <nav className="minimal-nav-group" aria-label="Primary">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'minimal-link active' : 'minimal-link'}>
          Home
        </NavLink>
        <NavLink to="/weather" className={({ isActive }) => isActive ? 'minimal-link active' : 'minimal-link'}>
          Weather
        </NavLink>
        <NavLink to="/about" className={({ isActive }) => isActive ? 'minimal-link active' : 'minimal-link'}>
          About
        </NavLink>
      </nav>
    </div>
  );
}
