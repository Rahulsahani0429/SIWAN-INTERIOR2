import { Link } from 'react-router-dom';
import { businessInfo, navLinks } from '../data';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="logo">SIWAN INTERIOR</div>
          <p>SIWAN INTERIOR delivers premium interior design, wallpaper installation, decorative wall solutions, and modern space transformation services in Siwan with trusted quality and elegant finishing.</p>
          <div className="footer-social">
            {['f', 'in', 'ig', 'yt'].map(s => <a key={s} href="#" className="social-icon">{s}</a>)}
          </div>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>{navLinks.map(l => <li key={l.name}><Link to={l.path}>{l.name}</Link></li>)}</ul>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <ul>{['Luxury Wallpaper', 'Modern Interiors', 'Wall Decoration', 'PVC Panels', 'Decorative Frames', 'False Ceiling'].map(s => <li key={s}><Link to="/services">{s}</Link></li>)}</ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href={`tel:${businessInfo.tel}`}>Call: {businessInfo.phone}</a></li>
            <li><Link to="/contact">{businessInfo.address}</Link></li>
            <li><Link to="/reviews">5.0 Google Rating | 7+ Reviews</Link></li>
            <li><Link to="/contact">{businessInfo.hours}</Link></li>
            <li><Link to="/contact">Same-Day Delivery Available</Link></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 SIWAN INTERIOR. All rights reserved.</p>
        <p>Premium Interior Design & Wallpaper Solutions In Siwan</p>
      </div>
    </footer>
  );
}
