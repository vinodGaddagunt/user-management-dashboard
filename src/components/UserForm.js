import React, { useState, useEffect } from "react";

const UserForm = ({
  onAdd,
  onEdit,
  editingUser,
  setEditingUser,
  setShowForm,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingUser) {
      setFormData(editingUser);
    } else {
      setFormData({ name: "", email: "", username: "", phone: "" });
    }
  }, [editingUser]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (editingUser) {
      onEdit(editingUser.id, formData);
    } else {
      onAdd(formData);
    }

    setFormData({ name: "", email: "", username: "", phone: "" });

    // Hide form after submit
    if (setShowForm) setShowForm(false);
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h2>{editingUser ? "Edit User" : "Add User"}</h2>

      <input
        type="text"
        placeholder="Full Name"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
      />
      {errors.name && <span className="error">{errors.name}</span>}

      <input
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      {errors.email && <span className="error">{errors.email}</span>}

      <input
        type="text"
        placeholder="Username"
        value={formData.username}
        onChange={(e) =>
          setFormData({ ...formData, username: e.target.value })
        }
      />
      {errors.username && <span className="error">{errors.username}</span>}

      <input
        type="text"
        placeholder="Phone"
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
      />
      {errors.phone && <span className="error">{errors.phone}</span>}

      <button type="submit">{editingUser ? "Update" : "Add"}</button>

      <button
        type="button"
        onClick={() => {
          setEditingUser(null);
          if (setShowForm) setShowForm(false);
        }}
        className="cancel-btn"
      >
        Cancel
      </button>
    </form>
  );
};

export default UserForm;
