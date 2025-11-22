import { DataSource } from "typeorm";
import { getEntities } from "./entities-list";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.POSTGRESQL_DB_HOST || process.env.DB_HOST || "localhost",
  port: +(process.env.POSTGRESQL_DB_PORT || process.env.DB_PORT || 5432),
  username: process.env.POSTGRESQL_DB_USERNAME || process.env.DB_USERNAME || "aragon_user",
  password: process.env.POSTGRESQL_DB_PASSWORD || process.env.DB_PASSWORD || "aragon_password",
  database: process.env.POSTGRESQL_DB_NAME || process.env.DB_DATABASE || "aragon_db",
  entities: getEntities(),
  migrations: [`src/database/migrations/${process.env.NODE_ENV_DATA || "local"}/*.ts`],
});

