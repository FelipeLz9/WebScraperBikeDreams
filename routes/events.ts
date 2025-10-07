import { Elysia } from "elysia";
import { readJSON } from "../utils/filereader";

function filterEventsByDate(events: any[]) {
    const now = new Date();

    const upcoming = events.filter(e => new Date(e.start_date) >= now);
    const past = events.filter(e => new Date(e.end_date) < now);

    return { upcoming, past };
}

export const eventsRoutes = (app: Elysia) =>
    app.group("/events", app => {
        // Todos los eventos
        app.get("/", () => {
            const events = readJSON("events_usabmx.json");
            return { total: events.length, events };
        });

        // Eventos futuros
        app.get("/upcoming", () => {
            const events = readJSON("events_usabmx.json");
            const { upcoming } = filterEventsByDate(events);
            return { total: upcoming.length, events: upcoming };
        });

        // Eventos pasados
        app.get("/past", () => {
            const events = readJSON("events_usabmx.json");
            const { past } = filterEventsByDate(events);
            return { total: past.length, events: past };
        });

        return app;
    });
