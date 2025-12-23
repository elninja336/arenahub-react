import React, { useState, useEffect } from "react";
import axiosInstance from "../../axiosInstance";
import "../styles/ManageBooking.css";

const ManageBooking = () => {
  const [bookings, setBookings] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [stadiums, setStadiums] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [customerID, setCustomerID] = useState("");
  const [stadiumID, setStadiumID] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [status, setStatus] = useState("PENDING");
  const [editingID, setEditingID] = useState(null);

  useEffect(() => {
    fetchBookings();
    fetchCustomers();
    fetchStadiums();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axiosInstance.get("/bookings");
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  const fetchCustomers = async () => {
    try {
      const res = await axiosInstance.get("/customers");
      setCustomers(res.data);
    } catch (err) {
      console.error("Error fetching customers:", err);
    }
  };

  const fetchStadiums = async () => {
    try {
      const res = await axiosInstance.get("/stadiums");
      setStadiums(res.data);
    } catch (err) {
      console.error("Error fetching stadiums:", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        customerID: parseInt(customerID),
        stadiumID: parseInt(stadiumID),
        bookingDate,
        startTime,
        endTime,
        status,
      };

      if (editingID) {
        await axiosInstance.put(`/bookings/${editingID}`, payload);
        setEditingID(null);
      } else {
        await axiosInstance.post("/bookings", payload);
      }

      fetchBookings();
      resetForm();
    } catch (err) {
      console.error("Error saving booking:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      await axiosInstance.delete(`/bookings/${id}`);
      fetchBookings();
    } catch (err) {
      console.error("Error deleting booking:", err);
    }
  };

  const handleEdit = (booking) => {
    setEditingID(booking.bookingID);
    setCustomerID(booking.customerID);
    setStadiumID(booking.stadiumID);
    setBookingDate(booking.bookingDate);
    setStartTime(booking.startTime);
    setEndTime(booking.endTime);
    setStatus(booking.status);
    setShowForm(true);
  };

  const resetForm = () => {
    setCustomerID("");
    setStadiumID("");
    setBookingDate("");
    setStartTime("");
    setEndTime("");
    setStatus("PENDING");
    setShowForm(false);
  };

  return (
    <div className="manage-booking">
      <h1>Manage Bookings</h1>

      <button className="floating-add-btn" onClick={() => setShowForm(true)}>
        Add Booking
      </button>

      {showForm && (
        <div className="overlay">
          <div className="booking-form-container">
            <h3>{editingID ? "Edit Booking" : "Add New Booking"}</h3>
            <form onSubmit={handleSubmit}>
              <select value={customerID} onChange={(e) => setCustomerID(e.target.value)} required>
                <option value="">Select Customer</option>
                {customers.map(c => <option key={c.customerID} value={c.customerID}>{c.name}</option>)}
              </select>

              <select value={stadiumID} onChange={(e) => setStadiumID(e.target.value)} required>
                <option value="">Select Stadium</option>
                {stadiums.map(s => <option key={s.stadiumID} value={s.stadiumID}>{s.name}</option>)}
              </select>

              <input type="date" value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} required />
              <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} required />
              <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} required />

              <select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="PENDING">Pending</option>
                <option value="CONFIRMED">Confirmed</option>
                <option value="CANCELLED">Cancelled</option>
              </select>

              <div className="form-buttons">
                <button type="submit">{editingID ? "Update" : "Add Booking"}</button>
                <button type="button" className="cancel-btn" onClick={resetForm}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="booking-table-container">
        <table className="booking-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Stadium</th>
              <th>Booking Date</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.length > 0 ? bookings.map(b => (
              <tr key={b.bookingID}>
                <td>{b.bookingID}</td>
                <td>{customers.find(c => c.customerID === b.customerID)?.name}</td>
                <td>{stadiums.find(s => s.stadiumID === b.stadiumID)?.name}</td>
                <td>{b.bookingDate}</td>
                <td>{b.startTime}</td>
                <td>{b.endTime}</td>
                <td>{b.status}</td>
                <td>
                  <button className="edit-btn" onClick={() => handleEdit(b)}>Edit</button>
                  <button className="delete-btn" onClick={() => handleDelete(b.bookingID)}>Delete</button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan="8">No bookings available.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBooking;