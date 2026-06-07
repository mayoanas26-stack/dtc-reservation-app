import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <span
                style={{ background: 'var(--ceb-yellow)', color: 'var(--ceb-navy)', fontSize: '1.2rem', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '6px' }}>✈</span>
              <span
                style={{ fontFamily: "'Poppins', sans-serif", fontSize: '1.2rem', fontWeight: 700, color: '#fff' }}>My<strong>Booking</strong></span>
            </div>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>Your one-stop portal for comfortable stays and global
              connectivity.
            </p>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#rooms">Rooms</a></li>
              <li><a href="#starlink">Starlink</a></li>
              <li><Link to="/admin">Admin</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="footer-links">
              <li>📞 +63 917 123 4567</li>
              <li>✉️ support@mybooking.com</li>
              <li>📍 123 Business Parkway, Manila</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul className="footer-links">
              <li><a href="#rooms">Room Booking</a></li>
              <li><a href="#starlink">Starlink Internet</a></li>
              <li><a href="#faq">FAQs</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; 2026 MyBooking. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
