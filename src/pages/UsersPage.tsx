import React, { useEffect, useState } from "react";
import type { User } from "../types/user";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import ConfirmDialog from "../components/ConfirmDialog";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../api/userApi";
import "./UsersPage.css";

const UsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = async (data: User) => {
    if (editingUser?.id) {
      await updateUser(editingUser.id, data);
      setEditingUser(null);
    } else {
      await createUser(data);
    }
    loadUsers();
  };

  const handleDelete = async () => {
    if (deleteId) {
      await deleteUser(deleteId);
      setDeleteId(null);
      loadUsers();
    }
  };

  return (
    <div className="users-page">
      <h2>User Management</h2>

      <div className="card">
        <UserForm onSubmit={handleSubmit} initialData={editingUser} />
      </div>

      <div className="card">
        <UserList
          users={users}
          onEdit={setEditingUser}
          onDelete={setDeleteId}
        />
      </div>

      <ConfirmDialog
        open={!!deleteId}
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};

export default UsersPage;