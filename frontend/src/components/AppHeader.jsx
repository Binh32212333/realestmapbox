import { Link, NavLink, useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { useMapContext } from '../context/MapContext.jsx';
import AddressSearch from './AddressSearch.jsx';

const navItems = [
  { path: '/', label: 'Map' },
  { path: '/favorites', label: 'Favorites' },
  { path: '/compare', label: 'Compare' },
];

function AppHeader() {
  const navigate = useNavigate();

  return (
    <AppBar position="static" color="transparent" elevation={0} className="app-header">
      <Toolbar>
        <Link to="/" className="app-logo">
          <Typography variant="h6" component="div">
            RealEst Map
          </Typography>
        </Link>
        <nav className="app-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `app-nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="app-header-actions">
          <AddressSearch />
          <Button variant="contained" color="primary" onClick={() => navigate('/favorites')}>
            Saved Homes
          </Button>
        </div>
      </Toolbar>
    </AppBar>
  );
}

export default AppHeader;

