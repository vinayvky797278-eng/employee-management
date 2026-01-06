const dateUtils = {
  formatDate: (dateString, options = { year: 'numeric', month: 'short', day: 'numeric' }) => {
    return new Date(dateString).toLocaleDateString('en-US', options);
  },

  getTodayString: () => new Date().toISOString().split('T')[0]
};

export default dateUtils;