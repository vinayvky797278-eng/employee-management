import React from 'react';
import { Upload } from 'lucide-react';
import validators from '../../../utils/validators';
import './ImageUploader.css';

const ImageUploader = ({ value, onChange, error }) => {
  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validationError = validators.validateImage(file);
      if (validationError) {
        onChange(null, validationError);
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => onChange(reader.result, '');
      reader.readAsDataURL(file);
    }
  };

  const dropzoneClass = `image-uploader__dropzone ${error ? 'image-uploader__dropzone--error' : ''}`;

  return (
    <div className="image-uploader">
      <label className="image-uploader__label">
        Profile Image <span className="image-uploader__required">*</span>
      </label>
      
      <div className={dropzoneClass}>
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleChange} 
          className="image-uploader__input" 
          id="profileImage" 
        />
        <label htmlFor="profileImage" className="image-uploader__trigger">
          {value ? (
            <div className="image-uploader__preview">
              <img 
                src={value} 
                alt="Preview" 
                className="image-uploader__preview-image" 
              />
              <p className="image-uploader__change-text">Click to change image</p>
            </div>
          ) : (
            <div className="image-uploader__placeholder">
              <Upload size={40} className="image-uploader__placeholder-icon" />
              <p className="image-uploader__placeholder-text">Click to upload profile image</p>
              <p className="image-uploader__placeholder-hint">PNG, JPG up to 2MB</p>
            </div>
          )}
        </label>
      </div>
      
      {error && <span className="image-uploader__error">{error}</span>}
    </div>
  );
};
export default ImageUploader;