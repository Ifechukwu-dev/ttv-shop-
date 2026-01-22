import "reflect-metadata";
import { DataSource } from "typeorm";
import { Product } from "./entity/Product";

const AppDataSource = new DataSource({
  type: "better-sqlite3",
  database: "database.sqlite",
  synchronize: true,
  logging: false,
  entities: [Product],
  migrations: [],
  subscribers: [],
});

export default AppDataSource;
export { AppDataSource };
