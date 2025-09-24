import React, { useState } from "react";

const UserTable = ({ users, onEdit, onDelete }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const sortedUsers = [...users];
  if (sortConfig.key) {
    sortedUsers.sort((a, b) => {
      const aVal = a[sortConfig.key]?.toString().toLowerCase();
      const bVal = b[sortConfig.key]?.toString().toLowerCase();
      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  return (
    <table className="user-table">
      <thead>
        <tr>
          <th onClick={() => requestSort("id")}>ID</th>
          <th onClick={() => requestSort("name")}>Name</th>
          <th onClick={() => requestSort("email")}>Email</th>
          <th onClick={() => requestSort("username")}>Username</th>
          <th onClick={() => requestSort("phone")}>Phone</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {sortedUsers.map((user) => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.username}</td>
            <td>{user.phone}</td>
            <td>
              <button onClick={() => onEdit(user)}>Edit</button>
              <button onClick={() => onDelete(user.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;
