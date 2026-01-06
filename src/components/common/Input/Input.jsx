import React from 'react';
import './Input.css';

const Input = ({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  placeholder, 
  error, 
  required, 
  maxDate,
  disabled = false,
  className = '' 
}) => {
  const inputClass = `input-field ${error ? 'input-field--error' : ''} ${className}`.trim();

  return (
    <div className="input-wrapper">
      {label && (
        <label className="input-label" htmlFor={name}>
          {label} {required && <span className="input-required">*</span>}
        </label>
      )}
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        max={maxDate}
        disabled={disabled}
        className={inputClass}
      />
      {error && <span className="input-error">{error}</span>}
    </div>
  );
};

export default Input;