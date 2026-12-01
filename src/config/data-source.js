import "reflect-metadata";
import {DataSource} from "typeorm";
import dotenv from "dotenv";
import User from  "../entities/user.js";
import Result from "../entities/Result.js"; 
import { item } from "../entities/item.js";
dotenv.config();
const AppDataSource=new DataSource({
    type:"postgres",
    host:process.env.DB_HOST,
    port:Number(process.env.DB_PORT),
    username:process.env.DB_USERNAME,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_DATABASE,
    synchronize:true,
    logging:true,
    entities:[User,Result,item],
    migrations:["src/migrations/*.js"],
    migrationsTableName:"migrations"
});
export default AppDataSource;