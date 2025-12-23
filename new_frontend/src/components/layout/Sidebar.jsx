//Claide version 2
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, 
  Users, 
  Settings, 
  BarChart3, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  FileText,
  Shield,
  Bell,
  MessageSquare,
  Calendar,
  Folder,
  HelpCircle,
  Zap,
  TrendingUp,
  Database,
  Mail,
  Image,
  Globe
} from 'lucide-react';
import '../../pages/styles/Sidebar.css';

const Sidebar = ({ isCollapsed, onToggleCollapse }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [hoveredItem, setHoveredItem] = useState(null);

  const mainMenuItems = [
    { 
      path: '/admin', 
      icon: Home, 
      label: 'Dashboard',
      badge: null,
      description: 'Overview & Analytics'
    },
    { 
      path: '/admin/manage-booking', 
      icon: Calendar, 
      label: 'Manage Bookings',
      badge: null,
      description: 'Events & scheduling'
    },
    { 
      path: '/admin/manage-stadium', 
      icon: TrendingUp, 
      label: 'Manage Stadiums',
      badge: null,
      description: 'Events & scheduling'
    },
    // { 
    //   path: '/admin/users', 
    //   icon: Users, 
    //   label: 'User Management',
    //   badge: '24',
    //   description: 'Manage user accounts',
    //   submenu: [
    //     { path: '/admin/users/list', label: 'All Users' },
    //     { path: '/admin/users/roles', label: 'User Roles' },
    //     { path: '/admin/users/permissions', label: 'Permissions' }
    //   ]
    // },
    // { 
    //   path: '/admin/reports', 
    //   icon: BarChart3, 
    //   label: 'Reports',
    //   badge: null,
    //   description: 'Analytics & Insights',
    //   submenu: [
    //     { path: '/admin/reports/analytics', label: 'Analytics' },
    //     { path: '/admin/reports/sales', label: 'Sales Reports' },
    //     { path: '/admin/reports/traffic', label: 'Traffic Stats' }
    //   ]
    // },
    
    // { 
    //   path: '/admin/content', 
    //   icon: FileText, 
    //   label: 'Content',
    //   badge: null,
    //   description: 'Manage content',
    //   submenu: [
    //     { path: '/admin/content/posts', label: 'Posts' },
    //     { path: '/admin/content/pages', label: 'Pages' },
    //     { path: '/admin/content/media', label: 'Media Library' }
    //   ]
    // },
    // { 
    //   path: '/admin/messages', 
    //   icon: MessageSquare, 
    //   label: 'Messages',
    //   badge: '7',
    //   description: 'User communications'
    // },
    { 
      path: '/admin/calendar', 
      icon: Calendar, 
      label: 'Calendar',
      badge: null,
      description: 'Events & scheduling'
    }
    
  ];

  const toolsMenuItems = [
    { 
      path: '/admin/files', 
      icon: Folder, 
      label: 'File Manager',
      description: 'Organize files'
    },
    { 
      path: '/admin/database', 
      icon: Database, 
      label: 'Data',
      description: 'Data management'
    },
    { 
      path: '/admin/email', 
      icon: Mail, 
      label: 'Email Center',
      badge: '3',
      description: 'Email campaigns'
    },
    { 
      path: '/admin/media', 
      icon: Image, 
      label: 'Media Library',
      description: 'Images & videos'
    }
  ];

  const systemMenuItems = [
    { 
      path: '/admin/settings', 
      icon: Settings, 
      label: 'Settings',
      description: 'System configuration'
    },
    { 
      path: '/admin/security', 
      icon: Shield, 
      label: 'Security',
      description: 'Security settings'
    },
    { 
      path: '/admin/notifications', 
      icon: Bell, 
      label: 'Notifications',
      description: 'Manage alerts'
    },
    { 
      path: '/admin/help', 
      icon: HelpCircle, 
      label: 'Help & Support',
      description: 'Get assistance'
    }
  ];

  const handleNavigation = (path, hasSubmenu = false) => {
    if (hasSubmenu) {
      setActiveSubmenu(activeSubmenu === path ? null : path);
    } else {
      navigate(path);
      setActiveSubmenu(null);
    }
  };

  const handleLogout = () => {
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const isParentActive = (item) => {
    if (item.submenu) {
      return item.submenu.some(subItem => location.pathname === subItem.path) || location.pathname === item.path;
    }
    return location.pathname === item.path;
  };

  // Auto-expand parent menu if child is active
  useEffect(() => {
    mainMenuItems.forEach(item => {
      if (item.submenu && item.submenu.some(subItem => location.pathname === subItem.path)) {
        setActiveSubmenu(item.path);
      }
    });
  }, [location.pathname]);

  const MenuSection = ({ title, items, showTitle = true }) => (
    <div className="menu-section">
      {showTitle && !isCollapsed && (
        <div className="menu-section-title">
          <span>{title}</span>
        </div>
      )}
      <ul className="menu-list">
        {items.map((item) => {
          const Icon = item.icon;
          const hasSubmenu = item.submenu && item.submenu.length > 0;
          const isItemActive = isParentActive(item);
          const isSubmenuOpen = activeSubmenu === item.path;
          
          return (
            <li key={item.path} className="menu-item-container">
              <button
                onClick={() => handleNavigation(item.path, hasSubmenu)}
                onMouseEnter={() => setHoveredItem(item.path)}
                onMouseLeave={() => setHoveredItem(null)}
                className={`menu-item ${isItemActive ? 'active' : ''} ${isCollapsed ? 'collapsed' : ''}`}
                title={isCollapsed ? item.label : ''}
              >
                <div className="menu-item-icon">
                  <Icon size={18} />
                  {item.badge && (
                    <span className="menu-badge">{item.badge}</span>
                  )}
                </div>
                
                {!isCollapsed && (
                  <>
                    <div className="menu-item-content">
                      <span className="menu-item-label">{item.label}</span>
                      {item.description && (
                        <span className="menu-item-description">{item.description}</span>
                      )}
                    </div>
                    
                    {hasSubmenu && (
                      <div className={`menu-arrow ${isSubmenuOpen ? 'open' : ''}`}>
                        <ChevronRight size={14} />
                      </div>
                    )}
                  </>
                )}

                <div className="menu-item-indicator"></div>
              </button>

              {/* Submenu */}
              {hasSubmenu && !isCollapsed && (
                <div className={`submenu ${isSubmenuOpen ? 'open' : ''}`}>
                  <ul className="submenu-list">
                    {item.submenu.map((subItem) => (
                      <li key={subItem.path}>
                        <button
                          onClick={() => navigate(subItem.path)}
                          className={`submenu-item ${location.pathname === subItem.path ? 'active' : ''}`}
                        >
                          <div className="submenu-dot"></div>
                          <span>{subItem.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Collapsed tooltip */}
              {isCollapsed && hoveredItem === item.path && (
                <div className="tooltip">
                  <div className="tooltip-content">
                    <span className="tooltip-title">{item.label}</span>
                    {item.description && (
                      <span className="tooltip-description">{item.description}</span>
                    )}
                    {item.badge && (
                      <span className="tooltip-badge">{item.badge} new</span>
                    )}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <aside className={`admin-sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      {/* Sidebar Header */}
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo">
            <div className="logo-icon">
              {/* <Zap size={24} /> */}
            </div>
            {!isCollapsed && (
              <div className="logo-text">
                <span className="logo-title">ArenaHub</span>
                <span className="logo-subtitle">Dashboard</span>
              </div>
            )}
          </div>
        </div>
        
        <button 
          className="collapse-toggle"
          onClick={onToggleCollapse}
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>

      {/* Sidebar Content */}
      <div className="sidebar-content">
        <nav className="sidebar-nav">
          {/* Main Menu */}
          <MenuSection title="MAIN MENU" items={mainMenuItems} />
          
          {/* Tools Menu */}
          <MenuSection title="TOOLS" items={toolsMenuItems} />
          
          {/* System Menu */}
          <MenuSection title="SYSTEM" items={systemMenuItems} />
        </nav>

        {/* Quick Stats
        {!isCollapsed && (
          <div className="quick-stats">
            <div className="stats-header">
              <TrendingUp size={16} />
              <span>Quick Stats</span>
            </div>
            <div className="stats-grid">
              <div className="stat-item">
                <span className="stat-value">1,234</span>
                <span className="stat-label">Users</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">89</span>
                <span className="stat-label">Reports</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">56</span>
                <span className="stat-label">Tasks</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">99.9%</span>
                <span className="stat-label">Uptime</span>
              </div>
            </div>
          </div>
        )} */}
      </div>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        {!isCollapsed && (
          <div className="user-profile">
            <div className="user-avatar">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face&auto=format" 
                alt="User" 
              />
              <div className="status-indicator online"></div>
            </div>
            <div className="user-info">
              <span className="user-name"> Abdillah</span>
              <span className="user-role">Super Admin</span>
            </div>
          </div>
        )}
        
        <div className="footer-actions">
          <button 
            className={`action-btn ${isCollapsed ? 'collapsed' : ''}`}
            onClick={handleLogout}
            title="Logout"
          >
            <LogOut size={18} />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>

      {/* Resize Handle */}
      <div className="sidebar-resize-handle"></div>
    </aside>
  );
};

export default Sidebar;
