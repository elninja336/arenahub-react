import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../axiosInstance";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet"; 
import "leaflet/dist/leaflet.css";
import "../styles/Home.css";

// ✅ Fix Leaflet marker icon issue (important in React builds)
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

export default function Home() {
  const [stadiums, setStadiums] = useState([]);
  const [selectedStadiumID, setSelectedStadiumID] = useState(null);
  const navigate = useNavigate();

  // Fetch stadiums from API
  useEffect(() => {
    axiosInstance
      .get("/stadiums")
      .then((res) => {
        setStadiums(res.data); // API returns array of StadiumResponseDTO
      })
      .catch((err) => console.error("Error fetching stadiums:", err));
  }, []);

  const handleCardClick = (stadiumID) => {
    setSelectedStadiumID(stadiumID);
  };

  const handleViewBookClick = () => {
    if (selectedStadiumID !== null) {
      navigate("/booking", { state: { stadiumID: selectedStadiumID } });
    } else {
      alert("Please select a stadium first!");
    }
  };

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container header-container">
          <h1 className="logo">ArenaHub</h1>
          <nav>
            <ul className="nav-links">
              <li><a href="#about">About</a></li>
              <li><a href="#stadiums">Stadiums</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content container">
        {/* About Section */}
        <section className="hero" id="about">
          <h2>Welcome to ArenaHub</h2>
          <p>Your premier destination to book stadium slots effortlessly and securely.</p>
          <p>Explore our stadiums below and select the perfect venue for your event.</p>
        </section>

        {/* Stadium Selection */}
        <section className="stadium-selection" id="stadiums">
          <h3>Choose Your Stadium</h3>
          <div className="stadiums-grid">
            {stadiums.length === 0 && <p>Loading stadiums...</p>}
            {stadiums.map((stadium) => (
              <div
                key={stadium.stadiumID}
                className={`stadium-card ${selectedStadiumID === stadium.stadiumID ? "selected" : ""}`}
                onClick={() => handleCardClick(stadium.stadiumID)}
                tabIndex={0}
                role="button"
                onKeyDown={(e) => { if (e.key === "Enter") handleCardClick(stadium.stadiumID); }}
                aria-pressed={selectedStadiumID === stadium.stadiumID}
              >
                {/* Map Preview */}
                {stadium.latitude && stadium.longitude ? (
                  <div className="stadium-map">
                    <MapContainer
                      center={[stadium.latitude, stadium.longitude]}
                      zoom={13}
                      scrollWheelZoom={false}
                      style={{ height: "200px", width: "100%", borderRadius: "8px" }}
                      attributionControl={false}
                    >
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                      <Marker position={[stadium.latitude, stadium.longitude]}>
                        <Popup>{stadium.name}</Popup>
                      </Marker>
                    </MapContainer>

                    {/* Google Maps Link */}
                    <div className="google-map-link">
                      <a
                        href={`https://www.google.com/maps?q=${stadium.latitude},${stadium.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        📍 View in Google Maps
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="no-map">No location data</div>
                )}

                {/* Stadium Details */}
                <h4>{stadium.name}</h4>
                <p><strong>Address:</strong> {stadium.address}</p>
                <p><strong>Players Capacity:</strong> {stadium.playerCapacity} players each team</p>
                <p><strong>Description:</strong> {stadium.description}</p>

                {selectedStadiumID === stadium.stadiumID && (
                  <button
                    className="btn-view-book"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewBookClick();
                    }}
                    aria-label={`View and book ${stadium.name}`}
                  >
                    View &amp; Book
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-us" id="contact">
          <h3>Need Assistance?</h3>
          <p>
            Contact our support team at{" "}
            <a href="mailto:support@arenahub.com">support@arenahub.com</a> or call{" "}
            <a href="tel:+255614351336">+255 614 351 336</a>.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-container">
          <p>© 2025 ArenaHub. All rights reserved.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook" target="_blank" rel="noopener noreferrer">Facebook</a> |{" "}
            <a href="#" aria-label="Twitter" target="_blank" rel="noopener noreferrer">Twitter</a> |{" "}
            <a href="#" aria-label="Instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </footer>
    </>
  );
}
