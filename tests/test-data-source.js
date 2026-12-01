
import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import User from "../src/entities/user.js";

dotenv.config({ path: ".env.test" });

const TestDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    synchronize: true,
    logging: false,
    entities: [User]
});

export default TestDataSource;
