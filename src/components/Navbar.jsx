import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`} 
        onMouseOver={() => { document.getElementById('header-logo').src = 'https://lh3.googleusercontent.com/d/1MdTXBsrssyssWya97x8O2uVR2e3JAGU9'; }} 
        onMouseOut={() => { document.getElementById('header-logo').src = 'https://lh3.googleusercontent.com/d/1br8-3KBv4O0VPa0OBLjjRPLjX8ctg-nJ'; }}>
        <div className="container nav-container">
          <div className="logo">
            <span className="logo-icon">
              <img id="header-logo" src="https://lh3.googleusercontent.com/d/1br8-3KBv4O0VPa0OBLjjRPLjX8ctg-nJ" alt="DICT Logo"
                height="90" style={{ verticalAlign: 'middle', transition: 'all 0.3s ease', cursor: 'pointer' }} />
            </span>
          </div>
          <div className="nav-links">
            <div className="nav-item">
              <a href="#home" className="nav-link">Book</a>
              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-menu-top">
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">🏢</div>
                      <span>Book a Room</span>
                    </a>
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">📶</div>
                      <span>Book Starlink</span>
                    </a>
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">📅</div>
                      <span>View Events</span>
                    </a>
                  </div>
                  <div className="mega-menu-divider"></div>
                  <div className="mega-menu-bottom">
                    <div className="mega-section-title">POPULAR USES</div>
                    <div className="mega-menu-grid">
                      <div className="mega-grid-item">
                        <a href="#">Department Meetings <svg width="12" height="12" viewBox="0 0 24 24"
                          fill="none" stroke="currentColor" strokeWidth="2">
                          <path
                            d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                        </svg></a>
                        <p>Secure a space for your weekly syncs</p>
                      </div>
                      <div className="mega-grid-item">
                        <a href="#">Training Sessions</a>
                        <p>Book the 50-pax Training Center</p>
                      </div>
                      <div className="mega-grid-item">
                        <a href="#">Executive Briefings</a>
                        <p>Reserve premium collaboration rooms</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="nav-item">
              <a href="#rooms" className="nav-link">Manage</a>
              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-menu-top">
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">🧳</div>
                      <span>My Bookings</span>
                    </a>
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">🏢</div>
                      <span>Room Upgrades</span>
                    </a>
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">📶</div>
                      <span>Starlink Status</span>
                    </a>
                  </div>
                  <div className="mega-menu-divider"></div>
                  <div className="mega-menu-bottom">
                    <div className="mega-section-title">QUICK LINKS</div>
                    <div className="mega-menu-grid">
                      <div className="mega-grid-item">
                        <a href="#">Modify Reservation</a>
                        <p>Change dates or details for your upcoming stay</p>
                      </div>
                      <div className="mega-grid-item">
                        <a href="#">Cancel Booking</a>
                        <p>Review our cancellation policies and process</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="nav-item">
              <a href="#starlink" className="nav-link">Facilities</a>
              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-menu-top">
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">🖥️</div>
                      <span>Amenities</span>
                    </a>
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">🗺️</div>
                      <span>Floor Plan</span>
                    </a>
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">☕</div>
                      <span>Catering</span>
                    </a>
                  </div>
                  <div className="mega-menu-divider"></div>
                  <div className="mega-menu-bottom">
                    <div className="mega-section-title">HELPFUL GUIDES</div>
                    <div className="mega-menu-grid">
                      <div className="mega-grid-item">
                        <a href="#">Tech Support</a>
                        <p>Get help connecting to projectors and Wi-Fi</p>
                      </div>
                      <div className="mega-grid-item">
                        <a href="#">Room Capacities</a>
                        <p>View maximum limits for all spaces</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="nav-item">
              <a href="#faq" className="nav-link">Support</a>
              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-menu-top">
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">❓</div>
                      <span>FAQs</span>
                    </a>
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">📖</div>
                      <span>Guidelines</span>
                    </a>
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">🔧</div>
                      <span>Report Issue</span>
                    </a>
                  </div>
                  <div className="mega-menu-divider"></div>
                  <div className="mega-menu-bottom">
                    <div className="mega-section-title">RESOURCES</div>
                    <div className="mega-menu-grid">
                      <div className="mega-grid-item">
                        <a href="#">Contact Admin</a>
                        <p>Reach out to the facility management team</p>
                      </div>
                      <div className="mega-grid-item">
                        <a href="#">Rules & Policies</a>
                        <p>Read the terms for using DTC facilities</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="nav-item">
              <a href="#contact" className="nav-link">About</a>
              <div className="mega-menu">
                <div className="mega-menu-content">
                  <div className="mega-menu-top">
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">🎯</div>
                      <span>Our Mission</span>
                    </a>
                    <Link to="/admin" className="mega-menu-icon-link">
                      <div className="mega-icon">🔐</div>
                      <span>Admin Portal</span>
                    </Link>
                    <a href="#" className="mega-menu-icon-link">
                      <div className="mega-icon">📞</div>
                      <span>Contact Us</span>
                    </a>
                  </div>
                  <div className="mega-menu-divider"></div>
                  <div className="mega-menu-bottom">
                    <div className="mega-section-title">COMPANY</div>
                    <div className="mega-menu-grid">
                      <div className="mega-grid-item">
                        <a href="#">Location Map</a>
                        <p>Find the DTC building in Iligan City</p>
                      </div>
                      <div className="mega-grid-item">
                        <a href="#">Operating Hours</a>
                        <p>See when the facilities are open</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="nav-actions">
            <a href="#" className="nav-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                strokeLinejoin="round" className="icon-search">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </a>
          </div>
        </div>
      </nav>

      <div className="social-sidebar">
        <a href="#" title="Facebook">
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" width="20" height="20">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
          </svg>
        </a>
        <a href="#" title="Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
            strokeLinejoin="round" width="20" height="20">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
          </svg>
        </a>
        <a href="#" title="YouTube">
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" width="20" height="20">
            <path
              d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.13 1 12 1 12s0 3.87.46 5.58a2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.87 23 12 23 12s0-3.87-.46-5.58z">
            </path>
            <polygon fill="white" points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon>
          </svg>
        </a>
        <a href="#" title="Twitter">
          <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" width="20" height="20">
            <path
              d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z">
            </path>
          </svg>
        </a>
      </div>
    </>
  );
}
