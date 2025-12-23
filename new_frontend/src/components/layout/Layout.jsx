// import React from 'react';
// import { useLocation } from 'react-router-dom';
// import Header from './Header';
// import Sidebar from './Sidebar';

// const Layout = ({ children }) => {
//   const location = useLocation();
  
//   // Define which routes should have the admin layout
//   const isAdminRoute = location.pathname.startsWith('/admin');
  
//   if (isAdminRoute) {
//     // Admin layout with header and sidebar
//     return (
//       <div className="flex h-screen bg-gray-100">
//         <Header />
//         <div className="flex-1 flex flex-col overflow-hidden">
//           <Sidebar />
//           <main className="flex-1 overflow-y-auto">
//             {children}
//           </main>
//         </div>
//       </div>
//     );
//   }
  
//   // Non-admin layout (no header/sidebar)
//   return (
//     <div className="min-h-screen">
//       {children}
//     </div>
//   );
// };

// export default Layout;

//Clauude 
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import '../../pages/styles/Layout.css';

const Layout = ({ children }) => {
  const location = useLocation();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Define which routes should have the admin layout
  const isAdminRoute = location.pathname.startsWith('/admin');
  
  // Handle sidebar toggle
  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  // Handle mobile menu toggle
  const handleToggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (isAdminRoute) {
    // Admin layout with header and sidebar
    return (
      <div className="admin-layout">
        <Sidebar 
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={handleToggleSidebar}
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
        />
        
        <div className={`main-wrapper ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
          <Header 
            onToggleSidebar={handleToggleSidebar}
            onToggleMobileMenu={handleToggleMobileMenu}
            isSidebarCollapsed={isSidebarCollapsed}
          />
          
          <main className="main-content">
            <div className="content-container">
              {children}
            </div>
          </main>
        </div>

        {/* Mobile overlay */}
        {isMobileMenuOpen && (
          <div 
            className="mobile-overlay"
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}
      </div>
    );
  }
  
  // Non-admin layout (no header/sidebar)
  return (
    <div className="public-layout">
      {children}
    </div>
  );
};

export default Layout;