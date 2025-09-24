import React, { useEffect, useState } from "react";
import UserTable from "./components/UserTable";
import UserForm from "./components/UserForm";
import SearchFilter from "./components/SearchFilter";
import Pagination from "./components/Pagination";
import { getUsers, addUser, updateUser, deleteUser } from "./services/api";
import "./styles/global.css";
import "./styles/table.css";
import "./styles/form.css";
import "./styles/navbar.css";
import "./styles/pagination.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({});

  // Fetch users from API
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getUsers();
      setUsers(data);
    } catch {
      setError("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  // Add user
  const handleAddUser = async (userData) => {
    try {
      const newUser = await addUser(userData);
      setUsers([newUser, ...users]);
      setShowForm(false);
    } catch {
      setError("Failed to add user");
    }
  };

  // Edit user
  const handleEditUser = async (id, updatedData) => {
    try {
      const updatedUser = await updateUser(id, updatedData);
      setUsers(users.map((u) => (u.id === id ? updatedUser : u)));
      setEditingUser(null);
      setShowForm(false);
    } catch {
      setError("Failed to update user");
    }
  };

  // Delete user
  const handleDeleteUser = async (id) => {
    try {
      await deleteUser(id);
      setUsers(users.filter((u) => u.id !== id));
    } catch {
      setError("Failed to delete user");
    }
  };

  // Filtering + Search
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      searchQuery === "" ||
      Object.values(user)
        .join(" ")
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesFilter = Object.entries(filters).every(([key, value]) => {
      if (!value) return true;
      return user[key]?.toLowerCase().includes(value.toLowerCase());
    });

    return matchesSearch && matchesFilter;
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage) || 1;
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  // Reset current page if usersPerPage changes
  useEffect(() => {
    setCurrentPage(1);
  }, [usersPerPage]);

  // Ensure current page is valid
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
    if (currentPage < 1) setCurrentPage(1);
  }, [currentPage, totalPages]);

  return (
    <div className="app-container">
      <h1>User Management Dashboard</h1>

      {error && <p className="error-message">{error}</p>}

      <div className="inner-container">
        <SearchFilter
          setSearchQuery={setSearchQuery}
          setFilters={setFilters}
          filters={filters}
        />

        <button
          className="add-user-btn"
          onClick={() => {
            setEditingUser(null);
            setShowForm(true);
          }}
        >
          Add User
        </button>
      </div>

      {showForm && (
        <UserForm
          onAdd={handleAddUser}
          onEdit={handleEditUser}
          editingUser={editingUser}
          setEditingUser={setEditingUser}
          setShowForm={setShowForm}
        />
      )}

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <UserTable
          users={currentUsers}
          onEdit={(user) => {
            setEditingUser(user);
            setShowForm(true);
          }}
          onDelete={handleDeleteUser}
        />
      )}

      <Pagination
        totalUsers={filteredUsers.length}
        usersPerPage={usersPerPage}
        setUsersPerPage={setUsersPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default App;
