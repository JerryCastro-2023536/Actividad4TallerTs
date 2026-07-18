import { menu } from "./menu/menu";
import * as http from "http"
import { routerCliente, routerProducto } from "./api/router";

const PORT = 3000

const server = http.createServer(async (req, res) => {
    try {
        const handledCliente = await routerCliente(req, res);
        if (handledCliente) return;

        const handledProducto = await routerProducto(req, res);
        if (handledProducto) return;

        res.writeHead(404, {
            "Content-Type": "application/json"
        });
        res.end(JSON.stringify({ error: "No se encontro la ruta" }));
    } catch (error) {
        res.writeHead(500, {
            "Content-Type": "application/json"
        });
        res.end(JSON.stringify({ error: error instanceof Error ? error.message : "Error interno del servidor" }));
    }
});

server.listen(PORT, () =>{
    console.log("---------------------------------------------");
    console.log("Servidor iniciado en: http://localhost:" + PORT);
    console.log("---------------------------------------------");
    setTimeout(() =>{
        menu();
    }, 5000)
    
});


