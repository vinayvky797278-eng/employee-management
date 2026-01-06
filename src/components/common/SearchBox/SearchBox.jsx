import React from 'react';
import { Search } from 'lucide-react';
import './SearchBox.css';

const SearchBox = ({ value, onChange, placeholder = 'Search...' }) => {
  return (
    <div className="search-box">
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="search-box__input"
      />
      <Search size={18} className="search-box__icon" />
    </div>
  );
};

export default SearchBox;