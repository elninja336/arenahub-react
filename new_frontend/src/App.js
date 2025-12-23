import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import "leaflet/dist/leaflet.css";

import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import AdminHome from './pages/Admin/AdminHome';
import BookingPage from './pages/public/BookingPage';
import Home from './pages/public/Home';
import ManageStadium from './pages/Admin/ManageStadium';
import ManageBooking from './pages/Admin/ManageBooking';
import Layout from './components/layout/Layout'
import { BrowserRouter } from 'react-router-dom';
import CustomRouter from './components/common/Router'
import AppRoutes from './components/common/Router';

//Claude version
function App() {
  return (

      <Layout>
        <AppRoutes />
      </Layout>
  );
}

export default App;
//Working version
// function App() {
//   const [openSidebarToggle, setOpenSidebarToggle] = useState(false);

//   const OpenSidebar = () => {
//     setOpenSidebarToggle(!openSidebarToggle);
//   };

//   return (
//     <Router>
//       <div className="grid-container">
//         <Header OpenSidebar={OpenSidebar} />
//         <Sidebar openSidebarToggle={openSidebarToggle} OpenSidebar={OpenSidebar} />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/landing" element={<LandingPage />} />
//           <Route path="/booking" element={<BookingPage />} />
//           <Route path="/manage-stadium" element={<ManageStadium />} />
//           <Route path="/manage-booking" element={<ManageBooking />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;


// // src/App.js
// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import AdminLayout from "./layouts/AdminLayout";
// import CustomerLayout from "./layouts/CustomerLayout";

// // Example pages
// import Header from './components/Header';
// import Sidebar from './components/Sidebar';
// import Home from './components/Home';
// import BookingPage from './pages/BookingPage';
// import LandingPage from './pages/LandingPage';
// import ManageStadium from './pages/ManageStadium';
// import ManageBooking from './pages/ManageBooking';

// function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Admin routes */}
//         <Route path="/admin" element={<AdminLayout />}>
//           <Route index element={<Home />} />
//           <Route path="manage-stadium" element={<ManageStadium />} />
//           <Route path="manage-booking" element={<ManageBooking />} />
//         </Route>

//         {/* Customer routes */}
//         <Route path="/landing" element={<LandingPage />}>
//           <Route index element={<BookingPage />} />
//         </Route>
//       </Routes>
//     </Router>
//   );
// }

// export default App;
