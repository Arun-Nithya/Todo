import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";
import { permissionMiddleware } from "../middlewares/permission.middleware";
const router = Router();
const userController = new UserController();

router.post(
  "/register",
  // roleMiddleware("admin"),
  // permissionMiddleware("canEditRole"),
  (req, res) => userController.create(req, res)
);

router.get("/", authMiddleware, roleMiddleware("admin"), (req, res) =>
  userController.getAll(req, res)
);

router.get("/:id", authMiddleware, (req, res) =>
  userController.getById(req, res)
);

router.put("/:id", authMiddleware, (req, res) =>
  userController.update(req, res)
);

router.delete("/:id", authMiddleware, roleMiddleware("admin"), (req, res) =>
  userController.delete(req, res)
);

export default router;
