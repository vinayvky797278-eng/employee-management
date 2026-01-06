import React from 'react';
import './Select.css';

const Select = ({ 
  label, 
  name, 
  value, 
  onChange, 
  options, 
  error, 
  required, 
  placeholder,
  disabled = false,
  className = '' 
}) => {
  const selectClass = `select-field ${error ? 'select-field--error' : ''} ${className}`.trim();

  return (
    <div className="select-wrapper">
      {label && (
        <label className="select-label" htmlFor={name}>
          {label} {required && <span className="select-required">*</span>}
        </label>
      )}
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={selectClass}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option 
            key={typeof opt === 'string' ? opt : opt.value} 
            value={typeof opt === 'string' ? opt : opt.value}
          >
            {typeof opt === 'string' ? opt : opt.label}
          </option>
        ))}
      </select>
      {error && <span className="select-error">{error}</span>}
    </div>
  );
};

export default Select;
