# Employee Management Dashboard

## 📌 Project Overview

The **Employee Management Dashboard** is a React.js web application developed as part of a job interview assignment.  
It provides a secure login flow and a complete employee management system with CRUD operations, search, filtering, and print functionality.

The application emphasizes **clean UI, reusable components, custom hooks, and scalable architecture**, following modern frontend development best practices.

---

## ✨ Features

### 🔐 Authentication
- Login screen with mock authentication
- Dashboard access restricted to authenticated users
- Unauthorized access redirects to the login page

---

### 📊 Dashboard Summary
- Total number of employees
- Active vs Inactive employee count

---

### 👥 Employee Management
- Display employees in a structured table
- Add new employees
- Edit employee details
- Delete employees with confirmation
- Toggle Active / Inactive status
- Print employee list

---

### 📝 Employee Form
- Full Name
- Gender selection
- Date of Birth
- Profile image upload with preview
- State selection from dropdown
- Active / Inactive status
- Form validation for required fields
- Single reusable form for **Add** and **Edit**

---

### 🔍 Search & Filter
- Search employees by name
- Filter by:
  - Gender
  - Active / Inactive status
- Combined filters supported

---

### 🎨 UI / UX
- Clean and modern UI
- Consistent spacing and typography
- Responsive layout
- Graceful handling of:
  - Loading states
  - Empty states

---

## 🔁 Reusable Architecture

### ♻️ Common Components
Reusable UI components are created inside the `components/common` folder to ensure consistency and scalability.

Includes:
- Button
- Input
- Select
- Toggle / Switch

**Benefits:**
- Consistent UI across the app
- Reduced code duplication
- Easier maintenance as the project grows

---

### 🪝 Custom Hooks
The project uses a custom hook to manage employee-related logic:

- `useEmployees`
  - Handles employee data
  - Manages add, edit, delete, and toggle operations
  - Keeps business logic separate from UI components

This improves **code readability, reusability, and separation of concerns**.

---

## 🛠️ Tech Stack

- **Frontend:** React.js (JavaScript)
- **State Management:** React Hooks & Custom Hooks
- **Icons:** lucide-react
- **Styling:** CSS
- **Data Source:** Mock data
- **Build Tool:** Create React App

---

## 📁 Project Structure

src/
├── components/
│ ├── auth/
│ ├── common/
│ ├── dashboard/
│ └── employee/
├── data/
│ ├── constants.js
│ └── mockData.js
├── hooks/
│ └── useEmployees.js
├── utils/
├── App.jsx
├── index.js
├── index.css
└── reportWebVitals.js


---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- npm or yarn

---

### Installation

```bash
git clone https://github.com/vinayvky797278-eng/employee-management.git
cd employee-management
npm install
npm start

Run the Application: 
npm start

Open in browser:
👉 http://localhost:3000

🔑 Authentication Note
Username: admin
Password: admin123

 🖨️ Print Functionality

Employee list can be printed directly from the dashboard
Uses browser print functionality


📌 Assumptions & Design Decisions

Authentication is mocked
Employee data is managed using mock data and React state
Business logic separated using custom hooks
Reusable common components created for long-term scalability
Focus on clean code and maintainable architectur


🚧 Possible Enhancements

Backend API integration
Persistent storage (database)
Role-based authentication
Pagination for large datasets
Unit and integration tests


🎥 Demo Video

The demo video demonstrates:
Login flow
Dashboard overview
Add / Edit / Delete employee
Image upload with preview
Search and filter functionality
Print feature


👨‍💻 Author
Vinay Kumar Yadav


