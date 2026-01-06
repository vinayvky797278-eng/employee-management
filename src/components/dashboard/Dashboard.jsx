import { useState } from "react";
import helpers from "../../utils/helpers";
import { 
  User,
  LogOut, 
  Plus,  
  Printer, 
  Filter, 
} from 'lucide-react';
import Button from "../common/Button/Button";
import StatsCard from "./StatsCard";
import SearchBox from "../common/SearchBox/SearchBox";
import Select from "../common/Select/Select";
import { GENDER_OPTIONS, STATUS_OPTIONS } from "../../data/constants";
import EmployeeTable from "./EmployeeTable";
import './Dashboard.css';

const Dashboard = ({ employees, onAddEmployee, onEditEmployee, onDeleteEmployee, onToggleActive, onLogout }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [genderFilter, setGenderFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredEmployees = helpers.filterEmployees(employees, { searchTerm, genderFilter, statusFilter });
  const stats = helpers.calculateStats(employees);

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">
          <User size={28} className="dashboard-title-icon" />
          Employee Management Dashboard
        </h1>
        <Button variant="secondary" icon={LogOut} onClick={onLogout}>Logout</Button>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Stats */}
        <div className="stats-grid">
          <StatsCard label="Total Employees" value={stats.total} variant="total" />
          <StatsCard label="Active Employees" value={stats.active} variant="active" />
          <StatsCard label="Inactive Employees" value={stats.inactive} variant="inactive" />
        </div>

        {/* Action Bar */}
        <div className="action-bar">
          <div className="action-bar-top">
            <div className="action-bar-left">
              <SearchBox value={searchTerm} onChange={setSearchTerm} placeholder="Search by name..." />
              <Button
                variant="secondary"
                icon={Filter}
                onClick={() => setShowFilters(!showFilters)}
                className={showFilters ? 'filter-btn-active' : ''}
              >
                Filters
              </Button>
            </div>
            <div className="action-bar-right">
              <Button variant="success" icon={Plus} onClick={onAddEmployee}>Add Employee</Button>
              <Button variant="secondary" icon={Printer} onClick={() => window.print()}>Print</Button>
            </div>
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="filters-panel">
              <Select
                label="Gender"
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
                options={GENDER_OPTIONS}
                className="filter-select"
              />
              <Select
                label="Status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={STATUS_OPTIONS}
                className="filter-select"
              />
            </div>
          )}
        </div>

        {/* Employee Table */}
        <div className="table-container">
          <EmployeeTable employees={filteredEmployees} onEdit={onEditEmployee} onDelete={onDeleteEmployee} onToggleActive={onToggleActive} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;