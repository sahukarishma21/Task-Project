import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import type { User } from "../types/user";
import { userFormFields } from "../config/formConfig";
import "./UserForm.css";

interface Props {
  onSubmit: (data: User) => void;
  initialData?: User | null;
}

const UserForm: React.FC<Props> = ({ onSubmit, initialData }) => {
  const { register, handleSubmit, reset } = useForm<User>();

  useEffect(() => {
    if (initialData) reset(initialData);
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="user-form">
      {userFormFields.map((field) => (
        <div key={field.name} className="form-group">
          <label>{field.label}</label>
          <input
            type={field.type}
            {...register(field.name as keyof User, {
              required: field.required,
            })}
          />
        </div>
      ))}

      <button type="submit" className="submit-btn">
        {initialData ? "Update User" : "Create User"}
      </button>
    </form>
  );
};

export default UserForm;