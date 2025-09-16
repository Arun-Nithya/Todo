import app from "./app";
import { AppDataSource } from "./config/db";
import { Role } from "./entities/role.entity";

AppDataSource.initialize()
  .then(async () => {
    console.log("Database connected");

    // Ensure default roles exist
    const roleRepo = AppDataSource.getRepository(Role);

    const defaultRoles = [
      {
        name: "admin",
        // Task permissions
        canViewTask: true,
        canEditTask: true,
        canDeleteTask: true,

        // Role management permissions
        canViewRole: true,
        canEditRole: true,
        canDeleteRole: true,
      },
      {
        name: "user",
        // Task permissions
        canViewTask: true,
        canEditTask: true,
        canDeleteTask: true,

        // Role management permissions
        canViewRole: false,
        canEditRole: false,
        canDeleteRole: false,
      },
    ];

    for (const roleData of defaultRoles) {
      const existingRole = await roleRepo.findOne({
        where: { name: roleData.name },
      });
      if (!existingRole) {
        const role = roleRepo.create(roleData);
        await roleRepo.save(role);
        console.log(`Role '${role.name}' created`);
      }
    }

    // --- Start server ---
    app.listen(3000, () =>
      console.log("Server running at http://localhost:3000")
    );
  })
  .catch((err) => console.error("DB connection error:", err));
