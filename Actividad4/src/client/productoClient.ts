import type { producto } from "../models/producto.js";

const BASE_URL = "http://localhost:3000/productos";

export async function listarProductos(): Promise<producto[]> {
    try {
        const res = await fetch(BASE_URL);
        if (!res.ok) {
            throw new Error(`Error al obtener productos: ${res.statusText}`);
        }
        return await res.json() as producto[];
    } catch (error) {
        console.error(error);
        return [];
    }
}

export async function buscarProducto(id: number): Promise<producto | undefined> {
    try {
        const res = await fetch(`${BASE_URL}/${id}`);
        if (res.status === 404) {
            return undefined;
        }
        if (!res.ok) {
            throw new Error(`Error al buscar producto: ${res.statusText}`);
        }
        return await res.json() as producto;
    } catch (error) {
        console.error(error);
        return undefined;
    }
}

export async function agregarProducto(
    id: number,
    nombre: string,
    precio: number,
    stock: number,
    categoria: number,
    estado: number,
    descuento: number
): Promise<any> {
    try {
        const res = await fetch(BASE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ id, nombre, precio, stock, categoria, estado, descuento })
        });
        const data = await res.json();
        if (!res.ok) {
            return data.error || "Error al agregar producto";
        }
        return data;
    } catch (error) {
        return error instanceof Error ? error.message : "Error al conectar con el servidor.";
    }
}

export async function actualizarProducto(
    id: number,
    nombre: string,
    precio: number,
    stock: number,
    categoria: number,
    estado: number,
    descuento: number
): Promise<string> {
    try {
        const res = await fetch(`${BASE_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ nombre, precio, stock, categoria, estado, descuento })
        });
        const data = await res.json();
        if (!res.ok) {
            return data.error || "Error al actualizar producto";
        }
        return typeof data === "string" ? data : (data.message || "Producto actualizado correctamente.");
    } catch (error) {
        return error instanceof Error ? error.message : "Error al conectar con el servidor.";
    }
}

export async function eliminarProducto(id: number): Promise<string> {
    try {
        const res = await fetch(`${BASE_URL}/${id}`, {
            method: "DELETE"
        });
        const data = await res.json();
        if (!res.ok) {
            return data.error || "Error al eliminar producto";
        }
        return data.message || "Producto eliminado correctamente.";
    } catch (error) {
        return error instanceof Error ? error.message : "Error al conectar con el servidor.";
    }
}

export async function CalcularIVA(id: number): Promise<void> {
    const producto = await buscarProducto(id);

    if (!producto) {
        console.log("Producto no encontrado");
        return;
    }

    const subtotal = producto.precio;
    const descuento = producto.descuento / 100;
    const IVA = 0.12;
    const total = subtotal + IVA * subtotal - subtotal * descuento;

    console.log("|------ RESUMEN DEL PRODUCTO --------|");
    console.log("ID: " + producto.id);
    console.log("Nombre: " + producto.nombre);
    console.log("SubTotal: " + subtotal);
    console.log("IVA aplicado: " + IVA * 100 + "%");
    console.log("Descuento aplicado: " + producto.descuento + "%");
    console.log("Total: " + total);
    console.log("|------------------------------------|");
}
