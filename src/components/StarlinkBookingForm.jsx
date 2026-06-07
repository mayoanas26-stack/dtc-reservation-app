import React, { useRef } from 'react';

export default function StarlinkBookingForm({ onSubmitLocationChange }) {
  const formRef = useRef(null);

  const handleStarlinkSubmit = async (e) => {
    e.preventDefault();
    // we will implement submission logic later
    console.log("Starlink booking submitted!");
  };

  return (
    <form id="starlink-form" ref={formRef} onSubmit={handleStarlinkSubmit}>
      <div className="booking-row">
        <div className="booking-inputs-wrapper">
          <div className="form-group-inline">
            <label className="form-label">DTC Location</label>
            <select name="dtcOffice" id="starlinkLocationSelect" className="form-control"
              onChange={(e) => onSubmitLocationChange && onSubmitLocationChange(e.target.value)} required>
              <option value="">Select Location</option>
              <option value="Iligan City, LDN">Iligan City</option>
              <option value="Maramag, Bukidnon">Maramag</option>
              <option value="Tubod, LDN">Tubod</option>
            </select>
          </div>
          <div className="form-group-inline">
            <label className="form-label">Start</label>
            <input type="date" name="checkIn" className="form-control" required />
          </div>
          <div className="form-group-inline">
            <label className="form-label">End</label>
            <input type="date" name="checkOut" className="form-control" required />
          </div>
        </div>
        <button type="submit" className="btn btn-ceb-blue btn-search-inline">Submit</button>
      </div>

      <div className="details-grid">
        <div className="form-group">
          <label className="form-label">Event Name</label>
          <input type="text" name="eventName" className="form-control" placeholder="e.g. Regional Assembly" required />
        </div>
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input type="text" name="fullName" className="form-control" placeholder="Juan Dela Cruz" required />
        </div>
        <div className="form-group">
          <label className="form-label">Email Address</label>
          <input type="email" name="email" className="form-control" placeholder="juan@example.com" required />
        </div>
        <div className="form-group">
          <label className="form-label">Phone Number</label>
          <input type="tel" name="phone" className="form-control" placeholder="0917 123 4567" required />
        </div>

        <div className="form-group col-span-2">
          <label className="form-label">Notes (Optional)</label>
          <textarea name="notes" className="form-control" rows="3" style={{ resize: 'vertical', minHeight: '80px' }}
            placeholder="Any additional requirements or details?"></textarea>
        </div>

        <div className="form-group col-span-2">
          <label className="form-label">Attach Request Letter</label>
          <input type="file" name="requestLetter" className="form-control" accept=".pdf,.doc,.docx" required />
        </div>
      </div>
    </form>
  );
}
