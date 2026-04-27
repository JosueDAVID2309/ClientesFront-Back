import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import type { Cliente, UpdateClienteDTO } from "@/types/clientes";
import { DeleteClienteModal, UpdateClienteModal } from "./ModalActions";

type Props = {
  clientes: Cliente[];
  destroyCliente: (idCliente: number) => Promise<void>;
  editCliente: (cliente: UpdateClienteDTO, idCliente: number) => Promise<void>;
};

export function ClientesTable({
  clientes,
  destroyCliente,
  editCliente,
}: Props) {
  if (clientes.length === 0) return <h2>No hay clientes registrados</h2>;

  return (
    <div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-25">Nombre</TableHead>
            <TableHead className="text-center">Apellido</TableHead>
            <TableHead className="text-center">Telefono</TableHead>
            <TableHead className="text-center">Empresa</TableHead>
            <TableHead className="text-center">Tipo</TableHead>
            <TableHead className="text-center">Estado</TableHead>
            <TableHead className="text-center" colSpan={2}>
              Acciones
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {clientes.map((cliente) => (
            <TableRow key={cliente.id}>
              <TableCell>{cliente.nombre}</TableCell>
              <TableCell className="text-center">{cliente.apellido}</TableCell>
              <TableCell className="text-center">{cliente.telefono}</TableCell>
              <TableCell className="text-center">
                {cliente.empresa || "Independiente"}
              </TableCell>
              <TableCell className="text-center">{cliente.tipo}</TableCell>
              <TableCell className="text-center">
                {cliente.estado === 1 ? "Activo" : "Inactivo"}
              </TableCell>
              <TableCell className="text-center">
                <UpdateClienteModal
                  cliente={cliente}
                  editCliente={editCliente}
                />
              </TableCell>
              <TableCell className="text-center">
                <DeleteClienteModal
                  idCliente={cliente.id}
                  destroyCliente={destroyCliente}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
