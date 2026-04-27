export type lastCreated = {
    id: number,
    nombre: string,
    created_at: string
}

export type lastEdited = {
    id: number,
    nombre: string,
    updated_at: string
}

export type APIresponseCards = {
    success: boolean,
    data: {
        totalClientes: number,
        ultimoCreado: lastCreated,
        ultimoEditado: lastEdited 
    }
}

export type genderClients = {
    masculino: number,
    femenino: number,
    otro: number
}

export type typeClients = {
    regular: number,
    empresa: number,
    vip: number
}

export type APIresponseGrafics = {
    success: boolean,
    data: {
        clientesGenero: genderClients,
        clientesTipo: typeClients
    }
}