import type { cliente } from "../models/cliente.js";

const BASE_URL = "http://localhost:3000/clientes";

export async function listarClientes(): Promise<cliente[]> {
    try {
        const res = await fetch(BASE_URL);
        if (!res.ok) {
            throw new Error(`Error al obtener clientes: ${res.statusText}`);
        }
        return await res.json() as cliente[];
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function buscarCliente(id: number): Promise<cliente | undefined> {
    try {
        const res = await fetch(`${BASE_URL}/${id}`);
        if (res.status === 404) {
            return undefined;
        }
        if (!res.ok) {
            throw new Error(`Error al buscar cliente: ${res.statusText}`);
        }
        return await res.json() as cliente;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export async function agregarClientes(
    id: number,
    nombre: string,
    edad: number,
    dpi: number,
    correo: string,
    telefono: number,
    tipo: number,
    estado: number,
): Promise<string> {
    try {
        const res = await fetch(BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id, nombre, edad, dpi, correo, telefono, tipo, estado })
        });
        const data = await res.json();
        if (!res.ok) {
            return data.error || "Error al agregar cliente";
        }
        return data.message || "Se ha agregado correctamente";
    } catch (error) {
        return error instanceof Error ? error.message : "Error al conectar con el servidor.";
    }
}

export async function actualizarCliente(
    id: number,
    nombre: string,
    edad: number,
    dpi: number,
    correo: string,
    telefono: number,
    tipo: number,
    estado: number,
): Promise<string> {
    try {
        const res = await fetch(`${BASE_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ nombre, edad, dpi, correo, telefono, tipo, estado })
        });
        const data = await res.json();
        if (!res.ok) {
            return data.error || "Error al actualizar cliente";
        }
        return data.message || "Se ha actualizado correctamente";
    } catch (error) {
        return error instanceof Error ? error.message : "Error al conectar con el servidor.";
    }
}

export async function eliminarCliente(id: number): Promise<string> {
    try {
        const res = await fetch(`${BASE_URL}/${id}`, {
            method: "DELETE"
        });
        const data = await res.json();
        if (!res.ok) {
            return data.error || "Error al eliminar cliente";
        }
        return data.message || "Elemento eliminado";
    } catch (error) {
        return error instanceof Error ? error.message : "Error al conectar con el servidor.";
    }
}
