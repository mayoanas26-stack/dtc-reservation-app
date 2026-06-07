import React, { useState } from 'react';

export default function Admin() {
  const [session, setSession] = useState(null);
  const [activeSection, setActiveSection] = useState('section-rooms');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Placeholder login
    setSession({ username, location: 'Iligan City' });
  };

  const logout = () => {
    setSession(null);
    setUsername('');
    setPassword('');
  };

  if (!session) {
    return (
      <div id="login-container" className="container text-center" style={{ maxWidth: '400px', margin: '100px auto', padding: '30px', background: 'var(--white)', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--shadow-hover)' }}>
        <h2 className="mb-2">Admin Login</h2>
        <form id="login-form" onSubmit={handleLogin}>
          <div className="form-group mb-1 text-left">
            <label className="form-label">Username</label>
            <input type="text" className="form-control" value={username} onChange={e => setUsername(e.target.value)} required />
          </div>
          <div className="form-group mb-2 text-left">
            <label className="form-label">Password</label>
            <input type="password" className="form-control" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Login</button>
        </form>
      </div>
    );
  }

  return (
    <div id="dashboard-container" className="container" style={{ padding: '40px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="mb-3">
        <h1 className="text-navy" style={{ margin: 0 }}>Manage Bookings - <span id="dashboard-location">{session.location}</span></h1>
        <button className="btn btn-outline" onClick={logout}>Logout</button>
      </div>

      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        {/* Sidebar */}
        <div className="admin-sidebar" style={{ flex: '0 0 250px', background: 'var(--white)', borderRadius: 'var(--border-radius-lg)', padding: '20px 0', boxShadow: 'var(--shadow-subtle)', alignSelf: 'start' }}>
          <ul className="sidebar-menu" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li className={activeSection === 'section-rooms' ? 'active' : ''} onClick={() => setActiveSection('section-rooms')} style={{ padding: '15px 25px', cursor: 'pointer', borderLeft: activeSection === 'section-rooms' ? '4px solid var(--primary-yellow)' : '4px solid transparent', background: activeSection === 'section-rooms' ? '#e6f0fa' : 'transparent', fontWeight: activeSection === 'section-rooms' ? 'bold' : '500' }}>Room Reservations</li>
            <li className={activeSection === 'section-starlink' ? 'active' : ''} onClick={() => setActiveSection('section-starlink')} style={{ padding: '15px 25px', cursor: 'pointer', borderLeft: activeSection === 'section-starlink' ? '4px solid var(--primary-yellow)' : '4px solid transparent', background: activeSection === 'section-starlink' ? '#e6f0fa' : 'transparent', fontWeight: activeSection === 'section-starlink' ? 'bold' : '500' }}>Starlink Installations</li>
            <li className={activeSection === 'section-featured' ? 'active' : ''} onClick={() => setActiveSection('section-featured')} style={{ padding: '15px 25px', cursor: 'pointer', borderLeft: activeSection === 'section-featured' ? '4px solid var(--primary-yellow)' : '4px solid transparent', background: activeSection === 'section-featured' ? '#e6f0fa' : 'transparent', fontWeight: activeSection === 'section-featured' ? 'bold' : '500' }}>Featured Rooms</li>
          </ul>
        </div>

        {/* Main Content Area */}
        <div style={{ flex: 1, minWidth: 0 }}>
          {activeSection === 'section-rooms' && (
            <div id="section-rooms" className="dashboard-section active" style={{ background: 'var(--white)', padding: '30px', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--shadow-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="mb-2">
                <h2 style={{ margin: 0 }}>Room Reservations</h2>
                <button className="btn btn-primary" style={{ padding: '8px 16px' }}>+ Add Reservation</button>
              </div>
              <div className="table-wrapper" style={{ overflowX: 'auto' }}>
                <table className="admin-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th>Booking ID</th><th>Location</th><th>Event Name</th><th>Full Name</th><th>Status</th><th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td colSpan="6" className="text-center">Loading...</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'section-starlink' && (
            <div id="section-starlink" className="dashboard-section active" style={{ background: 'var(--white)', padding: '30px', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--shadow-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="mb-2">
                <h2 style={{ margin: 0 }}>Starlink Installations</h2>
                <button className="btn btn-primary" style={{ padding: '8px 16px' }}>+ Add Reservation</button>
              </div>
              <div className="table-wrapper" style={{ overflowX: 'auto' }}>
                <table className="admin-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th>Booking ID</th><th>Location</th><th>Event Name</th><th>Full Name</th><th>Status</th><th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td colSpan="6" className="text-center">Loading...</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeSection === 'section-featured' && (
            <div id="section-featured" className="dashboard-section active" style={{ background: 'var(--white)', padding: '30px', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--shadow-subtle)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }} className="mb-2">
                <h2 style={{ margin: 0 }}>Featured Rooms</h2>
                <button className="btn btn-primary" style={{ padding: '8px 16px' }}>+ Add Room</button>
              </div>
              <div className="table-wrapper" style={{ overflowX: 'auto' }}>
                <table className="admin-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th>Image</th><th>Title</th><th>Location</th><th>Capacity</th><th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td colSpan="5" className="text-center">Loading...</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
