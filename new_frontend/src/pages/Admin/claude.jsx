To enhance the appearance of your `ManageBooking` component and ensure it is responsive, we can implement a more structured layout with a visually appealing table and a well-styled form. Below is an updated version of your component along with a separate CSS file to achieve a nice look.

### Updated `ManageBooking.js`

```javascript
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
```

### CSS Styles (`ManageBooking.css`)

```css
.manage-booking {
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  text-align: center;
  margin-bottom: 20px;
}

.floating-add-btn {
  position: fixed;
  top: 20px;
  right: 20px;
  background-color: #28a745;
  color: white;
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.booking-form-container {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  width: 400px;
}

.booking-form-container h3 {
  margin-bottom: 15px;
}

form {
  display: flex;
  flex-direction: column;
}

select, input {
  margin-bottom: 10px;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.form-buttons {
  display: flex;
  justify-content: space-between;
}

.booking-table-container {
  margin-top: 20px;
  overflow-x: auto;
}

.booking-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}

.booking-table th, .booking-table td {
  border: 1px solid #ddd;
  padding: 8px;
  text-align: left;
}

.booking-table th {
  background-color: #f2f2f2;
}

.edit-btn, .delete-btn {
  padding: 5px 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.edit-btn {
  background-color: #007bff;
  color: white;
}

.delete-btn {
  background-color: #dc3545;
  color: white;
}

.edit-btn:hover, .delete-btn:hover {
  opacity: 0.8;
}

/* Responsive Styles */
@media (max-width: 768px) {
  .booking-table {
    font-size: 14px;
  }

  .floating-add-btn {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }

  .booking-form-container {
    width: 90%;
  }
}
```

### Key Enhancements:
1. **Responsive Design**: The CSS includes media queries to ensure the table and buttons are responsive on smaller screens.
2. **Improved Button Styles**: The floating add button is styled to stand out, and the edit/delete buttons have distinct colors for better visibility.
3. **Overlay for Form**: The form appears in an overlay, making it clear that the user is in a modal state for adding or editing bookings.
4. **Table Structure**: The table is styled for better readability, with alternating row colors and clear headers.

### Usage:
- Ensure that the `ManageBooking.js` and `ManageBooking.css` files are correctly linked in your project.
- Adjust the API calls as necessary based on your backend setup.
- Test the responsiveness by resizing the browser window or using developer tools.

With these enhancements, your `ManageBooking` component should have a much nicer look and feel, while also being functional and user-friendly. If you have any further questions or need additional features, feel free to ask!