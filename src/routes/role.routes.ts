import { Router } from "express";
import { RoleController } from "../controllers/role.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";
import { permissionMiddleware } from "../middlewares/permission.middleware";

const router = Router();
const roleController = new RoleController();

// Only admin can manage roles
router.post(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  permissionMiddleware("canEditRole"),
  (req, res) => roleController.create(req, res)
);

router.get(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  permissionMiddleware("canViewRole"),
  (req, res) => roleController.getAll(req, res)
);

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  permissionMiddleware("canViewRole"),
  (req, res) => roleController.getById(req, res)
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  permissionMiddleware("canEditRole"),
  (req, res) => roleController.update(req, res)
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  permissionMiddleware("canDeleteRole"),
  (req, res) => roleController.delete(req, res)
);

export default router;
