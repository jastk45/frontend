import type { User } from "../types/user";

interface Props {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (id: number) => void;
}

export default function UserTable({ users, onEdit, onDelete }: Props) {
  if (users.length === 0) return <p className="no-data">No hay usuarios.</p>;

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Genero</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.gender === "male" ? "Masculino" : "Femenino"}</td>
              <td>
                <span
                  className={
                    u.status === "active"
                      ? "badge badge-active"
                      : "badge badge-inactive"
                  }
                >
                  {u.status === "active" ? "Activo" : "Inactivo"}
                </span>
              </td>
              <td>
                <button className="btn-edit" onClick={() => onEdit(u)}>
                  Editar
                </button>
                <button className="btn-delete" onClick={() => onDelete(u.id)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
