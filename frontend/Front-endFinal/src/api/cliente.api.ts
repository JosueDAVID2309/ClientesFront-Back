import type { CreateClienteDTO, UpdateClienteDTO, Cliente } from "@/types/clientes";

const API_URL = "http://localhost:8000/api/clientes";

type api_response<T> = {
    success: boolean,
    data: T
}

export const getClientes = async (): Promise<Cliente[]>  =>{
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}`,{
        method: "GET",
        headers: {
            "Content-type": "application/json",
            "Authorization": `Bearer ${token}`
        }
    })

    const data: api_response<Cliente[]> = await response.json();

    if (!response.ok) {
    throw data;
    }

    return data.data;
}

export const createCliente = async (cliente: CreateClienteDTO): Promise<void> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}`,{
        method: "POST",
        headers: {
            "Content-type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(cliente)
    })
    if (!response.ok) {
    let errorMessage = "Error al actualizar cliente";

    try {
      const data = await response.json();
      errorMessage = data.message || errorMessage;
    } catch {
      console.log("Reajusta tu API!!!!")
    }

    throw new Error(errorMessage);
  }
}

export const updateCliente = async(cliente: UpdateClienteDTO, idCliente: number): Promise<void> => {
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/${idCliente}`,{
        method: "PUT",
        headers: {
            "Content-type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(cliente)
    })

    if (!response.ok) {
    let errorMessage = "Error al actualizar cliente";

    try {
      const data = await response.json();
      errorMessage = data.message || errorMessage;
    } catch {
      console.log("Reajusta tu API!!!!")
    }

    throw new Error(errorMessage);
    }
}

export const deleteCliente = async(idCliente: number): Promise<void> =>{
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/${idCliente}`,{
        method: "DELETE",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })

    if (!response.ok) {
    let errorMessage = "Error al eliminar cliente";

    try {
      const data = await response.json();
      errorMessage = data.message || errorMessage;
    } catch {
      console.log("Reajusta tu API!!!!")
    }

    throw new Error(errorMessage);
    }
}