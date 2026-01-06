import { 
  Edit2, 
  Trash2, 
} from 'lucide-react';
import dateUtils from "../../utils/dateUtils";
import Button from "../common/Button/Button";
import Toggle from "../common/Toggle/Toggle";
import { useState } from 'react';
import Modal from '../common/Modal/Modal';
import './EmployeeTable.css';

const EmployeeTable = ({ employees, onEdit, onDelete, onToggleActive }) => {
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    employee: null
  });

  const handleDeleteClick = (employee) => {
    setDeleteModal({ isOpen: true, employee });
  };

  const handleConfirmDelete = () => {
    if (deleteModal.employee) {
      onDelete(deleteModal.employee.id);
    }
    setDeleteModal({ isOpen: false, employee: null });
  };

  const handleCloseModal = () => {
    setDeleteModal({ isOpen: false, employee: null });
  };

  if (employees.length === 0) {
    return (
      <div className="employee-table-empty">
        <h3>No employees found</h3>
        <p>Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <>
      <div className="employee-table-container">
        <table className="employee-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Employee</th>
              <th>Gender</th>
              <th>Date of Birth</th>
              <th>State</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>#{emp.id}</td>
                <td>
                  <div className="employee-cell">
                    <img 
                      src={emp.profileImage} 
                      alt={emp.fullName} 
                      className="employee-avatar" 
                    />
                    <strong>{emp.fullName}</strong>
                  </div>
                </td>
                <td>{emp.gender}</td>
                <td>{dateUtils.formatDate(emp.dob)}</td>
                <td>{emp.state}</td>
                <td>
                  <Toggle isActive={emp.isActive} onToggle={() => onToggleActive(emp.id)} />
                </td>
                <td>
                  <div className="actions-cell">
                    <Button variant="icon" icon={Edit2} onClick={() => onEdit(emp)} className="btn-edit" />
                    <Button variant="icon" icon={Trash2} onClick={() => handleDeleteClick(emp)} className="btn-delete" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={deleteModal.isOpen}
        onClose={handleCloseModal}
        title="Delete Employee"
        onConfirm={handleConfirmDelete}
        confirmText="Yes, Delete"
        cancelText="Cancel"
        confirmVariant="danger"
      >
        <p>Are you sure you want to delete <strong>{deleteModal.employee?.fullName}</strong>?</p>
        <p className="delete-modal-warning">This action cannot be undone.</p>
      </Modal>
    </>
  );
};

export default EmployeeTable;