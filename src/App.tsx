import { useEffect, useState } from "react";
import { useUserStore } from "@/store/useUserStore";
import type { User, UserFormData } from "@/types/user";
import UserTable from "@/components/UserTable";
import UserForm from "@/components/UserForm";
import { Button } from "@/components/ui/button";

function App() {
  const { users, loading, error, fetchUsers, addUser, updateUser, deleteUser, resetUsers } =
    useUserStore();

  const [formOpen, setFormOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleCreate = () => {
    setUserToEdit(null);
    setFormOpen(true);
  };

  const handleEdit = (user: User) => {
    setUserToEdit(user);
    setFormOpen(true);
  };

  const handleSubmit = (data: UserFormData) => {
    if (userToEdit) {
      updateUser(userToEdit.id, data);
    } else {
      addUser(data);
    }
    setFormOpen(false);
    setUserToEdit(null);
  };

  const handleCancel = () => {
    setFormOpen(false);
    setUserToEdit(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-10 px-4 max-w-5xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Gestion de Usuarios
          </h1>
          <div className="flex gap-2">
            <Button onClick={handleCreate}>Nuevo Usuario</Button>
            <Button variant="outline" onClick={resetUsers}>
              Recargar desde API
            </Button>
          </div>
        </div>

        {error && (
          <p className="text-destructive text-center mb-4">{error}</p>
        )}

        {loading ? (
          <p className="text-center text-muted-foreground py-10">
            Cargando usuarios...
          </p>
        ) : (
          <UserTable users={users} onEdit={handleEdit} onDelete={deleteUser} />
        )}

        <UserForm
          open={formOpen}
          onSubmit={handleSubmit}
          userToEdit={userToEdit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}

export default App;
