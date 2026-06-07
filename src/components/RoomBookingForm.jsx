import React, { useRef } from 'react';

export default function RoomBookingForm({ onSubmitLocationChange }) {
  const formRef = useRef(null);

  const handleRoomSubmit = async (e) => {
    e.preventDefault();
    // we will implement submission logic later
    console.log("Room booking submitted!");
  };

  return (
    <form id="room-form" ref={formRef} onSubmit={handleRoomSubmit}>
      <div className="booking-row">
        <div className="booking-inputs-wrapper">
          <div className="form-group-inline">
            <label className="form-label">DTC Location</label>
            <select name="dtcOffice" id="roomLocationSelect" className="form-control"
              onChange={(e) => onSubmitLocationChange && onSubmitLocationChange(e.target.value)} required>
              <option value="">Select Location</option>
              <option value="Iligan City, LDN">Iligan City</option>
              <option value="Maramag, Bukidnon">Maramag</option>
              <option value="Tubod, LDN">Tubod</option>
            </select>
          </div>
          <div className="form-group-inline">
            <label className="form-label">Room Type</label>
            <select name="roomType" className="form-control" required>
              <option value="">Select a Room</option>
              <option value="Conference Room">Conference Room</option>
              <option value="Collaboration Room I">Collaboration Room I</option>
              <option value="Collaboration Room II">Collaboration Room II</option>
              <option value="Training Center">Training Center</option>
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
          <div className="form-group-inline narrow">
            <label className="form-label">Pax</label>
            <input type="number" name="participants" className="form-control" min="1" max="100" placeholder="1"
              required />
          </div>
        </div>
        <button type="submit" className="btn btn-ceb-blue btn-search-inline">Submit</button>
      </div>

      <div className="details-grid">
        <div className="form-group">
          <label className="form-label">Event Name</label>
          <input type="text" name="eventName" className="form-control" placeholder="e.g. Project Launch" required />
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
          <input type="file" name="requestLetter" className="form-control" accept=".pdf,image/png,image/jpeg,image/jpg"
            required />
        </div>
      </div>
    </form>
  );
}
