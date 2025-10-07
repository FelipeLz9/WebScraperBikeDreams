import { Elysia } from "elysia";
import { readJSON } from "../utils/filereader";

export const newsRoutes = (app: Elysia) =>
    app.group("/news", app => {
        // Todas las noticias
        app.get("/", () => {
            const news = readJSON("usabmx_news.json");
            return { total: news.length, news };
        });

        // Noticia por ID
        app.get("/id/:id", ({ params }) => {
            const news = readJSON("usabmx_news.json");
            const item = news.find((n: any) => n.id == params.id);
            return item || { error: "Noticia no encontrada" };
        });

        return app;
    });
