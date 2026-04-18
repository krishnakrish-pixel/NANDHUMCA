import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h3 className="logo" style={{ color: 'black', marginBottom: '20px' }}>Power House</h3>
            <p style={{ color: 'black', maxWidth: '300px' }}>
              Premium timepieces for every occasion. Experience elegance, durability, and style with our curated collections.
            </p>
          </div>
          
          <div>
            <h4 className="footer-title">Shop</h4>
            <ul className="footer-links">
              <li><Link href="/category/male">Men's Watches</Link></li>
              <li><Link href="/category/female">Women's Watches</Link></li>
              <li><Link href="/category/male/smart">Smart Watches</Link></li>
              <li><Link href="/category/male/sports">Sports Watches</Link></li>
              <li><Link href="/category/male/formal">Formal Watches</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Customer Service</h4>
            <ul className="footer-links">
              <li><Link href="/#">Contact Support</Link></li>
              <li><Link href="/orders">Track Order</Link></li>
              <li><Link href="/#">Returns & Exchanges</Link></li>
              <li><Link href="/#">Shipping Info</Link></li>
              <li><Link href="/#">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Legal</h4>
            <ul className="footer-links">
              <li><Link href="/#">Terms of Service</Link></li>
              <li><Link href="/#">Privacy Policy</Link></li>
              <li><Link href="/#">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Power House. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

