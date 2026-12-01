
import dotenv from "dotenv";
import AppDataSource from "./config/data-source.js";
import createApp from "./app.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

AppDataSource.initialize()
    .then(() => {

        console.log("Database connected successfully");

        const app = createApp(AppDataSource);

        app.listen(PORT, () => {
            console.log(`Running on port ${PORT}`);
        });

    })
    .catch((error) => {
        console.log("Database connection failed:", error);
    });
