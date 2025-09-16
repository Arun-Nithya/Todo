import { Router } from "express";
import { TaskController } from "../controllers/task.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import { permissionMiddleware } from "../middlewares/permission.middleware";
import { roleMiddleware } from "../middlewares/role.middleware";

const router = Router();
const taskController = new TaskController();

router.post(
  "/",
  authMiddleware,
  permissionMiddleware("canEditTask"),
  (req, res) => taskController.create(req, res)
);

// route to get all tasks with pagination
router.get(
  "/list",
  authMiddleware,
  roleMiddleware("admin"),
  permissionMiddleware("canViewRole"),
  (req, res) => taskController.getAll(req, res)
);

router.get(
  "/",
  authMiddleware,
  permissionMiddleware("canViewTask"),
  (req, res) => taskController.getMyTasks(req, res)
);

router.get("/:id", authMiddleware, (req, res) =>
  taskController.getTask(req, res)
);

router.put(
  "/:id",
  authMiddleware,
  permissionMiddleware("canEditTask"),
  (req, res) => taskController.update(req, res)
);

router.delete(
  "/:id",
  authMiddleware,
  permissionMiddleware("canDeleteTask"),
  (req, res) => taskController.delete(req, res)
);

export default router;
