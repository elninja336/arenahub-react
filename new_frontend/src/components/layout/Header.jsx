// import React from 'react'
// import 
//  {BsFillBellFill, BsFillEnvelopeFill, BsPersonCircle, BsSearch, BsJustify}
//  from 'react-icons/bs'

// function Header({OpenSidebar}) {
//   return (
//     <header className='header'>
//         <div className='menu-icon'>
//             <BsJustify className='icon' onClick={OpenSidebar}/>
//         </div>
//         <div className='header-left'>
//             <BsSearch  className='icon'/>
//         </div>
//         <div className='header-right'>
//             <BsFillBellFill className='icon'/>
//             <BsFillEnvelopeFill className='icon'/>
//             <BsPersonCircle className='icon'/>
//         </div>
//     </header>
//   )
// }

// export default Header


//Claude version
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Bell, 
  Search, 
  Settings, 
  User, 
  LogOut, 
  Moon, 
  Sun, 
  Menu,
  ChevronDown,
  MessageSquare,
  Shield,
  HelpCircle,
  Globe
} from 'lucide-react';
import '../../pages/styles/Header.css';

const Header = ({ onToggleSidebar, isSidebarCollapsed }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const profileRef = useRef(null);
  const notificationsRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Get page title based on current route
  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/admin') return 'Dashboard';
    if (path === '/admin/users') return 'User Management';
    if (path === '/admin/reports') return 'Reports & Analytics';
    if (path === '/admin/settings') return 'Settings';
    return 'Admin Panel';
  };

  const handleLogout = () => {
    navigate('/login');
    setIsProfileOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      // Implement search functionality here
    }
  };

  const notifications = [
    { id: 1, type: 'info', message: 'New user registration', time: '2 min ago', unread: true },
    { id: 2, type: 'success', message: 'System backup completed', time: '1 hour ago', unread: true },
    { id: 3, type: 'warning', message: 'Server maintenance scheduled', time: '3 hours ago', unread: false },
    { id: 4, type: 'error', message: 'Failed login attempt detected', time: '5 hours ago', unread: true },
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="admin-header">
      <div className="header-container">
        {/* Left Section */}
        <div className="header-left">
          <button 
            className="sidebar-toggle-btn"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
          >
            <Menu size={20} />
          </button>
          
          <div className="page-info">
            <h1 className="page-title">{getPageTitle()}</h1>
            <div className="breadcrumb">
              <span className="breadcrumb-item">Admin</span>
              <span className="breadcrumb-separator">›</span>
              <span className="breadcrumb-item current">{getPageTitle()}</span>
            </div>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="header-center">
          <form className="search-form" onSubmit={handleSearch}>
            <div className="search-container">
              <Search className="search-icon" size={18} />
              <input
                type="text"
                placeholder="Search users, reports, settings..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {/* ⌘K */}
              <kbd className="search-shortcut">Ctrl + K</kbd>
            </div>
          </form>
        </div>

        {/* Right Section */}
        <div className="header-right">
          {/* Dark Mode Toggle */}
          <button 
            className="icon-btn theme-toggle"
            onClick={() => setIsDarkMode(!isDarkMode)}
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Language Selector */}
          <button className="icon-btn" aria-label="Change language">
            <Globe size={18} />
          </button>

          {/* Notifications */}
          <div className="dropdown" ref={notificationsRef}>
            <button 
              className="icon-btn notifications-btn"
              onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
              aria-label="Notifications"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="notification-badge">{unreadCount}</span>
              )}
            </button>

            {isNotificationsOpen && (
              <div className="dropdown-menu notifications-menu">
                <div className="dropdown-header">
                  <h3>Notifications</h3>
                  <span className="notification-count">{unreadCount} new</span>
                </div>
                <div className="notifications-list">
                  {notifications.map(notification => (
                    <div 
                      key={notification.id} 
                      className={`notification-item ${notification.unread ? 'unread' : ''}`}
                    >
                      <div className={`notification-indicator ${notification.type}`}></div>
                      <div className="notification-content">
                        <p className="notification-message">{notification.message}</p>
                        <span className="notification-time">{notification.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="dropdown-footer">
                  <button className="view-all-btn">View all notifications</button>
                </div>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="dropdown" ref={profileRef}>
            <button 
              className="profile-btn"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              aria-label="Profile menu"
            >
              <div className="profile-avatar">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face&auto=format" 
                  alt="Profile" 
                  className="avatar-image"
                />
                <div className="online-indicator"></div>
              </div>
              <div className="profile-info">
                <span className="profile-name">Abdillah</span>
                <span className="profile-role">Super Admin</span>
              </div>
              <ChevronDown className="profile-arrow" size={16} />
            </button>

            {isProfileOpen && (
              <div className="dropdown-menu profile-menu">
                <div className="profile-header">
                  <div className="profile-avatar large">
                    <img 
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face&auto=format" 
                      alt="Profile" 
                      className="avatar-image"
                    />
                  </div>
                  <div className="profile-details">
                    <h4>Abdillah</h4>
                    <p>abdillah@arenahub.com</p>
                    <span className="profile-badge">Super Admin</span>
                  </div>
                </div>
                
                <div className="menu-divider"></div>
                
                <div className="menu-items">
                  <button className="menu-item">
                    <User size={16} />
                    <span>My Profile</span>
                  </button>
                  <button className="menu-item">
                    <Settings size={16} />
                    <span>Account Settings</span>
                  </button>
                  <button className="menu-item">
                    <Shield size={16} />
                    <span>Security</span>
                  </button>
                  <button className="menu-item">
                    <MessageSquare size={16} />
                    <span>Messages</span>
                    <span className="menu-badge">3</span>
                  </button>
                  <button className="menu-item">
                    <HelpCircle size={16} />
                    <span>Help & Support</span>
                  </button>
                </div>
                
                <div className="menu-divider"></div>
                
                <button className="menu-item logout" onClick={handleLogout}>
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
