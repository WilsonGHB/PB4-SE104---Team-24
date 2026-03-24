// NOTE: These modules have to be loaded in a particular order
import "@hboictcloud/metadata";
import "./metadata.generated";

// Import all required modules
import cookieParser from "cookie-parser";
import cors from "cors";
import { config } from "dotenv";
import express, { Express } from "express";

// Create an Express application
export const app: Express = express();

// Load the .env files
config({ quiet: true });
config({ path: ".env.local", override: true, quiet: true });

// Enable CORS headers
app.use(cors({
    credentials: true,
    origin(requestOrigin, callback) {
        callback(null, requestOrigin);
    },
}));

// Enable JSON-body support for requests
app.use(express.json());

// Enable cookie support for requests
app.use(cookieParser());

// Start the Express application by listening for connections on the configured port
const port: number = (process.env.PORT || 8080) as number;

app.listen(port, async () => {
    // NOTE: Because of hoisting, we have to manually import routes after everything is initialized
    const router: express.Router = (await import("./routes")).router;

    // Forward all requests to the router for further handling
    app.use("/", router);

    console.log(`API is running on http://localhost:${port}`);
});
