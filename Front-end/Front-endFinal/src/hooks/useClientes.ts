import { useEffect, useState } from "react";
import type {
  Cliente,
  CreateClienteDTO,
  UpdateClienteDTO,
} from "@/types/clientes";
import {
  getClientes,
  updateCliente,
  createCliente,
  deleteCliente,
} from "@/api/cliente.api";

export function useClientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);

  const fetchClientes = () => {
    getClientes().then((data) => {
      console.log(data);
      setClientes(data);
    });
  };

  const addCliente = async (cliente: CreateClienteDTO) => {
    await createCliente(cliente);
    fetchClientes();
  };

  const editCliente = async (cliente: UpdateClienteDTO, idCliente: number) => {
    await updateCliente(cliente, idCliente);
    fetchClientes();
  };

  const destroyCliente = async (idCliente: number) => {
    await deleteCliente(idCliente);
    fetchClientes();
  };

  useEffect(() => {
    fetchClientes();
  }, []);

  return { clientes, fetchClientes, addCliente, editCliente, destroyCliente };
}
