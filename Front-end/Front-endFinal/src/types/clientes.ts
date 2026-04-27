export const EMPRESAS = [
        null,
        'Google',
        'Microsoft',
        'Apple',
        'Amazon',
        'Facebook',
        'IBM',
        'Oracle',
        'Intel',
        'Cisco',
        'HP'
    ];

export type Empresa = (typeof EMPRESAS)[number];

export type Genero = 'masculino' | 'femenino' | 'otro';

export type TipoCliente = 'regular' | 'premium' | 'vip';

export type Cliente = {
  id: number;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  direccion: string;
  fecha_nacimiento: string;
  genero: "masculino" | "femenino" | "otro";
  empresa: string;
  tipo: "persona" | "empresa";
  estado: 0 | 1;
  created_at: string;
  updated_at: string;
};

export type CreateClienteDTO = {
  nombre: string;
  apellido: string;
  email: string;

  telefono?: string | null;
  direccion?: string | null;
  fecha_nacimiento?: string ; 
  genero?: Genero | null;
  empresa?: Empresa;
  tipo?: TipoCliente | null;
  estado?: boolean; 
};

export type UpdateClienteDTO = {
  nombre?: string;
  apellido?: string;
  email?: string;

  telefono?: string | null;
  direccion?: string | null;
  fecha_nacimiento?: string | null;
  genero?: Genero | null;
  empresa?: Empresa;
  tipo?: TipoCliente | null;
  estado?: boolean;
};