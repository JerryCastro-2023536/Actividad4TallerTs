import * as http from "http";
import { actualizarProducto, agregarProducto, buscarProducto, eliminarProducto, listarProductos } from "../service/productoservice";
import { actualizarCliente, agregarClientes, buscarCliente, eliminarCliente, listarClientes } from "../service/clienteservice";
import * as clienteVal from "../validators/clienteValidator";
import * as productoVal from "../validators/productoValidator";

export async function routerProducto(req : http.IncomingMessage, res : http.ServerResponse): Promise<boolean>{
    if (res.writableEnded) return true;

    const partes = req.url?.split("/");

    if(req.url === "/productos" && req.method === "GET"){
        res.writeHead(200, {
            "Content-Type":"application/json"
        });

        res.end(JSON.stringify(await listarProductos()));

        return true;
    }else if(req.url === "/productos" && req.method === "POST"){
        let body = "";

        req.on("data",(chunk) =>{
            body += chunk;
        });

        req.on("end", async () =>{
            try {
                const p = JSON.parse(body);

                if (typeof p !== "object" || p === null) {
                    throw new Error("JSON inválido.");
                }

                const vId = productoVal.validateId(p.id);
                const vNombre = productoVal.validateNombre(p.nombre);
                const vPrecio = productoVal.validatePrecio(p.precio);
                const vStock = productoVal.validateStock(p.stock);
                const vCategoria = productoVal.validateCategoria(p.categoria);
                const vDescuento = productoVal.validateDescuento(p.descuento);
                const vEstado = productoVal.validateEstado(p.estado);

                const errors = [vId, vNombre, vPrecio, vStock, vCategoria, vDescuento, vEstado]
                    .filter(v => !v.valid)
                    .map(v => v.error);

                if (errors.length > 0) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ error: errors.join(" ") }));
                    return;
                }

                const result = await agregarProducto(
                    vId.value!,
                    vNombre.value!,
                    vPrecio.value!,
                    vStock.value!,
                    vCategoria.value!,
                    vEstado.value!,
                    vDescuento.value!,
                );

                if (typeof result === "string") {
                    res.writeHead(400, {
                        "Content-Type": "application/json"
                    });
                    res.end(JSON.stringify({ error: result }));
                    return;
                }

                res.writeHead(201, {
                    "Content-Type": "application/json"
                });
                res.end(JSON.stringify(result));
            } catch (error) {
                res.writeHead(400, {
                    "Content-Type": "application/json"
                });
                res.end(JSON.stringify({ error: error instanceof Error ? error.message : "JSON inválido o campos incompletos." }));
            }
        });

        return true;

    }else if(partes?.length === 3 && partes[1] === "productos" && req.method === "GET"){
        const id = Number(partes[2]);

        const p = await buscarProducto(id);

        if(!p){

            res.writeHead(404, {
                "Content-Type": "application/json"
            });

            res.end(JSON.stringify({ error : "EL id no existe"}));

            return true;
        }

        res.writeHead(200,{
            "Content-Type":"application/json"
        });

        res.end(JSON.stringify(p));

        return true;


    }else if(partes?.length === 3 && partes[1] === "productos" && req.method === "PUT"){
        const id = Number(partes[2]);
        let body = "";

        req.on("data", (chunk) =>{
            body += chunk;
        });

        req.on("end", async () =>{
            try {
                const p = JSON.parse(body);

                if (typeof p !== "object" || p === null) {
                    throw new Error("JSON inválido.");
                }

                const vNombre = productoVal.validateNombre(p.nombre);
                const vPrecio = productoVal.validatePrecio(p.precio);
                const vStock = productoVal.validateStock(p.stock);
                const vCategoria = productoVal.validateCategoria(p.categoria);
                const vDescuento = productoVal.validateDescuento(p.descuento);
                const vEstado = productoVal.validateEstado(p.estado);

                const errors = [vNombre, vPrecio, vStock, vCategoria, vDescuento, vEstado]
                    .filter(v => !v.valid)
                    .map(v => v.error);

                if (errors.length > 0) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ error: errors.join(" ") }));
                    return;
                }

                const result = await actualizarProducto(
                    id,
                    vNombre.value!,
                    vPrecio.value!,
                    vStock.value!,
                    vCategoria.value!,
                    vEstado.value!,
                    vDescuento.value!
                );

                if (result !== "Producto actualizado correctamente.") {
                    res.writeHead(result === "El producto no existe para actualizar." ? 404 : 400, {
                        "Content-Type": "application/json"
                    });
                    res.end(JSON.stringify({ error: result }));
                    return;
                }

                res.writeHead(200, {
                    "Content-Type": "application/json"
                });
                res.end(JSON.stringify({ message: result }));
            } catch (error) {
                res.writeHead(400, {
                    "Content-Type": "application/json"
                });
                res.end(JSON.stringify({ error: error instanceof Error ? error.message : "JSON inválido o campos incompletos." }));
            }
        });
        

        return true;

    }else if(partes?.length === 3 && partes[1] === "productos" && req.method === "DELETE"){

        const id = Number(partes[2]);

        const result = await eliminarProducto(id);

        if (result === "Producto no encontrado.") {
            res.writeHead(404, {
                "Content-Type": "application/json"
            });
            res.end(JSON.stringify({ error: result }));
            return true;
        }

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({ message: result }));

        return true;
    }

    return false;
}


