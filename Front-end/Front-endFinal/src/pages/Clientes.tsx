import { CreateClienteModal } from "@/components/shared/ModalActions";
import { useClientes } from "@/hooks/useClientes";
import { ClientesTable } from "@/components/shared/ClientesTable";
export function Clientes() {
  const { clientes, addCliente, destroyCliente, editCliente } = useClientes();
  return (
  <div>
    <CreateClienteModal addCliente={addCliente}/>
    <ClientesTable clientes={clientes} destroyCliente={destroyCliente} editCliente={editCliente} />
  </div>
  )
}
