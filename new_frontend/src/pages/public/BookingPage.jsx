import React, { useState, useEffect } from "react";
import axiosInstance from "../../axiosInstance";
import "../../pages/styles/BookingPage.css";
import { useLocation } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ChevronLeft, ChevronRight, Calendar, Clock, User, Mail, Phone, MapPin } from "lucide-react";

import CountrySelect from "../../components/CountrySelect";

function ModernBookingPage() {
  const location = useLocation();
  const { stadiumID } = location.state || {};

  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [name, setName] = useState("");
  const [phonePrefix, setPhonePrefix] = useState("+255");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [time, setTime] = useState("");
  const [bookedDates, setBookedDates] = useState([]);
  const [bookedTimeSlots, setBookedTimeSlots] = useState([]);
  const [viewMode, setViewMode] = useState("Month");
  const [bookingsData, setBookingsData] = useState([]);

  const timeSlots = [
    "09:00 - 11:00",
    "11:00 - 13:00", 
    "14:00 - 16:00",
    "16:00 - 18:00",
    "19:00 - 21:00",
    "21:00 - 23:00",
  ];

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const weekDays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const weekDaysFull = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  useEffect(() => {
    if (!stadiumID) return;
    axiosInstance
      .get("/bookings")
      .then((res) => {
        const stadiumBookings = res.data.filter(
          (b) => b.stadiumID === Number(stadiumID)
        );
        setBookedDates(stadiumBookings.map((b) => b.bookingDate));
        setBookingsData(stadiumBookings);
      })
      .catch((err) => console.error("Error fetching bookings:", err));
  }, [stadiumID]);

  useEffect(() => {
    if (!selectedDate || !stadiumID) {
      setBookedTimeSlots([]);
      return;
    }

    const bookingDateStr = selectedDate.toISOString().split("T")[0];
    const bookedForDateAndStadium = bookingsData.filter(
      (b) => b.bookingDate === bookingDateStr && b.stadiumID === Number(stadiumID)
    );

    const times = bookedForDateAndStadium.map((b) => {
      const start = b.startTime.slice(0, 5);
      const end = b.endTime.slice(0, 5);
      return `${start} - ${end}`;
    });

    setBookedTimeSlots(times);
  }, [selectedDate, stadiumID, bookingsData]);

  // Navigation functions
  const navigateDate = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (viewMode === "Month") {
        newDate.setMonth(prev.getMonth() + direction);
      } else if (viewMode === "Week") {
        newDate.setDate(prev.getDate() + (direction * 7));
      } else if (viewMode === "Day") {
        newDate.setDate(prev.getDate() + direction);
      }
      return newDate;
    });
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  // Get week dates
  const getWeekDates = (date) => {
    const startOfWeek = new Date(date);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day;
    startOfWeek.setDate(diff);
    
    const weekDates = [];
    for (let i = 0; i < 7; i++) {
      const weekDate = new Date(startOfWeek);
      weekDate.setDate(startOfWeek.getDate() + i);
      weekDates.push(weekDate);
    }
    return weekDates;
  };

  // Get days in month (existing function)
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (let i = 0; i < startingDayOfWeek; i++) {
      const prevMonthDate = new Date(year, month, -startingDayOfWeek + i + 1);
      days.push({ date: prevMonthDate, isCurrentMonth: false });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      days.push({ date: new Date(year, month, day), isCurrentMonth: true });
    }

    const remainingCells = 42 - days.length;
    for (let day = 1; day <= remainingCells; day++) {
      days.push({ date: new Date(year, month + 1, day), isCurrentMonth: false });
    }

    return days;
  };

  // Get bookings for a specific date
  const getBookingsForDate = (date) => {
    const dateStr = date.toISOString().split("T")[0];
    return bookingsData.filter(b => b.bookingDate === dateStr);
  };

  // Get header text based on view mode
  const getHeaderText = () => {
    if (viewMode === "Month") {
      return `${months[currentDate.getMonth()].toUpperCase()} ${currentDate.getFullYear()}`;
    } else if (viewMode === "Week") {
      const weekDates = getWeekDates(currentDate);
      const startDate = weekDates[0];
      const endDate = weekDates[6];
      const startMonth = months[startDate.getMonth()].toUpperCase().slice(0, 3);
      const endMonth = months[endDate.getMonth()].toUpperCase().slice(0, 3);
      
      if (startDate.getMonth() === endDate.getMonth()) {
        return `${startMonth} ${startDate.getDate()} – ${endDate.getDate()}, ${startDate.getFullYear()}`;
      } else {
        return `${startMonth} ${startDate.getDate()} – ${endMonth} ${endDate.getDate()}, ${startDate.getFullYear()}`;
      }
    } else {
      const dayName = weekDaysFull[currentDate.getDay()].toUpperCase();
      const monthName = months[currentDate.getMonth()].toUpperCase();
      return `${dayName}, ${monthName} ${currentDate.getDate()}, ${currentDate.getFullYear()}`;
    }
  };

  const handleDateClick = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (date < today) {
      toast.error("You cannot book a past date.");
      return;
    }

    setSelectedDate(date);
    setTime("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (phone.length !== 9) {
      toast.error("Phone number must be exactly 9 digits.");
      return;
    }

    try {
      const customerRes = await axiosInstance.post("/customers/check-or-create", {
        email,
        phone: phonePrefix + phone,
        name,
      });
      const customerID = customerRes.data.customerID;

      const bookingDate = selectedDate.toISOString().split("T")[0];
      const [startTime, endTime] = time.split(" - ");
      const payload = {
        customerID,
        stadiumID: Number(stadiumID),
        bookingDate,
        startTime: `${startTime}:00`,
        endTime: `${endTime}:00`,
        status: "PENDING",
      };

      await axiosInstance.post("/bookings", payload);

      toast.success("Booking successful!");
      setName("");
      setPhone("");
      setEmail("");
      setTime("");
      setSelectedDate(null);
      setBookedTimeSlots([]);
      
      // Refresh bookings data
      const res = await axiosInstance.get("/bookings");
      const stadiumBookings = res.data.filter(b => b.stadiumID === Number(stadiumID));
      setBookedDates(stadiumBookings.map(b => b.bookingDate));
      setBookingsData(stadiumBookings);
    } catch (error) {
      console.error("Booking failed:", error);
      toast.error("Failed to make booking, please try again.");
    }
  };

  const isDateFullyBooked = (date) => {
    const formatted = date.toISOString().split("T")[0];
    const bookingsForDate = bookedDates.filter((d) => d === formatted).length;
    return bookingsForDate >= timeSlots.length;
  };

  const getDateStatus = (date, isCurrentMonth = true) => {
    if (!isCurrentMonth) return "other-month";
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const formatted = date.toISOString().split("T")[0];

    if (date < today) return "past";
    if (isDateFullyBooked(date)) return "fully-booked";
    if (bookedDates.includes(formatted)) return "partially-booked";
    return "available";
  };

  // Render different views
  const renderMonthView = () => {
    const days = getDaysInMonth(currentDate);
    
    return (
      <div className="calendar-grid">
        <div className="week-headers">
          {weekDays.map(day => (
            <div key={day} className="week-header">{day}</div>
          ))}
        </div>
        <div className="calendar-days">
          {days.map((dayObj, index) => {
            const status = getDateStatus(dayObj.date, dayObj.isCurrentMonth);
            const isSelected = selectedDate && dayObj.date.toDateString() === selectedDate.toDateString();
            
            return (
              <div
                key={index}
                className={`calendar-day ${status} ${isSelected ? 'selected' : ''}`}
                onClick={() => dayObj.isCurrentMonth && handleDateClick(dayObj.date)}
              >
                <span className="day-number">{dayObj.date.getDate()}</span>
                {status === 'partially-booked' && (
                  <div className="booking-indicator">
                    {bookedDates.filter(d => d === dayObj.date.toISOString().split("T")[0]).length}/5p Booked
                  </div>
                )}
                {status === 'fully-booked' && (
                  <div className="booking-indicator fully">
                    Fully Booked
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderWeekView = () => {
    const weekDates = getWeekDates(currentDate);
    
    return (
      <div className="week-view">
        <div className="week-headers">
          {weekDates.map((date, index) => ( 
            <div key={index} className="week-column-header">
              <div className="week-day-name">{weekDays[index]}</div>
              <div className="week-day-date">{`${date.getMonth() + 1}/${date.getDate()}`}</div>
            </div>
          ))}
        </div>
        <div className="week-columns">
          {weekDates.map((date, index) => {
            const bookings = getBookingsForDate(date);
            const status = getDateStatus(date);
            
            return (
              <div 
                key={index} 
                className={`week-column ${status}`}
                onClick={() => handleDateClick(date)}
              >
                {bookings.map((booking, bookingIndex) => {
                  const startTime = booking.startTime.slice(0, 5);
                  const endTime = booking.endTime.slice(0, 5);
                  return (
                    <div key={bookingIndex} className="week-event">
                      {startTime} Stadium Booking
                    </div>
                  );
                })}
                {/* {status === 'available' && bookings.length === 0 && (
                  <div className="week-available">Click to book</div>
                )} */}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderDayView = () => {
    const bookings = getBookingsForDate(currentDate);
    const status = getDateStatus(currentDate);
    
    return (
      <div className="day-view">
        <div className="day-header">
          <h3>{weekDaysFull[currentDate.getDay()].toUpperCase()}</h3>
        </div>
        <div className="day-content">
          {bookings.length > 0 ? (
            bookings.map((booking, index) => {
              const startTime = booking.startTime.slice(0, 5);
              const endTime = booking.endTime.slice(0, 5);
              return (
                <div key={index} className="day-event">
                  <div className="event-time">{startTime}</div>
                  <div className="event-details">
                    <div className="event-title">Stadium Booking</div>
                    <div className="event-duration">{startTime} - {endTime}</div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="day-empty">
              <div className="empty-message">No bookings for this day</div>
              {status === 'available' && (
                <button 
                  className="book-day-btn"
                  onClick={() => handleDateClick(currentDate)}
                >
                  Book This Day
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="modern-calendar-container">
      {/* Header */}
      <div className="calendar-header">
        <div className="header-left">
          <h1 className="calendar-title">
            <Calendar size={24} />
            Stadium Booking Calendar
          </h1>
          <div className="breadcrumb">
            <span>Zegva</span>
            <ChevronRight size={16} />
            <span>Stadium {stadiumID}</span>
          </div>
        </div>
      </div>

      <div className="calendar-layout">
        {/* Left Sidebar */}
        <div className="calendar-sidebar">
          <div className="created-events">
            <h3>Created Events</h3>
            <button className="add-event-btn">Add new event..</button>
          </div>
          
          <div className="draggable-events">
            <h3>Calendar Keys</h3>
            <div className="event-items">
              <div className="event-item available">Available Slots</div>
              <div className="event-item partially-booked">Partially Booked</div>
              <div className="event-item fully-booked">Fully Booked</div>
              <div className="event-item past">Previous Dates</div>
            </div>
            
          </div>
        </div>

        {/* Main Calendar */}
        <div className="calendar-main">
          {/* Calendar Controls */}
          <div className="calendar-controls">
            <div className="nav-buttons">
              <button className="nav-btn" onClick={() => navigateDate(-1)}>
                <ChevronLeft size={20} />
              </button>
              <button className="nav-btn" onClick={() => navigateDate(1)}>
                <ChevronRight size={20} />
              </button>
              <button className="today-btn" onClick={goToToday}>Today</button>
            </div>
            
            <h2 className="month-year">{getHeaderText()}</h2>
            
            <div className="view-modes">
              <button 
                className={`view-btn ${viewMode === 'Month' ? 'active' : ''}`}
                onClick={() => setViewMode('Month')}
              >
                Month
              </button>
              <button 
                className={`view-btn ${viewMode === 'Week' ? 'active' : ''}`}
                onClick={() => setViewMode('Week')}
              >
                Week
              </button>
              <button 
                className={`view-btn ${viewMode === 'Day' ? 'active' : ''}`}
                onClick={() => setViewMode('Day')}
              >
                Day
              </button>
            </div>
          </div>

          {/* Calendar Views */}
          {viewMode === 'Month' && renderMonthView()}
          {viewMode === 'Week' && renderWeekView()}
          {viewMode === 'Day' && renderDayView()}
        </div>
      </div>

      {/* Booking Modal */}
      {selectedDate && (
        <div className="booking-modal-overlay" onClick={() => setSelectedDate(null)}>
          <div className="booking-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>
                <MapPin size={20} />
                Book Stadium {stadiumID}
              </h3>
              <p>{selectedDate.toDateString()}</p>
              <button className="close-btn" onClick={() => setSelectedDate(null)}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-group">
                <label>
                  <User size={18} />
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <Phone size={18} />
                  Phone Number
                </label>
                <div className="phone-input">
                  <CountrySelect
                    value={phonePrefix}
                    onChange={(e) => setPhonePrefix(e.target.value)}
                  />
                  <input
                    type="number"
                    placeholder="9-digit number"
                    value={phone}
                    onChange={(e) => {
                      if (e.target.value.length <= 9) setPhone(e.target.value);
                    }}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>
                  <Mail size={18} />
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="form-group">
                <label>
                  <Clock size={18} />
                  Select Time Slot
                </label>
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                >
                  <option value="">Choose a time slot...</option>
                  {timeSlots.map((slot, index) => (
                    <option
                      key={index}
                      value={slot}
                      disabled={bookedTimeSlots.includes(slot)}
                    >
                      {slot} {bookedTimeSlots.includes(slot) ? "(Booked)" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="submit-btn"
                disabled={!time}
              >
                Confirm Booking
              </button>
            </form>
          </div>
        </div>
      )}

      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />
    </div>
  );
}

export default ModernBookingPage;