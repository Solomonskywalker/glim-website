import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import SocialIcon from './SocialIcon';
import './SiteChrome.css';

const links = [
  ['Home', '/'], ['About', '/about'], ['Visit', '/visit'],
  ['Sermons', '/sermons'], ['Events', '/events'],
  ['Get Involved', '/get-involved'], ['Give', '/give'], ['Contact', '/contact'],
];

export default function Navbar() {
  const [menuPath, setMenuPath] = useState(null);
  const header = useRef(null);
  const toggle = useRef(null);
  const { pathname } = useLocation();
  const menuOpen = menuPath === pathname;
  const closeMenu = () => setMenuPath(null);

  useEffect(() => {
    const closeOnEscape = event => {
      if (event.key === 'Escape' && toggle.current?.getAttribute('aria-expanded') === 'true') {
        setMenuPath(null);
        toggle.current?.focus();
      }
    };
    const closeOutside = event => {
      if (!header.current?.contains(event.target)) setMenuPath(null);
    };
    const desktop = window.matchMedia('(min-width: 1181px)');
    const closeOnResize = () => setMenuPath(null);
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    desktop.addEventListener('change', closeOnResize);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
      desktop.removeEventListener('change', closeOnResize);
    };
  }, []);

  // Keying the menu to the route closes it for browser back/forward navigation too.
  return <header className="site-header glim-header" ref={header}>
    <div className="glim-topline"><span>GLIM City Cameroon</span><a href="https://www.youtube.com/@GLIMTV-bz7dz" target="_blank" rel="noopener noreferrer"><span className="social-link-content"><SocialIcon name="youtube" />Watch GLIM.TV</span></a></div>
    <nav className="glim-nav" aria-label="Main navigation">
      <Link to="/" className="glim-brand" onClick={closeMenu} aria-label="Grace Love International Ministries home"><BrandLogo/></Link>
      <button ref={toggle} type="button" className="glim-menu-toggle" aria-controls="glim-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setMenuPath(current => current === pathname ? null : pathname)}><span className="glim-menu-icon" aria-hidden="true"><i/><i/><i/></span></button>
      <Navigation key={pathname} links={links} menuOpen={menuOpen} closeMenu={closeMenu}/>
    </nav>
  </header>;
}

function Navigation({ links, menuOpen, closeMenu }) {
  return <div id="glim-navigation" className={`glim-navigation ${menuOpen ? 'is-open' : ''}`}>
    <div className="glim-mobile-heading">Explore GLIM<span>Grace · Love · Faith</span></div>
    {links.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={closeMenu}>{label}</NavLink>)}
    <Link to="/visit" className="glim-visit" onClick={closeMenu}>Plan a visit</Link>
    <a className="glim-mobile-call" href="tel:+237670025147">Call us: +237 670 025 147</a>
  </div>;
}
