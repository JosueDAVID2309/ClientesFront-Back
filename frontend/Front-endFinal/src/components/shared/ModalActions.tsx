import {
  type CreateClienteDTO,
  type UpdateClienteDTO,
  type Genero,
  type TipoCliente,
  type Empresa,
  EMPRESAS,
  type Cliente,
} from "@/types/clientes";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { FieldGroup } from "@/components/ui/field";
import { FieldInput, FieldSelect } from "./FieldInputs";
import type React from "react";
import { TrashIcon, EditIcon } from "lucide-react";

type CreateClienteModalProps = {
  addCliente: (cliente: CreateClienteDTO) => Promise<void>;
};

export function CreateClienteModal({ addCliente }: CreateClienteModalProps) {
  const empresas = EMPRESAS.filter(Boolean);
  empresas.push('Independiente')
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Se ejecuto el submit createForm");
    const formData = new FormData(e.currentTarget);
    console.log(Object.fromEntries(formData));

    const generoValue = formData.get("genero");
    const empresaValue = formData.get("empresa");
    const tipoValue = formData.get("tipo");

    try {
      await addCliente({
        nombre: String(formData.get("nombre")),
        apellido: String(formData.get("apellido")),
        email: String(formData.get("email")),
        telefono: String(formData.get("telefono")),
        direccion: String(formData.get("direccion")),
        fecha_nacimiento: String(formData.get("fecha_nacimiento")),
        genero: generoValue ? (generoValue as Genero) : null,
        empresa: empresaValue ? (empresaValue as Empresa) : null,
        tipo: tipoValue ? (tipoValue as TipoCliente) : null,
        estado: Boolean(formData.get("estado") == "Activo"),
      });
    } catch {
      console.log("Algo salio mal");
    }
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          Añadir Nuevo Cliente
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Crear Cliente</DialogTitle>
            <DialogDescription>
              Ingresa los valores para registrar al nuevo cliente.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <FieldInput field="nombre" type="text" />
            <FieldInput field="apellido" type="text" />
            <FieldInput field="email" type="text" />
            <FieldInput field="telefono" type="text" />
            <FieldInput field="direccion" type="text" />
            <FieldInput field="fecha_nacimiento" type="date" />
            <FieldSelect
              field="genero"
              options={["masculino", "femenino", "otro"]}
            />
            <FieldSelect field="empresa" options={empresas} />
            <FieldSelect field="tipo" options={["regular", "empresa", "vip"]} />
            <FieldSelect field="estado" options={["Activo", "Inactivo"]} />
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button type="submit">Añadir Cliente</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

type UpdateClienteModalProps = {
  cliente: Cliente;
  editCliente: (cliente: UpdateClienteDTO, idCliente: number) => Promise<void>;
};

export function UpdateClienteModal({
  cliente,
  editCliente,
}: UpdateClienteModalProps) {
  const empresas = EMPRESAS.filter(Boolean);
  empresas.push('Independiente')
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const generoValue = formData.get("genero");
    const empresaValue = formData.get("empresa");
    const tipoValue = formData.get("tipo");

    try {
      editCliente({
        nombre: String(formData.get("nombre")),
        apellido: String(formData.get("apellido")),
        email: String(formData.get("email")),
        telefono: String(formData.get("telefono")),
        direccion: String(formData.get("direccion")),
        fecha_nacimiento: String(formData.get("fecha_nacimiento") ?? ""),
        genero: generoValue ? (generoValue as Genero) : null,
        empresa: empresaValue ? (empresaValue as Empresa) : null,
        tipo: tipoValue ? (tipoValue as TipoCliente) : null,
        estado: Boolean(formData.get("estado") == "Activo"),
      },
      cliente.id
    );
    } catch {
      console.log("Algo salio mal");
    }
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          <EditIcon className="w-4 h-4" aria-hidden="true" />
          Editar
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Editar Cliente</DialogTitle>
            <DialogDescription>
              Edita los campos para actualizar la informacion del cliente.
            </DialogDescription>
          </DialogHeader>
          <FieldGroup>
            <FieldInput field="nombre" type="text" val={cliente.nombre} />
            <FieldInput field="apellido" type="text" val={cliente.apellido} />
            <FieldInput field="email" type="text" val={cliente.email} />
            <FieldInput field="telefono" type="text" val={cliente.telefono} />
            <FieldInput field="direccion" type="text" val={cliente.direccion} />
            <FieldInput
              field="fecha_nacimiento"
              type="date"
              val={cliente.fecha_nacimiento}
            />
            <FieldSelect
              field="genero"
              options={["masculino", "femenino", "otro"]}
              val={cliente.genero}
            />
            <FieldSelect
              field="empresa"
              options={empresas}
              val={cliente.empresa ? cliente.empresa : "Sin empresa"}
            />
            <FieldSelect
              field="tipo"
              options={["regular", "empresa", "vip"]}
              val={cliente.tipo}
            />
            <FieldSelect
              field="estado"
              options={["Activo", "Inactivo"]}
              val={cliente.estado ? "Activo" : "Inactivo"}
            />
          </FieldGroup>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button type="submit">Editar Cliente</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

type DeleteClienteModalProps = {
  idCliente: number;
  destroyCliente: (idCliente: number) => Promise<void>;
};

export function DeleteClienteModal({
  idCliente,
  destroyCliente,
}: DeleteClienteModalProps) {
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(idCliente);
    try {
      await destroyCliente(idCliente);
      console.log(`Se elimino el cliente con id: ${idCliente}`);
    } catch {
      console.log("Algo salio mal");
    }
  };
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="outline">
          <TrashIcon className="w-4 h-4" aria-hidden="true" />
          Eliminar
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Eliminar Cliente</DialogTitle>
            <DialogDescription>
              ¿Seguro que quieres eliminar este registro? Se eliminara
              permanentemente sin manera de recuperacion.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            <Button type="submit">Eliminar Cliente</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
