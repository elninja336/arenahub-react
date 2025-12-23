// ===========================================
// FILE: src/pages/admin/Dashboard.js
// ===========================================
import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown,
  Users, 
  DollarSign, 
  ShoppingCart,
  Eye,
  Calendar,
  Clock,
  Award,
  Target,
  Activity,
  BarChart3,
  PieChart,
  Globe,
  Smartphone,
  Monitor,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Bell,
  MessageSquare,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Filter,
  Download,
  RefreshCw
} from 'lucide-react';
import '../../pages/styles/Dashboard.css';

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock data - replace with real API calls
  const statsData = [
    {
      title: 'Total Revenue',
      value: '245,000 Tsh',
      change: '+20.1%',
      trend: 'up',
      icon: DollarSign,
      color: 'green',
      description: 'From last month'
    },
    {
      title: 'Active Matches',
      value: '20',
      change: '+15.3%',
      trend: 'up',
      icon: Users,
      color: 'blue',
      description: 'Currently online'
    },
    {
      title: 'Bookings',
      value: '28',
      change: '+19%',
      trend: 'up',
      icon: ShoppingCart,
      color: 'purple',
      description: 'This month'
    },
    {
      title: 'Page Views',
      value: '573,624',
      change: '-2.4%',
      trend: 'down',
      icon: Eye,
      color: 'orange',
      description: 'Last 30 days'
    }
  ];

  const chartData = {
    revenue: [
      { month: 'Jan', value: 4000 },
      { month: 'Feb', value: 3000 },
      { month: 'Mar', value: 5000 },
      { month: 'Apr', value: 4500 },
      { month: 'May', value: 6000 },
      { month: 'Jun', value: 5500 }
    ],
    users: [
      { day: 'Mon', users: 1200 },
      { day: 'Tue', users: 1900 },
      { day: 'Wed', users: 3000 },
      { day: 'Thu', users: 2500 },
      { day: 'Fri', users: 3200 },
      { day: 'Sat', users: 2100 },
      { day: 'Sun', users: 1800 }
    ]
  };

  const recentActivity = [
    {
      id: 1,
      type: 'user',
      message: 'New user registered',
      user: 'John Smith',
      time: '2 min ago',
      status: 'success'
    },
    {
      id: 2,
      type: 'order',
      message: 'Order completed',
      user: 'Sarah Johnson',
      time: '5 min ago',
      status: 'success'
    },
    {
      id: 3,
      type: 'warning',
      message: 'Server load high',
      user: 'System',
      time: '10 min ago',
      status: 'warning'
    },
    {
      id: 4,
      type: 'error',
      message: 'Payment failed',
      user: 'Mike Wilson',
      time: '15 min ago',
      status: 'error'
    },
    {
      id: 5,
      type: 'info',
      message: 'Database backup completed',
      user: 'System',
      time: '1 hour ago',
      status: 'info'
    }
  ];

  const topPages = [
    { page: '/dashboard', views: 15420, change: '+12%' },
    { page: '/products', views: 9830, change: '+8%' },
    { page: '/users', views: 7240, change: '-3%' },
    { page: '/settings', views: 5120, change: '+15%' },
    { page: '/reports', views: 3890, change: '+7%' }
  ];

  const deviceStats = [
    { device: 'Desktop', percentage: 45, color: '#667eea' },
    { device: 'Mobile', percentage: 35, color: '#764ba2' },
    { device: 'Tablet', percentage: 20, color: '#f093fb' }
  ];

  const handleRefresh = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLastUpdated(new Date());
    setIsLoading(false);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return <CheckCircle size={16} className="text-green-500" />;
      case 'warning': return <AlertTriangle size={16} className="text-yellow-500" />;
      case 'error': return <XCircle size={16} className="text-red-500" />;
      default: return <Bell size={16} className="text-blue-500" />;
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  return (
    <div className="dashboard">
      {/* Dashboard Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <div className="header-info">
            <h1 className="dashboard-title">Dashboard Overview</h1>
            <p className="dashboard-subtitle">
              Welcome back! Here's what's happening with your Stadiums today.
            </p>
            <div className="last-updated">
              <Clock size={14} />
              <span>Last updated: {formatTime(lastUpdated)}</span>
            </div>
          </div>
          <div className="header-actions">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="time-range-select"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 3 months</option>
              <option value="1y">Last year</option>
            </select>
            <button className="action-btn secondary">
              <Filter size={16} />
              Filter
            </button>
            <button className="action-btn secondary">
              <Download size={16} />
              Export
            </button>
            <button 
              className={`action-btn primary ${isLoading ? 'loading' : ''}`}
              onClick={handleRefresh}
              disabled={isLoading}
            >
              <RefreshCw size={16} className={isLoading ? 'spin' : ''} />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          const isPositive = stat.trend === 'up';
          
          return (
            <div key={index} className={`stat-card ${stat.color}`}>
              <div className="stat-card-header">
                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={20} />
                </div>
                <button className="stat-menu-btn">
                  <MoreHorizontal size={16} />
                </button>
              </div>
              
              <div className="stat-content">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-title">{stat.title}</div>
                <div className={`stat-change ${isPositive ? 'positive' : 'negative'}`}>
                  {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                  <span>{stat.change}</span>
                  <span className="stat-description">{stat.description}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-grid">
        {/* Revenue Chart */}
        <div className="dashboard-card chart-card">
          <div className="card-header">
            <div className="card-title-section">
              <h3 className="card-title">Revenue Trends</h3>
              <p className="card-subtitle">Monthly revenue overview</p>
            </div>
            <div className="card-actions">
              <button className="card-action-btn">
                <BarChart3 size={16} />
              </button>
              <button className="card-action-btn">
                <MoreHorizontal size={16} />
              </button>
            </div>
          </div>
          <div className="chart-container">
            <div className="chart-placeholder">
              <BarChart3 size={48} className="chart-icon" />
              <p className="chart-text">Revenue Chart</p>
              <div className="chart-bars">
                {chartData.revenue.map((item, index) => (
                  <div key={index} className="chart-bar">
                    <div 
                      className="chart-bar-fill"
                      style={{ height: `${(item.value / 6000) * 100}%` }}
                    ></div>
                    <span className="chart-bar-label">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* User Activity */}
        <div className="dashboard-card">
          <div className="card-header">
            <div className="card-title-section">
              <h3 className="card-title">User Activity</h3>
              <p className="card-subtitle">Weekly active users</p>
            </div>
          </div>
          <div className="activity-chart">
            {chartData.users.map((item, index) => (
              <div key={index} className="activity-day">
                <div className="activity-bar">
                  <div 
                    className="activity-fill"
                    style={{ height: `${(item.users / 3200) * 100}%` }}
                  ></div>
                </div>
                <span className="activity-label">{item.day}</span>
                <span className="activity-value">{item.users.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-card activity-card">
          <div className="card-header">
            <div className="card-title-section">
              <h3 className="card-title">Recent Activity</h3>
              <p className="card-subtitle">Latest system events</p>
            </div>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="activity-list">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">
                  {getStatusIcon(activity.status)}
                </div>
                <div className="activity-content">
                  <div className="activity-message">{activity.message}</div>
                  <div className="activity-meta">
                    <span className="activity-user">{activity.user}</span>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Pages */}
        <div className="dashboard-card">
          <div className="card-header">
            <div className="card-title-section">
              <h3 className="card-title">Top Pages</h3>
              <p className="card-subtitle">Most visited pages</p>
            </div>
          </div>
          <div className="pages-list">
            {topPages.map((page, index) => (
              <div key={index} className="page-item">
                <div className="page-info">
                  <span className="page-url">{page.page}</span>
                  <span className="page-views">{page.views.toLocaleString()} views</span>
                </div>
                <div className={`page-change ${page.change.startsWith('+') ? 'positive' : 'negative'}`}>
                  {page.change.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {page.change}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Device Statistics */}
        <div className="dashboard-card device-card">
          <div className="card-header">
            <div className="card-title-section">
              <h3 className="card-title">Device Usage</h3>
              <p className="card-subtitle">User device breakdown</p>
            </div>
          </div>
          <div className="device-stats">
            <div className="device-chart">
              <PieChart size={120} className="pie-icon" />
            </div>
            <div className="device-legend">
              {deviceStats.map((device, index) => (
                <div key={index} className="device-item">
                  <div className="device-indicator">
                    <div 
                      className="device-color"
                      style={{ backgroundColor: device.color }}
                    ></div>
                    <span className="device-name">{device.device}</span>
                  </div>
                  <span className="device-percentage">{device.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-card actions-card">
          <div className="card-header">
            <div className="card-title-section">
              <h3 className="card-title">Quick Actions</h3>
              <p className="card-subtitle">Common tasks</p>
            </div>
          </div>
          <div className="quick-actions">
            <button className="quick-action-btn primary">
              <Users size={18} />
              <span>Add User</span>
            </button>
            <button className="quick-action-btn secondary">
              <MessageSquare size={18} />
              <span>Send Message</span>
            </button>
            <button className="quick-action-btn secondary">
              <BarChart3 size={18} />
              <span>Generate Report</span>
            </button>
            <button className="quick-action-btn secondary">
              <Calendar size={18} />
              <span>Schedule Event</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

