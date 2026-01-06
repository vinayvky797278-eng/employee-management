import React from 'react';
import './Button.css';

const Button = ({ 
  children, 
  variant = 'primary', 
  icon: Icon, 
  onClick, 
  style, 
  className = '',
  type = 'button',
  disabled = false 
}) => {
  const classNames = `btn btn-${variant} ${className}`.trim();

  return (
    <button 
      type={type}
      onClick={onClick} 
      className={classNames}
      style={style}
      disabled={disabled}
    >
      {Icon && <Icon size={variant === 'icon' ? 16 : 18} />}
      {children}
    </button>
  );
};

export default Button;