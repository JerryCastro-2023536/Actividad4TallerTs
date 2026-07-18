import { agregarClientes, listarClientes, actualizarCliente, eliminarCliente, buscarCliente } from "../client/clienteClient";
import { rl, clearConsole, esperarTecla } from "../utils/readline";
import * as clienteVal from "../validators/clienteValidator";

export async function menuCliente() {
    while (true) {
        clearConsole();
        console.log("|-------- GESTIÓN DE CLIENTES ----------|");
        console.log("1. Listar Clientes");
        console.log("2. Agregar Cliente");
        console.log("3. Actualizar Cliente");
        console.log("4. Buscar Cliente");
        console.log("5. Eliminar Cliente");
        console.log("0. Volver al Menú Principal");
        console.log("|---------------------------------------|");

        let opcion = await rl.question("Selecciona una opcion: ");
        switch (opcion.trim()) {
            case "1":
                clearConsole();
                console.log("|-------- LISTA DE CLIENTES ----------|");
                console.log(await listarClientes());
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
                const idBuscar = await rl.question("Ingrese el ID para buscar: ");
                console.log(await buscarCliente(Number(idBuscar)));
                await esperarTecla();
                break;
            case "5":
                clearConsole();
                console.log("|---- Eliminar -----|");
                const idEliminar = await rl.question("Ingrese el ID para eliminar: ");
                console.log(await eliminarCliente(Number(idEliminar)));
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
    console.log("|---- Registro ----|");

    let id: number;
    while (true) {
        const res = await rl.question("ID del cliente: ");
        const v = clienteVal.validateId(res);
        if (v.valid) {
            id = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let nombre: string;
    while (true) {
        const res = await rl.question("Nombre: ");
        const v = clienteVal.validateNombre(res);
        if (v.valid) {
            nombre = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let edad: number;
    while (true) {
        const res = await rl.question("Edad: ");
        const v = clienteVal.validateEdad(res);
        if (v.valid) {
            edad = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let dpi: number;
    while (true) {
        const res = await rl.question("DPI: ");
        const v = clienteVal.validateDpi(res);
        if (v.valid) {
            dpi = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let correo: string;
    while (true) {
        const res = await rl.question("Correo: ");
        const v = clienteVal.validateCorreo(res);
        if (v.valid) {
            correo = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let telefono: number;
    while (true) {
        const res = await rl.question("Telefono: ");
        const v = clienteVal.validateTelefono(res);
        if (v.valid) {
            telefono = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let tipo: number;
    while (true) {
        const res = await rl.question("Tipo (1: Inicial, 2: Frecuente, 3: Fiel): ");
        const v = clienteVal.validateTipo(res);
        if (v.valid) {
            tipo = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let estado: number;
    while (true) {
        const res = await rl.question("Estado (1: Activo, 2: Inactivo): ");
        const v = clienteVal.validateEstado(res);
        if (v.valid) {
            estado = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    const mensaje = await agregarClientes(
        id,
        nombre,
        edad,
        dpi,
        correo,
        telefono,
        tipo,
        estado,
    );
    console.log(mensaje);
}

async function actualizarDatos() {
    console.log("|---- Actualizar ----|");

    let id: number;
    while (true) {
        const res = await rl.question("ID del cliente: ");
        const v = clienteVal.validateId(res);
        if (v.valid) {
            id = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let nombre: string;
    while (true) {
        const res = await rl.question("Nombre: ");
        const v = clienteVal.validateNombre(res);
        if (v.valid) {
            nombre = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let edad: number;
    while (true) {
        const res = await rl.question("Edad: ");
        const v = clienteVal.validateEdad(res);
        if (v.valid) {
            edad = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let dpi: number;
    while (true) {
        const res = await rl.question("DPI: ");
        const v = clienteVal.validateDpi(res);
        if (v.valid) {
            dpi = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let correo: string;
    while (true) {
        const res = await rl.question("Correo: ");
        const v = clienteVal.validateCorreo(res);
        if (v.valid) {
            correo = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let telefono: number;
    while (true) {
        const res = await rl.question("Telefono: ");
        const v = clienteVal.validateTelefono(res);
        if (v.valid) {
            telefono = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let tipo: number;
    while (true) {
        const res = await rl.question("Tipo (1: Inicial, 2: Frecuente, 3: Fiel): ");
        const v = clienteVal.validateTipo(res);
        if (v.valid) {
            tipo = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    let estado: number;
    while (true) {
        const res = await rl.question("Estado (1: Activo, 2: Inactivo): ");
        const v = clienteVal.validateEstado(res);
        if (v.valid) {
            estado = v.value!;
            break;
        }
        console.log(`Error: ${v.error} Por favor, intente de nuevo.`);
    }

    const mensaje = await actualizarCliente(
        id,
        nombre,
        edad,
        dpi,
        correo,
        telefono,
        tipo,
        estado,
    );
    console.log(mensaje);
}
