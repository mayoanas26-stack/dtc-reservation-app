import React, { useState, useEffect } from 'react';
import RoomBookingForm from '../components/RoomBookingForm';
import StarlinkBookingForm from '../components/StarlinkBookingForm';

export default function Home() {
  const [activeTab, setActiveTab] = useState('room');
  const [activeLocation, setActiveLocation] = useState('Iligan City');
  const [calendarType, setCalendarType] = useState('room');
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=1920&q=80',
    'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1920&q=80'
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const toggleAccordion = (e) => {
    e.currentTarget.parentElement.classList.toggle('open');
  };

  const calendarData = {
    room: {
      'Iligan City': 'https://calendar.google.com/calendar/embed?src=74c461b985396e58f4c74c16781132d175467b885dab2c5dccca78c1fc5fb15d%40group.calendar.google.com&ctz=UTC',
      'Maramag': 'https://calendar.google.com/calendar/embed?src=7b6021acb428aafff8f6298bcf57384438a753c104687b917e3a7304e83df5b0%40group.calendar.google.com&ctz=UTC',
      'Tubod': 'https://calendar.google.com/calendar/embed?src=67125dd06ad0f22ea8962424c2c86d3bba9136b7f302b1e0f01327cb99fa6839%40group.calendar.google.com&ctz=UTC'
    },
    starlink: {
      'Iligan City': 'https://calendar.google.com/calendar/embed?src=8eca883d143feda1c2cd37cfa04998c9ac0cc0eec8a696b46288f88b9fbbbfb0%40group.calendar.google.com&ctz=UTC',
      'Maramag': 'https://calendar.google.com/calendar/embed?src=80111038c62873bb4e7aa109e63ce3c5a05e9145e7898903beb29248a4cbc8e6%40group.calendar.google.com&ctz=UTC',
      'Tubod': 'https://calendar.google.com/calendar/embed?src=3a31b1d52dcd1df9fe0fb7a65abb96fb05482f168a2bbf839f8e9d833a8f70d5%40group.calendar.google.com&ctz=UTC'
    }
  };

  // Featured Rooms mock data for now
  const [featuredRooms, setFeaturedRooms] = useState([]);
  
  useEffect(() => {
    // In a real app we fetch this from Code.gs API endpoint
    // For now we use the mock data originally generated
    const defaultRooms = [
        ['Iligan City', 'Conference Room', 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=600&q=80', 'Available', '', 20, 20, 5, 1],
        ['Iligan City', 'Collaboration Room I', 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=600&q=80', 'Limited', 'background:#e74c3c; color:#fff;', 10, 10, 3, 2],
        ['Iligan City', 'Collaboration Room II', 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80', 'Available', '', 10, 10, 3, 2],
        ['Iligan City', 'Training Center', 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80', 'Available', '', 50, 50, 10, 1],
        ['Maramag', 'Conference Room', 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80', 'Available', '', 25, 25, 6, 2],
        ['Tubod', 'Conference Room', 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=600&q=80', 'Limited', 'background:#e74c3c; color:#fff;', 15, 15, 4, 1]
    ];
    
    const parsed = defaultRooms.filter(r => r[0] === activeLocation).map(r => ({
      location: r[0], title: r[1], img: r[2], badge: r[3], badgeStyle: r[4], pax: r[5], chairs: r[6], tables: r[7], pcs: r[8]
    }));
    setFeaturedRooms(parsed);
  }, [activeLocation]);

  const mapValueToLocation = {
    'Iligan City, LDN': 'Iligan City',
    'Maramag, Bukidnon': 'Maramag',
    'Tubod, LDN': 'Tubod'
  };

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-slider">
          {slides.map((slide, index) => (
            <div key={index} className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundImage: `url('${slide}')` }}>
            </div>
          ))}
        </div>

        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-dots">
              {slides.map((_, index) => (
                <div key={index} className={`dot ${index === currentSlide ? 'active' : ''}`} onClick={() => setCurrentSlide(index)}></div>
              ))}
            </div>

            <div id="booking-widget">
              <div className="booking-widget">
                <div className="widget-tabs">
                  <button className={`tab-btn ${activeTab === 'room' ? 'active' : ''}`} onClick={() => setActiveTab('room')}>
                    <span className="tab-icon">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
                        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 21h18"></path>
                        <path d="M9 8h1"></path>
                        <path d="M9 12h1"></path>
                        <path d="M14 8h1"></path>
                        <path d="M14 12h1"></path>
                        <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"></path>
                      </svg>
                    </span> Book a Room
                  </button>
                  <button className={`tab-btn ${activeTab === 'starlink' ? 'active' : ''}`} onClick={() => setActiveTab('starlink')}>
                    <span className="tab-icon">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
                        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
                        <path d="M1.42 9a16 16 0 0 1 21.16 0"></path>
                        <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
                        <line x1="12" y1="20" x2="12.01" y2="20"></line>
                      </svg>
                    </span> Book Starlink
                  </button>
                </div>
                <div className="tab-content-container">
                  <div className={`tab-content ${activeTab === 'room' ? 'active' : ''}`}>
                    <RoomBookingForm onSubmitLocationChange={(val) => mapValueToLocation[val] && setActiveLocation(mapValueToLocation[val])} />
                  </div>
                  <div className={`tab-content ${activeTab === 'starlink' ? 'active' : ''}`}>
                    <StarlinkBookingForm onSubmitLocationChange={(val) => mapValueToLocation[val] && setActiveLocation(mapValueToLocation[val])} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Ticker */}
      <div className="events-ticker-wrapper">
        <div className="events-ticker-label">
          UPCOMING EVENTS
        </div>
        <div className="events-ticker-container">
          <div className="events-ticker-track">
            {/* Original Set */}
            <div className="ticker-item"><span className="ticker-date">JUN 15</span><span className="ticker-title">Tech Startup Pitch</span></div>
            <div className="ticker-item"><span className="ticker-date">JUL 02</span><span className="ticker-title">Q3 Strategic Planning</span></div>
            <div className="ticker-item"><span className="ticker-date">AUG 10</span><span className="ticker-title">Annual Partner Summit</span></div>
            <div className="ticker-item"><span className="ticker-date">SEP 05</span><span className="ticker-title">Leadership Training Seminar</span></div>
            {/* Duplicate Set for Seamless Infinite Scroll */}
            <div className="ticker-item"><span className="ticker-date">JUN 15</span><span className="ticker-title">Tech Startup Pitch</span></div>
            <div className="ticker-item"><span className="ticker-date">JUL 02</span><span className="ticker-title">Q3 Strategic Planning</span></div>
            <div className="ticker-item"><span className="ticker-date">AUG 10</span><span className="ticker-title">Annual Partner Summit</span></div>
            <div className="ticker-item"><span className="ticker-date">SEP 05</span><span className="ticker-title">Leadership Training Seminar</span></div>
          </div>
        </div>
      </div>

      {/* Featured Rooms */}
      <section id="rooms" className="section-padding" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="section-heading">
            <h2>Featured Rooms</h2>
            <div className="location-tabs">
              <button className={`loc-tab ${activeLocation === 'Iligan City' ? 'active' : ''}`} onClick={() => setActiveLocation('Iligan City')}>Iligan City</button>
              <button className={`loc-tab ${activeLocation === 'Maramag' ? 'active' : ''}`} onClick={() => setActiveLocation('Maramag')}>Maramag</button>
              <button className={`loc-tab ${activeLocation === 'Tubod' ? 'active' : ''}`} onClick={() => setActiveLocation('Tubod')}>Tubod</button>
            </div>
          </div>
          <div className="cards-grid">
            {featuredRooms.map((room, idx) => (
              <div className="card" key={idx}>
                <div className="card-img">
                  {room.badge && <span className="card-badge" style={room.badgeStyle ? { background: '#e74c3c', color: '#fff' } : {}}>{room.badge}</span>}
                  <img src={room.img} alt={room.title} />
                </div>
                <div className="card-body">
                  <h3 className="card-title">{room.title}</h3>
                  <ul className="room-details">
                    <li>
                      <span className="detail-label">
                        <svg viewBox="0 0 24 24" className="detail-icon" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                        Max Pax
                      </span>
                      <span className="detail-value">{room.pax}</span>
                    </li>
                    <li>
                      <span className="detail-label">
                        <svg viewBox="0 0 24 24" className="detail-icon" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 18v3M17 18v3M5 12h14M5 4h14a2 2 0 0 1 2 2v6H3V6a2 2 0 0 1 2-2z"/></svg>
                        Chairs
                      </span>
                      <span className="detail-value">{room.chairs}</span>
                    </li>
                    <li>
                      <span className="detail-label">
                        <svg viewBox="0 0 24 24" className="detail-icon" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h18M5 8v11M19 8v11M12 8v11"/></svg>
                        Tables
                      </span>
                      <span className="detail-value">{room.tables}</span>
                    </li>
                    <li>
                      <span className="detail-label">
                        <svg viewBox="0 0 24 24" className="detail-icon" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                        PCs
                      </span>
                      <span className="detail-value">{room.pcs}</span>
                    </li>
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Availability Calendar */}
      <section id="schedule" className="section-padding" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="section-heading">
            <h2>Availability Calendar</h2>
            <div className="type-tabs">
              <button className={`type-tab ${calendarType === 'room' ? 'active' : ''}`} onClick={() => setCalendarType('room')}>Room</button>
              <button className={`type-tab ${calendarType === 'starlink' ? 'active' : ''}`} onClick={() => setCalendarType('starlink')}>Starlink</button>
            </div>
          </div>
          <div className="calendar-wrapper">
            <iframe src={calendarData[calendarType][activeLocation]} style={{ border: 0 }} width="100%" height="600" frameBorder="0" scrolling="no"></iframe>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="section-heading">
            <h2>How It Works</h2>
            <div className="section-divider"></div>
          </div>
          <div className="steps">
            <div>
              <div className="step-icon">🔍</div>
              <h4>1. Search & Select</h4>
              <p className="text-muted">Choose your desired room or internet plan.</p>
            </div>
            <div>
              <div className="step-icon">📝</div>
              <h4>2. Fill Details</h4>
              <p className="text-muted">Provide your information in our secure form.</p>
            </div>
            <div>
              <div className="step-icon">✨</div>
              <h4>3. Get Confirmed</h4>
              <p className="text-muted">Receive your booking ID and email confirmation instantly.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section-padding" style={{ background: 'var(--white)' }}>
        <div className="container">
          <div className="section-heading">
            <h2>Frequently Asked Questions</h2>
            <div className="section-divider"></div>
          </div>
          <div className="accordion">
            <div className="accordion-item">
              <div className="accordion-header" onClick={toggleAccordion}>
                What time does the reservation start and end?
                <span className="accordion-icon">+</span>
              </div>
              <div className="accordion-content">
                <p>Reservations start at 2:00 PM, and end at 12:00 NN the following day. Early arrivals or late departures are subject to availability and additional fees.</p>
              </div>
            </div>
            <div className="accordion-item">
              <div className="accordion-header" onClick={toggleAccordion}>
                Are pets allowed in the rooms?
                <span className="accordion-icon">+</span>
              </div>
              <div className="accordion-content">
                <p>Unfortunately, we do not allow pets in the rooms to maintain the comfort of all our guests.</p>
              </div>
            </div>
            <div className="accordion-item">
              <div className="accordion-header" onClick={toggleAccordion}>
                How long does Starlink installation take?
                <span className="accordion-icon">+</span>
              </div>
              <div className="accordion-content">
                <p>Installation typically takes 1-2 hours depending on your roof setup. We schedule it within 3-5 business days after booking confirmation.</p>
              </div>
            </div>
            <div className="accordion-item">
              <div className="accordion-header" onClick={toggleAccordion}>
                Is the Starlink hardware included in the monthly fee?
                <span className="accordion-icon">+</span>
              </div>
              <div className="accordion-content">
                <p>No, there is a one-time hardware fee of ₱28,000 for the standard dish. The prices listed are for the ongoing monthly service.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
