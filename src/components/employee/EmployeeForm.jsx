import { useState } from "react";
import { GENDER_OPTIONS, INITIAL_FORM_DATA, STATES } from "../../data/constants";
import { User} from 'lucide-react';
import validators from "../../utils/validators";
import helpers from "../../utils/helpers";
import Input from "../common/Input/Input";
import ImageUploader from "../common/ImageUploader/ImageUploader";
import Button from "../common/Button/Button";
import Select from "../common/Select/Select";
import dateUtils from "../../utils/dateUtils";

import './EmployeeForm.css';

const EmployeeForm = ({ employee, onSave, onCancel }) => {
  const [formData, setFormData] = useState(employee || INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleImageChange = (imageData, error) => {
    if (error) {
      setErrors(prev => ({ ...prev, profileImage: error }));
    } else {
      setFormData(prev => ({ ...prev, profileImage: imageData }));
      setErrors(prev => ({ ...prev, profileImage: '' }));
    }
  };

  const handleSubmit = () => {
    const newErrors = validators.validateEmployeeForm(formData);
    if (Object.keys(newErrors).length === 0) {
      onSave(formData);
    } else {
      setErrors(newErrors);
    }
  };

  const handleCancelClick = () => {
    if (helpers.hasFormChanges(formData, employee)) {
      if (window.confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
        onCancel();
      }
    } else {
      onCancel();
    }
  };

  return (
    <div className="employee-form-page">
      <div className="employee-form-card">
        {/* Header */}
        <div className="employee-form-header">
          <h2 className="employee-form-title">
            <User size={24} className="employee-form-title-icon" />
            {employee ? 'Edit Employee' : 'Add New Employee'}
          </h2>
          <p className="employee-form-subtitle">
            {employee ? 'Update employee details below' : 'Fill in the employee details below'}
          </p>
        </div>

        {/* Form Grid */}
        <div className="employee-form-grid">
          <Input label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Enter full name" error={errors.fullName} required />
          <Select label="Gender" name="gender" value={formData.gender} onChange={handleChange} options={GENDER_OPTIONS.slice(1)} placeholder="Select Gender" error={errors.gender} required />
          <Input label="Date of Birth" name="dob" type="date" value={formData.dob} onChange={handleChange} maxDate={dateUtils.getTodayString()} error={errors.dob} required />
          <Select label="State" name="state" value={formData.state} onChange={handleChange} options={STATES} placeholder="Select State" error={errors.state} required />
          <div className="employee-form-full-width">
            <ImageUploader value={formData.profileImage} onChange={handleImageChange} error={errors.profileImage} />
          </div>
          <div className="employee-form-full-width">
            <label className="employee-form-checkbox-label">
              <input 
                type="checkbox" 
                name="isActive" 
                checked={formData.isActive} 
                onChange={handleChange} 
                className="employee-form-checkbox" 
              />
              <span className="employee-form-checkbox-text">Active Employee</span>
            </label>
            <p className="employee-form-checkbox-hint">Check this if the employee is currently active</p>
          </div>
        </div>

        {/* Actions */}
        <div className="employee-form-actions">
          <Button variant="outline" onClick={handleCancelClick} className="employee-form-btn">Cancel</Button>
          <Button variant="primary" onClick={handleSubmit} className="employee-form-btn">
            {employee ? 'Update Employee' : 'Save Employee'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeForm;