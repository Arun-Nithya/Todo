import { Request, Response } from "express";
import { validate } from "class-validator";
import bcrypt from "bcryptjs";
import { AppDataSource } from "../config/db";
import { User } from "../entities/user.entity";
import { Role } from "../entities/role.entity";
import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto";

export class UserController {
  private userRepo = AppDataSource.getRepository(User);
  private roleRepo = AppDataSource.getRepository(Role);

  // Admin create user
  async create(req: Request, res: Response) {
    const dto = Object.assign(new CreateUserDto(), req.body);
    const errors = await validate(dto);
    if (errors.length > 0) return res.status(400).json(errors);

    const existing = await this.userRepo.findOne({
      where: { email: dto.email },
    });
    if (existing)
      return res.status(400).json({ message: "User already exists" });

    const role = await this.roleRepo.findOne({ where: { name: dto.roleName } });
    if (!role) return res.status(400).json({ message: "Role not found" });

    const hashed = await bcrypt.hash(dto.password, 10);
    const user = this.userRepo.create({ ...dto, password: hashed, role });
    await this.userRepo.save(user);

    return res.json(user);
  }

  // Get all users
  async getAll(req: Request, res: Response) {
    const users = await this.userRepo.find({ relations: ["role"] });
    return res.json(users);
  }

  // Get user by ID
  async getById(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const user = await this.userRepo.findOne({
      where: { id },
      relations: ["role", "tasks"],
    });
    if (!user) return res.status(404).json({ message: "User not found" });
    return res.json(user);
  }

  // Update user
  async update(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const dto = Object.assign(new UpdateUserDto(), req.body);
    const errors = await validate(dto);
    if (errors.length > 0) return res.status(400).json(errors);

    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (dto.password) {
      dto.password = await bcrypt.hash(dto.password, 10);
    }
    if (dto.roleName) {
      const role = await this.roleRepo.findOne({
        where: { name: dto.roleName },
      });
      if (!role) return res.status(400).json({ message: "Role not found" });
      user.role = role;
    }

    Object.assign(user, dto);
    await this.userRepo.save(user);

    return res.json(user);
  }

  // Delete user
  async delete(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) return res.status(404).json({ message: "User not found" });

    await this.userRepo.remove(user);
    return res.json({ message: "User deleted" });
  }
}
