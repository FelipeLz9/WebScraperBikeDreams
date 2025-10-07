import { Elysia } from "elysia";
import { eventsRoutes } from "./routes/events";
import { newsRoutes } from "./routes/news";

const app = new Elysia()
    .use(eventsRoutes) 
    .use(newsRoutes)
    .get("/", () => ({
        status: "ok",
        message: "API de USABMX funcionando 🚴‍♂️"
    }));

// Con Bun simplemente usamos listen
app.listen(4000);

console.log(`🚀 Servidor corriendo en http://localhost:4000`);
