import React, { useState, useEffect } from "react";
import axiosInstance from "../../axiosInstance";
import "../styles/ManageStadium.css";

const ManageStadium = () => {
  const [stadiums, setStadiums] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [playerCapacity, setPlayerCapacity] = useState("");
  const [price, setPrice] = useState("");
  const [locationID, setLocationID] = useState("");

  // Fetch stadiums
  useEffect(() => {
    const fetchStadiums = async () => {
      try {
        const response = await axiosInstance.get("/stadiums");
        setStadiums(response.data);
      } catch (error) {
        console.error("Error fetching stadiums:", error);
      }
    };
    fetchStadiums();
  }, []);

  // Add stadium
  const handleAddStadium = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosInstance.post("/stadiums", {
        name,
        playerCapacity: parseInt(playerCapacity),
        price: parseFloat(price),
        location: {
          locationID: parseInt(locationID),
        },
      });

      setStadiums([...stadiums, response.data]);
      setName("");
      setPlayerCapacity("");
      setPrice("");
      setLocationID("");
      setShowForm(false);
    } catch (error) {
      console.error("Error adding stadium:", error);
    }
  };

  return (
    <div className="manage-stadium">
      {/* Page Title */}
      <h1>Manage Stadiums</h1>

      {/* Floating + Button */}
      <button className="floating-add-btn" onClick={() => setShowForm(!showForm)}>
        +
      </button>

      {/* Stadium Form */}
      {showForm && (
        <form className="stadium-form" onSubmit={handleAddStadium}>
          <h3>Add New Stadium</h3>
          <input
            type="text"
            placeholder="Stadium Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Player Capacity"
            value={playerCapacity}
            onChange={(e) => setPlayerCapacity(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Price"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="Location ID"
            value={locationID}
            onChange={(e) => setLocationID(e.target.value)}
            required
          />
          <button type="submit">Add Stadium</button>
        </form>
      )}

      {/* Stadium Cards */}
      <div className="stadium-grid">
        {stadiums.length > 0 ? (
          stadiums.map((stadium, index) => (
            <div className="stadium-card" key={stadium.stadiumID || index}>
              {/* Map */}
              <div className="stadium-map">
                <iframe
                  title={`map-${stadium.stadiumID}`}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.123456789!2d39.202345!3d-6.165678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1840...%3A0x123456789abcdef!2sStone%20Town%2C%20Zanzibar!5e0!3m2!1sen!2stz!4v1234567890"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Stadium Info */}
              <div className="stadium-info">
                <h2>{stadium.name}</h2>
                <p><strong>City:</strong> {stadium.location?.city}</p>
                <p><strong>Region:</strong> {stadium.location?.region}</p>
                <p><strong>Address:</strong> {stadium.location?.addressDetails}</p>
                <p><strong>Capacity:</strong> {stadium.playerCapacity} players</p>
                <p><strong>Price:</strong> ${stadium.price}</p>
              </div>
            </div>
          ))
        ) : (
          <p>No stadiums available.</p>
        )}
      </div>
    </div>
  );
};

export default ManageStadium;
