import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "../entities/user.entity";
import { Role } from "../entities/role.entity";
import { Task } from "../entities/task.entity";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "arun@9655", // Change as user user name and password
  database: "todo_db1",
  synchronize: true,
  logging: false,
  entities: [User, Role, Task],
  migrations: [],
  subscribers: [],
});
