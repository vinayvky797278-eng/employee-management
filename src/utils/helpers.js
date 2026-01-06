const helpers = {
  generateId: () => Date.now(),

  filterEmployees: (employees, { searchTerm, genderFilter, statusFilter }) => {
    return employees.filter(emp => {
      const matchesSearch = emp.fullName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGender = !genderFilter || emp.gender === genderFilter;
      const matchesStatus = statusFilter === '' ||
        (statusFilter === 'active' && emp.isActive) ||
        (statusFilter === 'inactive' && !emp.isActive);
      return matchesSearch && matchesGender && matchesStatus;
    });
  },

  calculateStats: (employees) => ({
    total: employees.length,
    active: employees.filter(emp => emp.isActive).length,
    inactive: employees.filter(emp => !emp.isActive).length
  }),

  hasFormChanges: (formData, originalData) => {
    if (!originalData) {
      return !!(formData.fullName || formData.gender || formData.dob || formData.state || formData.profileImage);
    }
    return Object.keys(formData).some(key => formData[key] !== originalData[key]);
  }
};
export default helpers;