import { Request, Response } from "express";
import { validate } from "class-validator";
import { AppDataSource } from "../config/db";
import { Task } from "../entities/task.entity";
import { User } from "../entities/user.entity";
import { CreateTaskDto, UpdateTaskDto } from "../dtos/task.dto";

export class TaskController {
  private taskRepo = AppDataSource.getRepository(Task);
  private userRepo = AppDataSource.getRepository(User);

  // Create Task
  async create(req: Request, res: Response) {
    const dto = Object.assign(new CreateTaskDto(), req.body);
    const errors = await validate(dto);
    if (errors.length > 0) return res.status(400).json(errors);

    const userId = (req as any).user.id;
    const user = await this.userRepo.findOne({ where: { id: userId } });
    if (!user) return res.status(404).json({ message: "User not found" });

    const task = this.taskRepo.create({ ...dto, user });
    await this.taskRepo.save(task);

    return res.json(task);
  }

  // Get my tasks
  async getMyTasks(req: Request, res: Response) {
    const userId = (req as any).user.id;
    const tasks = await this.taskRepo.find({
      where: { user: { id: userId } },
      order: { id: "DESC" },
    });
    return res.json(tasks);
  }

  // get all tasks with pagination
  async getAll(req: Request, res: Response) {
    console.log("Fetching all tasks with pagination");
    try {
      const page = req.query.page ? Number(req.query.page) : null;
      const limit = req.query.limit ? Number(req.query.limit) : null;

      if ((page !== null && isNaN(page)) || (limit !== null && isNaN(limit))) {
        return res.status(400).json({ message: "Invalid pagination values" });
      }

      if (page && limit) {
        const skip = (page - 1) * limit;

        const [tasks, total] = await this.taskRepo.findAndCount({
          skip,
          take: limit,
          relations: ["user"],
          order: { id: "DESC" },
        });

        return res.json({
          data: tasks,
          pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
          },
        });
      } else {
        // No pagination → return all
        const tasks = await this.taskRepo.find({
          relations: ["user"],
          order: { id: "DESC" },
        });

        return res.json({ data: tasks });
      }
    } catch (error) {
      console.error("Error fetching tasks:", error);
      return res.status(500).json({ message: "Failed to fetch tasks" });
    }
  }

  // Update Task
  async update(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const dto = Object.assign(new UpdateTaskDto(), req.body);
    const errors = await validate(dto);
    if (errors.length > 0) return res.status(400).json(errors);

    const task = await this.taskRepo.findOne({
      where: { id },
      relations: ["user"],
    });
    if (!task) return res.status(404).json({ message: "Task not found" });

    const userId = (req as any).user.id;
    if (task.user.id !== userId && (req as any).user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Forbidden: cannot edit others' tasks" });
    }

    Object.assign(task, dto);
    await this.taskRepo.save(task);

    return res.json(task);
  }

  async getTask(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }
    const task = await this.taskRepo.findOne({
      where: { id },
      relations: ["user"],
    });

    if (!task) return res.status(404).json({ message: "Task not found" });

    const userId = (req as any).user.id;
    // Users can only see their own tasks, admins can see any task
    if (task.user.id !== userId && (req as any).user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Forbidden: cannot access this task" });
    }

    return res.json(task);
  }

  // Delete Task
  async delete(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const task = await this.taskRepo.findOne({
      where: { id },
      relations: ["user"],
    });
    if (!task) return res.status(404).json({ message: "Task not found" });

    const userId = (req as any).user.id;
    if (task.user.id !== userId && (req as any).user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Forbidden: cannot delete others' tasks" });
    }

    await this.taskRepo.remove(task);
    return res.json({ message: "Task deleted" });
  }
}