export async function routerCliente(req : http.IncomingMessage, res : http.ServerResponse): Promise<boolean>{
    if (res.writableEnded) return true;

    const partes = req.url?.split("/");

    if(req.url === "/clientes" && req.method === "GET"){
        res.writeHead(200, {
            "Content-Type":"application/json"
        });

        res.end(JSON.stringify(await listarClientes()));

        return true;
    }else if(req.url === "/clientes" && req.method === "POST"){
        let body = "";

        req.on("data",(chunk) =>{
            body += chunk;
        });

        req.on("end", async () =>{
            try {
                const p = JSON.parse(body);

                if (typeof p !== "object" || p === null) {
                    throw new Error("JSON inválido.");
                }

                const vId = clienteVal.validateId(p.id);
                const vNombre = clienteVal.validateNombre(p.nombre);
                const vEdad = clienteVal.validateEdad(p.edad);
                const vDpi = clienteVal.validateDpi(p.dpi);
                const vCorreo = clienteVal.validateCorreo(p.correo);
                const vTelefono = clienteVal.validateTelefono(p.telefono);
                const vTipo = clienteVal.validateTipo(p.tipo);
                const vEstado = clienteVal.validateEstado(p.estado);

                const errors = [vId, vNombre, vEdad, vDpi, vCorreo, vTelefono, vTipo, vEstado]
                    .filter(v => !v.valid)
                    .map(v => v.error);

                if (errors.length > 0) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ error: errors.join(" ") }));
                    return;
                }

                const result = await agregarClientes(
                    vId.value!,
                    vNombre.value!,
                    vEdad.value!,
                    vDpi.value!,
                    vCorreo.value!,
                    vTelefono.value!,
                    vTipo.value!,
                    vEstado.value!,
                );

                if (result !== "Se ha agregado correctamente") {
                    res.writeHead(400, {
                        "Content-Type": "application/json"
                    });
                    res.end(JSON.stringify({ error: result }));
                    return;
                }

                res.writeHead(201, {
                    "Content-Type": "application/json"
                });
                res.end(JSON.stringify({ message: result }));
            } catch (error) {
                res.writeHead(400, {
                    "Content-Type": "application/json"
                });
                res.end(JSON.stringify({ error: error instanceof Error ? error.message : "JSON inválido o campos incompletos." }));
            }
        });

        return true;

    }else if(partes?.length === 3 && partes[1] === "clientes" && req.method === "GET"){
        const id = Number(partes[2]);

        const c = await buscarCliente(id);

        if(!c){
            res.writeHead(404, {
                "Content-Type": "application/json"
            });
            res.end(JSON.stringify({ error : "El id no existe"}));
            return true;
        }

        res.writeHead(200,{
            "Content-Type":"application/json"
        });

        res.end(JSON.stringify(c));

        return true;

    }else if(partes?.length === 3 && partes[1] === "clientes" && req.method === "PUT"){
        const id = Number(partes[2]);
        let body = "";

        req.on("data", (chunk) =>{
            body += chunk;
        });

        req.on("end", async () =>{
            try {
                const p = JSON.parse(body);

                if (typeof p !== "object" || p === null) {
                    throw new Error("JSON inválido.");
                }

                const vNombre = clienteVal.validateNombre(p.nombre);
                const vEdad = clienteVal.validateEdad(p.edad);
                const vDpi = clienteVal.validateDpi(p.dpi);
                const vCorreo = clienteVal.validateCorreo(p.correo);
                const vTelefono = clienteVal.validateTelefono(p.telefono);
                const vTipo = clienteVal.validateTipo(p.tipo);
                const vEstado = clienteVal.validateEstado(p.estado);

                const errors = [vNombre, vEdad, vDpi, vCorreo, vTelefono, vTipo, vEstado]
                    .filter(v => !v.valid)
                    .map(v => v.error);

                if (errors.length > 0) {
                    res.writeHead(400, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ error: errors.join(" ") }));
                    return;
                }

                const result = await actualizarCliente(
                    id,
                    vNombre.value!,
                    vEdad.value!,
                    vDpi.value!,
                    vCorreo.value!,
                    vTelefono.value!,
                    vTipo.value!,
                    vEstado.value!
                );

                if (result !== "Se ha actualizado correctamente") {
                    res.writeHead(400, {
                        "Content-Type": "application/json"
                    });
                    res.end(JSON.stringify({ error: result }));
                    return;
                }

                res.writeHead(200,{
                    "Content-Type":"application/json"
                });

                res.end(JSON.stringify({ message: result }));
            } catch (error) {
                res.writeHead(400, {
                    "Content-Type": "application/json"
                });
                res.end(JSON.stringify({ error: error instanceof Error ? error.message : "JSON inválido o campos incompletos." }));
            }
        });
        
        return true;

    }else if(partes?.length === 3 && partes[1] === "clientes" && req.method === "DELETE"){
        const id = Number(partes[2]);

        const result = await eliminarCliente(id);

        if (result !== "Elemento eliminado") {
            res.writeHead(404, {
                "Content-Type": "application/json"
            });
            res.end(JSON.stringify({ error: result }));
            return true;
        }

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({ message: result }));

        return true;
    }

    return false;
}
