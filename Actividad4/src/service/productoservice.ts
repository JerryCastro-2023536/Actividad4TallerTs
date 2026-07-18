import type { producto } from "../models/producto.js";
import type { Categoria } from "../enum/categoria.js";
import type { Estado } from "../enum/estado.js";
import { readProductos } from "../utils/Read.js";
import { writeProducto } from "../utils/Write.js";

const categorias: Categoria[] = ["hogar", "comida", "electronico", "otro"];

export async function listarProductos(): Promise<producto[]> {
    return await readProductos();
}

export async function buscarProducto(id: number): Promise<producto | undefined> {
    const productos = await readProductos();
    return productos.find(p => p.id === id);
}

export async function agregarProducto(
    id: number,
    nombre: string,
    precio: number,
    stock: number,
    categoria: number | Categoria,
    estado: number | Estado,
    descuento: number
) {
    if (!Number.isInteger(id) || id <= 0) {
        return "ID inválido.";
    }

    if (!nombre || !nombre.trim()) {
        return "Nombre inválido.";
    }

    if (!Number.isFinite(precio) || precio < 0) {
        return "Precio inválido.";
    }

    if (!Number.isInteger(stock) || stock < 0) {
        return "Stock inválido.";
    }

    if (!Number.isFinite(descuento) || descuento < 0 || descuento > 100) {
        return "Descuento debe estar entre 0 y 100.";
    }

    const productos = await readProductos();

    if (productos.some(p => p.id === id)) {
        return "Ya existe un producto con ese ID.";
    }

    const cat: Categoria = typeof categoria === "number"
        ? categorias[categoria - 1] ?? "otro"
        : categorias.includes(categoria) ? categoria : "otro";

    const est: Estado = typeof estado === "number"
        ? estado === 2 ? "inactivo" : "activo"
        : estado === "inactivo" ? "inactivo" : "activo";

    const nuevoProducto: producto = {
        id,
        nombre,
        precio,
        stock,
        categoria: cat,
        estado: est,
        fecha_registro: new Date().toLocaleDateString(),
        descuento,
    };

    productos.push(nuevoProducto);
    await writeProducto(productos);
    return nuevoProducto;
}

export async function actualizarProducto(
    id: number,
    nombre: string,
    precio: number,
    stock: number,
    categoria: number | Categoria,
    estado: number | Estado,
    descuento: number
) {
    const productos = await readProductos();
    const indice = productos.findIndex(p => p.id === id);

    if (indice === -1) {
        return "El producto no existe para actualizar.";
    }

    if (descuento < 0 || descuento > 100) {
        return "Descuento debe estar entre 0 y 100.";
    }

    const cat: Categoria = typeof categoria === "number"
        ? categorias[categoria - 1] ?? "otro"
        : categorias.includes(categoria) ? categoria : "otro";

    const est: Estado = typeof estado === "number"
        ? estado === 2 ? "inactivo" : "activo"
        : estado === "inactivo" ? "inactivo" : "activo";

    productos[indice] = {
        ...productos[indice],
        nombre,
        precio,
        stock,
        categoria: cat,
        estado: est,
        descuento,
    };

    await writeProducto(productos);
    return "Producto actualizado correctamente.";
}

export async function eliminarProducto(id: number) {
    const productos = await readProductos();
    const indice = productos.findIndex(p => p.id === id);

    if (indice !== -1) {
        productos.splice(indice, 1);
        await writeProducto(productos);
        return "Producto eliminado correctamente.";
    }

    return "Producto no encontrado.";
}

export async function CalcularIVA(id: number) {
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
