import React from 'react';
import './Toggle.css';

const Toggle = ({ isActive, onToggle, disabled = false }) => {
  const toggleClass = `toggle ${isActive ? 'toggle--active' : ''} ${disabled ? 'toggle--disabled' : ''}`.trim();

  const handleClick = () => {
    if (!disabled) {
      onToggle();
    }
  };

  return (
    <div className={toggleClass} onClick={handleClick}>
      <div className="toggle__circle" />
    </div>
  );
};

export default Toggle;
