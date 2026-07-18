import { agregarProducto, listarProductos, actualizarProducto, eliminarProducto, buscarProducto, CalcularIVA } from "../client/productoClient";
import { rl, clearConsole, esperarTecla } from "../utils/readline";
import * as productoVal from "../validators/productoValidator";

export async function menuProducto() {
    while (true) {
        clearConsole();
        console.log("|-------- GESTIÓN DE PRODUCTOS ----------|");
        console.log("1. Listar Productos");
        console.log("2. Agregar Producto");
        console.log("3. Actualizar Producto");
        console.log("4. Buscar Producto");
        console.log("5. Eliminar Producto");
        console.log("6. Total del Producto");
        console.log("0. Volver al Menú Principal");
        console.log("|----------------------------------------|");

        let opcion = await rl.question("Selecciona una opcion: ");

        switch (opcion.trim()) {
            case "1":
                clearConsole();
                console.log("|-------- LISTA DE PRODUCTOS ----------|");
                console.log(await listarProductos());
                await esperarTecla();
                break;
            case "2":
                clearConsole();
                await agregarDatos();
                await esperarTecla();
                break;
            case "3":
                clearConsole();
                await actualizarDatos();
                await esperarTecla();
                break;
            case "4":
                clearConsole();
                console.log("|---- Buscar -----|");
                const idBuscar = await rl.question("Ingrese el ID que busca: ");
                console.log(await buscarProducto(Number(idBuscar)));
                await esperarTecla();
                break;
            case "5":
                clearConsole();
                console.log("|---- Eliminar -----|");
                const idEliminar = await rl.question("Ingrese el ID que va eliminar: ");
                console.log(await eliminarProducto(Number(idEliminar)));
                await esperarTecla();
                break;
            case "6":
                clearConsole();
                const idIVA = await rl.question("Ingrese el ID del producto: ");
                await CalcularIVA(Number(idIVA));
                await esperarTecla();
                break;
            case "0":
                return;
            default:
                console.log("Opción no válida.");
                await esperarTecla();
                break;
        }
    }
}

async function agregarDatos() {
    console.log("|---- Registro de Producto ----|");

    let id: number;
    while (true) {
        const res = await rl.question("ID del producto: ");
        const v = productoVal.validateId(res);
        if (v.valid) {
            id = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let nombre: string;
    while (true) {
        const res = await rl.question("Nombre: ");
        const v = productoVal.validateNombre(res);
        if (v.valid) {
            nombre = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let precio: number;
    while (true) {
        const res = await rl.question("Precio: ");
        const v = productoVal.validatePrecio(res);
        if (v.valid) {
            precio = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let stock: number;
    while (true) {
        const res = await rl.question("Stock: ");
        const v = productoVal.validateStock(res);
        if (v.valid) {
            stock = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let categoria: number;
    while (true) {
        const res = await rl.question("Categoría (1: Hogar, 2: Comida, 3: Electrónico, 4: Otro): ");
        const v = productoVal.validateCategoria(res);
        if (v.valid) {
            categoria = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let descuento: number;
    while (true) {
        const res = await rl.question("Descuento (0-100): ");
        const v = productoVal.validateDescuento(res);
        if (v.valid) {
            descuento = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let estado: number;
    while (true) {
        const res = await rl.question("Estado (1: Activo, 2: Inactivo): ");
        const v = productoVal.validateEstado(res);
        if (v.valid) {
            estado = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }
    
    const mensaje = await agregarProducto(
        id,
        nombre,
        precio,
        stock,
        categoria,
        estado,
        descuento,
    );
    console.log(mensaje);
}

async function actualizarDatos(){
    console.log("|---- Actualizar Producto ----|");

    let id: number;
    while (true) {
        const res = await rl.question("ID del producto a actualizar: ");
        const v = productoVal.validateId(res);
        if (v.valid) {
            id = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let nombre: string;
    while (true) {
        const res = await rl.question("Nuevo Nombre: ");
        const v = productoVal.validateNombre(res);
        if (v.valid) {
            nombre = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let precio: number;
    while (true) {
        const res = await rl.question("Nuevo Precio: ");
        const v = productoVal.validatePrecio(res);
        if (v.valid) {
            precio = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let stock: number;
    while (true) {
        const res = await rl.question("Nuevo Stock: ");
        const v = productoVal.validateStock(res);
        if (v.valid) {
            stock = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let categoria: number;
    while (true) {
        const res = await rl.question("Nueva Categoría (1: Hogar, 2: Comida, 3: Electrónico, 4: Otro): ");
        const v = productoVal.validateCategoria(res);
        if (v.valid) {
            categoria = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let descuento: number;
    while (true) {
        const res = await rl.question("Descuento (0-100): ");
        const v = productoVal.validateDescuento(res);
        if (v.valid) {
            descuento = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let estado: number;
    while (true) {
        const res = await rl.question("Estado (1: Activo, 2: Inactivo): ");
        const v = productoVal.validateEstado(res);
        if (v.valid) {
            estado = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    const mensaje = await actualizarProducto(
        id,
        nombre,
        precio,
        stock,
        categoria,
        estado,
        descuento,
    );
    console.log(mensaje);
}
