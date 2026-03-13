import { useState, useEffect } from "react";
import type { User, UserFormData } from "../types/user";

interface Props {
  onSubmit: (data: UserFormData) => void;
  userToEdit?: User | null;
  onCancel: () => void;
}

export default function UserForm({ onSubmit, userToEdit, onCancel }: Props) {
  const [form, setForm] = useState<UserFormData>({
    name: "",
    email: "",
    gender: "",
    status: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    gender: "",
    status: "",
  });

  useEffect(() => {
    if (userToEdit) {
      setForm({
        name: userToEdit.name,
        email: userToEdit.email,
        gender: userToEdit.gender,
        status: userToEdit.status,
      });
    }
  }, [userToEdit]);

  const validate = (): boolean => {
    const e = { name: "", email: "", gender: "", status: "" };
    let ok = true;

    if (!form.name.trim()) {
      e.name = "El nombre es requerido";
      ok = false;
    }
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      e.email = "Email invalido";
      ok = false;
    }
    if (!form.gender) {
      e.gender = "El genero es requerido";
      ok = false;
    }
    if (!form.status) {
      e.status = "El estado es requerido";
      ok = false;
    }

    setErrors(e);
    return ok;
  };

  const handleChange = (
    ev: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [ev.target.name]: ev.target.value });
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) {
      onSubmit(form);
    }
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{userToEdit ? "Editar" : "Crear"} Usuario</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nombre</label>
            <input name="name" value={form.name} onChange={handleChange} />
            {errors.name && <span className="error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
            />
            {errors.email && <span className="error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Genero</label>
            <select name="gender" value={form.gender} onChange={handleChange}>
              <option value="">Seleccionar</option>
              <option value="male">Masculino</option>
              <option value="female">Femenino</option>
            </select>
            {errors.gender && <span className="error">{errors.gender}</span>}
          </div>

          <div className="form-group">
            <label>Estado</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="">Seleccionar</option>
              <option value="active">Activo</option>
              <option value="inactive">Inactivo</option>
            </select>
            {errors.status && <span className="error">{errors.status}</span>}
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={onCancel}>
              Cancelar
            </button>
            <button type="submit" className="btn-submit">
              {userToEdit ? "Actualizar" : "Crear"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
