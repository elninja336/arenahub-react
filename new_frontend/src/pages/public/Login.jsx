import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, ArrowLeft, Mail, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';
import axiosInstance from "../../axiosInstance";
import '../../pages/styles/Login.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    usernameOrEmail: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear error when user starts typing
    if (error) {
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.usernameOrEmail || !formData.password) {
      setError('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await axiosInstance.post('/users/login', {
        usernameOrEmail: formData.usernameOrEmail,
        password: formData.password
      });

      // Axios automatically handles JSON parsing and throws for non-2xx status codes
      const userData = response.data;
      console.log('Login successful:', userData);
      
      // Store user data in localStorage (you might want to use a more secure method)
      localStorage.setItem('userData', JSON.stringify(userData));
      localStorage.setItem('isLoggedIn', 'true');
      
      setSuccess(true);
      
      // Navigate to admin after a brief success animation
      setTimeout(() => {
        navigate('/admin');
      }, 1000);
      
    } catch (err) {
      console.error('Login error:', err);
      
      if (err.response) {
        // Server responded with error status
        const errorMessage = err.response.data || 'Login failed';
        setError(errorMessage);
      } else if (err.request) {
        // Network error
        setError('Network error. Please check your connection and try again.');
      } else {
        // Other error
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const getErrorMessage = (errorText) => {
    if (errorText.includes('Invalid password')) {
      return 'Incorrect password. Please try again.';
    } else if (errorText.includes('User not found')) {
      return 'No account found with this email/username.';
    } else if (errorText.includes('Network error')) {
      return 'Connection failed. Please check your internet and try again.';
    }
    return errorText || 'Something went wrong. Please try again.';
  };

  return (
    <div className="login-container">
      {/* Animated background elements */}
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>

      {/* Back button */}
      <button 
        onClick={() => navigate('/')}
        className="back-button"
        disabled={isLoading}
      >
        <ArrowLeft size={20} />
        <span>Back to Home</span>
      </button>

      {/* Main login card */}
      <div className={`login-card ${success ? 'success' : ''}`}>
        {/* Header section */}
        <div className="login-header">
          <div className="avatar-container">
            <div className={`avatar-circle ${success ? 'success-pulse' : ''}`}>
              {success ? <CheckCircle size={32} /> : <User size={32} />}
            </div>
            <div className="avatar-glow"></div>
          </div>
          <h1 className="login-title">
            {success ? 'Login Successful!' : 'Welcome Back'}
          </h1>
          <p className="login-subtitle">
            {success 
              ? 'Redirecting to your dashboard...' 
              : 'Sign in to access your dashboard'
            }
          </p>
        </div>

        {/* Error message */}
        {error && (
          <div className="error-message">
            <AlertCircle size={20} />
            <span>{getErrorMessage(error)}</span>
          </div>
        )}

        {/* Success message */}
        {success && (
          <div className="success-message">
            <CheckCircle size={20} />
            <span>Welcome back! Taking you to your dashboard...</span>
          </div>
        )}

        {/* Form section */}
        <form onSubmit={handleSubmit} className="login-form">
          {/* Email/Username field */}
          <div className="input-group">
            <label htmlFor="usernameOrEmail" className="input-label">
              Email or Username
            </label>
            <div className="input-container">
              <Mail size={20} className="input-icon" />
              <input
                id="usernameOrEmail"
                type="text"
                name="usernameOrEmail"
                value={formData.usernameOrEmail}
                onChange={handleInputChange}
                placeholder="Enter your email or username"
                className={`form-input ${error && error.includes('User not found') ? 'error' : ''}`}
                required
                disabled={isLoading || success}
              />
            </div>
          </div>

          {/* Password field */}
          <div className="input-group">
            <label htmlFor="password" className="input-label">Password</label>
            <div className="input-container">
              <Lock size={20} className="input-icon" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                className={`form-input ${error && error.includes('Invalid password') ? 'error' : ''}`}
                required
                disabled={isLoading || success}
              />
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="password-toggle"
                disabled={isLoading || success}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          {/* Forgot password link */}
          <div className="forgot-password">
            <button 
              type="button" 
              className="forgot-link"
              disabled={isLoading || success}
            >
              Forgot your password?
            </button>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className={`submit-button ${isLoading ? 'loading' : ''} ${success ? 'success' : ''}`}
            disabled={isLoading || success}
          >
            {success ? (
              <>
                <CheckCircle size={20} />
                Login Successful
              </>
            ) : isLoading ? (
              <>
                <div className="spinner"></div>
                Signing in...
              </>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        {/* Demo credentials */}
        <div className="demo-notice">
          <p>
            <span className="demo-badge">Demo Credentials</span>
            Email: test@example.com | Password: test@123
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;