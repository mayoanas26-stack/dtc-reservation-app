import React, { useState } from 'react';

export default function Attendance() {
  const [activeLocation, setActiveLocation] = useState('Iligan City');
  
  return (
    <div style={{ padding: '40px 0' }} className="container text-center">
      <h2 className="mb-2 text-navy">Event Attendance Tracker</h2>
      <p className="text-muted">Currently under construction. The data connection to the API needs to be established.</p>
    </div>
  );
}
