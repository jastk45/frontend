import { useState } from "react";
import type { User, UserFormData } from "@/types/user";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

interface Props {
  open: boolean;
  onSubmit: (data: UserFormData) => void;
  userToEdit?: User | null;
  onCancel: () => void;
}

const emptyForm: UserFormData = { name: "", email: "", gender: "", status: "" };
const emptyErrors = { name: "", email: "", gender: "", status: "" };

function getInitialForm(user?: User | null): UserFormData {
  if (!user) return { ...emptyForm };
  return {
    name: user.name,
    email: user.email,
    gender: user.gender,
    status: user.status,
  };
}

export default function UserForm({ open, onSubmit, userToEdit, onCancel }: Props) {
  const [form, setForm] = useState<UserFormData>(() => getInitialForm(userToEdit));
  const [errors, setErrors] = useState({ ...emptyErrors });

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen) {
      setForm(getInitialForm(userToEdit));
      setErrors({ ...emptyErrors });
    } else {
      onCancel();
    }
  };

  const validate = (): boolean => {
    const e = { ...emptyErrors };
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

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) {
      onSubmit(form);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-106.25">
        <DialogHeader>
          <DialogTitle>
            {userToEdit ? "Editar" : "Crear"} Usuario
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre</Label>
            <Input
              id="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && (
              <p className="text-sm text-destructive">{errors.email}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Genero</Label>
            <Select
              value={form.gender || undefined}
              onValueChange={(v) => setForm({ ...form, gender: v ?? "" })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Masculino</SelectItem>
                <SelectItem value="female">Femenino</SelectItem>
              </SelectContent>
            </Select>
            {errors.gender && (
              <p className="text-sm text-destructive">{errors.gender}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Estado</Label>
            <Select
              value={form.status || undefined}
              onValueChange={(v) => setForm({ ...form, status: v ?? "" })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Activo</SelectItem>
                <SelectItem value="inactive">Inactivo</SelectItem>
              </SelectContent>
            </Select>
            {errors.status && (
              <p className="text-sm text-destructive">{errors.status}</p>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
            <Button type="submit">
              {userToEdit ? "Actualizar" : "Crear"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
