import { useState } from "react";
import Dashboard from "./components/dashboard/Dashboard";
import useEmployees from "./hooks/useEmployees";
import EmployeeForm from "./components/employee/EmployeeForm";
import LoginPage from "./components/auth/LoginPage";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [editingEmployee, setEditingEmployee] = useState(null);
  const { employees, addEmployee, editEmployee, deleteEmployee, toggleActive } = useEmployees();

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('dashboard');
    setEditingEmployee(null);
  };

  const handleAddEmployee = (employee) => {
    addEmployee(employee);
    setCurrentView('dashboard');
  };

  const handleEditEmployee = (employee) => {
    editEmployee(employee);
    setCurrentView('dashboard');
    setEditingEmployee(null);
  };

  const openAddForm = () => {
    setEditingEmployee(null);
    setCurrentView('form');
  };

  const openEditForm = (employee) => {
    setEditingEmployee(employee);
    setCurrentView('form');
  };

  const closeForm = () => {
    setCurrentView('dashboard');
    setEditingEmployee(null);
  };

  if (!isAuthenticated) return <LoginPage onLogin={handleLogin} />;

  if (currentView === 'form') {
    return (
      <EmployeeForm
        employee={editingEmployee}
        onSave={editingEmployee ? handleEditEmployee : handleAddEmployee}
        onCancel={closeForm}
      />
    );
  }

  return (
    <Dashboard
      employees={employees}
      onAddEmployee={openAddForm}
      onEditEmployee={openEditForm}
      onDeleteEmployee={deleteEmployee}
      onToggleActive={toggleActive}
      onLogout={handleLogout}
    />
  );
};

export default App;