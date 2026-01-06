const validators = {
  validateFullName: (name) => {
    if (!name?.trim()) return 'Full name is required';
    if (name.trim().length < 2) return 'Full name must be at least 2 characters';
    return '';
  },

  validateRequired: (value, fieldName) => {
    if (!value) return `${fieldName} is required`;
    return '';
  },

  validateDob: (dob) => {
    if (!dob) return 'Date of birth is required';
    const selectedDate = new Date(dob);
    const today = new Date();
    const age = today.getFullYear() - selectedDate.getFullYear();
    if (age < 18) return 'Employee must be at least 18 years old';
    if (selectedDate > today) return 'Date of birth cannot be in the future';
    return '';
  },

  validateImage: (file) => {
    if (!file?.type?.startsWith('image/')) return 'Please select a valid image file';
    if (file.size > 2 * 1024 * 1024) return 'Image size should be less than 2MB';
    return '';
  },

  validateEmployeeForm: (formData) => {
    const errors = {};
    const nameError = validators.validateFullName(formData.fullName);
    if (nameError) errors.fullName = nameError;
    const genderError = validators.validateRequired(formData.gender, 'Gender');
    if (genderError) errors.gender = genderError;
    const dobError = validators.validateDob(formData.dob);
    if (dobError) errors.dob = dobError;
    const stateError = validators.validateRequired(formData.state, 'State');
    if (stateError) errors.state = stateError;
    const imageError = validators.validateRequired(formData.profileImage, 'Profile image');
    if (imageError) errors.profileImage = imageError;
    return errors;
  }
};
export default validators;