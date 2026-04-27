import type { Login, Register, User } from "@/types/auth";

const API_URL = "http://localhost:8000/api";

export const login = async (credentials: Login): Promise<unknown> => {
    localStorage.clear();
    const response = await fetch(`${API_URL}/login`,{
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(credentials)
    });

    const data = await response.json();

    if (!response.ok) {
    throw new Error(data.message || "Error al iniciar sesión");
    }

    return data;
}

export const googleLogin =  (): void => {
   window.location.href="http://localhost:8000/auth/google"
}

export const logout = async (): Promise<void> => {
    const response = await fetch(`${API_URL}/logout`,{
        method: "POST",
        headers: {
            "Content-type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        }
    });

    if(!response.ok){
        throw new Error("Error al cerrar sesion");
    }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
}

export const register = async (user: Register): Promise<User> => {
    const response = await fetch(`${API_URL}/register`,{
        method: "POST",
        headers: {
            "Content-type": "application/json",
            "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(user)
    });

    const data = await response.json();

    if(!response.ok){
        throw new Error( data.message || "Error al crear Usuario.");
    }

    return data.data;
}