import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import metadataRoute from "./routes/metadata.js";
import downloadRoute from "./routes/download.js";

dotenv.config();

const app = express();

/* PATH FIX */

const __filename =
    fileURLToPath(
        import.meta.url
    );

const __dirname =
    path.dirname(
        __filename
    );

/* CONFIG */

const PORT =
    process.env.PORT || 5000;

/* MIDDLEWARE */

app.use(cors());

app.use(
    express.json({
        limit: "10mb"
    })
);

/* API ROUTES */

app.use(
    "/api",
    metadataRoute
);

app.use(
    "/api",
    downloadRoute
);

/* STATIC FILES */

app.use(
    express.static(
        path.join(
            __dirname,
            "../"
        )
    )
);

/* HOME PAGE */

app.get(
    "/",
    (req, res) => {

        res.sendFile(
            path.join(
                __dirname,
                "../index.html"
            )
        );

    }
);

/* 404 PAGE */

app.use(
    (req, res) => {

        res.status(404).send(
            "404 - Page Not Found"
        );

    }
);

/* START SERVER */

app.listen(
    PORT,
    () => {

        console.log(
            `🚀 Server running on port ${PORT}`
        );

    }
); 