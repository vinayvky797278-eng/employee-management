import React, { useState } from 'react';
import { User } from 'lucide-react';

import './LoginPage.css';
import Input from '../common/Input/Input';
import Button from '../common/Button/Button';
import { VALID_CREDENTIALS } from '../../data/mockData';

const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (authError) {
      setAuthError('');
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (formData.username.trim().length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    return newErrors;
  };

  const handleSubmit = async () => {
    const validationErrors = validate();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setAuthError('');

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Check credentials
    if (
      formData.username === VALID_CREDENTIALS.username &&
      formData.password === VALID_CREDENTIALS.password
    ) {
      onLogin();
    } else {
      setAuthError('Invalid username or password');
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      handleSubmit();
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-icon-wrapper">
          <div className="login-icon-circle">
            <User size={40} className="login-icon" />
          </div>
        </div>

        <div className="login-header">
          <h1 className="login-title">Welcome Back</h1>
          <p className="login-subtitle">Sign in to access the Employee Dashboard</p>
        </div>

        {/* Auth Error Message */}
        {authError && (
          <div className="login-error-banner">
            {authError}
          </div>
        )}

        <div className="login-form-group">
          <Input 
            label="Username" 
            name="username" 
            value={formData.username} 
            onChange={handleChange} 
            placeholder="Enter your username"
            error={errors.username}
            required
          />
        </div>

        <div className="login-form-group">
          <Input 
            label="Password" 
            name="password" 
            type="password" 
            value={formData.password} 
            onChange={handleChange} 
            placeholder="Enter your password"
            error={errors.password}
            onKeyPress={handleKeyPress}
            required
          />
        </div>

        <Button 
          variant="primary" 
          onClick={handleSubmit} 
          className="login-submit-btn"
          disabled={isLoading}
        >
          {isLoading ? 'Signing In...' : 'Sign In'}
        </Button>

        <div className="login-credentials-hint">
          <p className="login-hint-title">Demo Credentials:</p>
          <p className="login-hint-text">Username: <strong>admin</strong></p>
          <p className="login-hint-text">Password: <strong>admin123</strong></p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;