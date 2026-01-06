import { useEffect, useState } from "react";
import { initialEmployees } from "../data/mockData";
import helpers from "../utils/helpers";

const useEmployees = () => {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    setEmployees(initialEmployees);
  }, []);

  const addEmployee = (employee) => {
    const newEmployee = { ...employee, id: helpers.generateId() };
    setEmployees(prev => [...prev, newEmployee]);
  };

  const editEmployee = (employee) => {
    setEmployees(prev => prev.map(emp => emp.id === employee.id ? employee : emp));
  };

  const deleteEmployee = (id) => {
      setEmployees(prev => prev.filter(emp => emp.id !== id));
  };

  const toggleActive = (id) => {
    setEmployees(prev => prev.map(emp =>
      emp.id === id ? { ...emp, isActive: !emp.isActive } : emp
    ));
  };

  return { employees, addEmployee, editEmployee, deleteEmployee, toggleActive };
};

export default useEmployees;