import { Request, Response } from "express";
import { validate } from "class-validator";
import { AppDataSource } from "../config/db";
import { Role } from "../entities/role.entity";
import { CreateRoleDto, UpdateRoleDto } from "../dtos/role.dto";

export class RoleController {
  private roleRepo = AppDataSource.getRepository(Role);

  // Create role
  async create(req: Request, res: Response) {
    const dto = Object.assign(new CreateRoleDto(), req.body);
    const errors = await validate(dto);
    if (errors.length > 0) return res.status(400).json(errors);

    const existing = await this.roleRepo.findOne({ where: { name: dto.name } });
    if (existing)
      return res.status(400).json({ message: "Role already exists" });

    const role = this.roleRepo.create(dto);
    await this.roleRepo.save(role);

    return res.json(role);
  }

  // --- Get role by ID ---
  async getById(req: Request, res: Response) {
    const { id } = req.params;

    const role = await this.roleRepo.findOne({ where: { id: Number(id) } });

    if (!role) {
      return res.status(404).json({ message: "Role not found" });
    }

    return res.json(role);
  }

  // Get all roles
  async getAll(req: Request, res: Response) {
    const roles = await this.roleRepo.find();
    return res.json(roles);
  }

  // Update role
  async update(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const dto = Object.assign(new UpdateRoleDto(), req.body);
    const errors = await validate(dto);
    if (errors.length > 0) return res.status(400).json(errors);

    const role = await this.roleRepo.findOne({ where: { id } });
    if (!role) return res.status(404).json({ message: "Role not found" });

    Object.assign(role, dto);
    await this.roleRepo.save(role);

    return res.json(role);
  }

  // Delete role
  async delete(req: Request, res: Response) {
    const id = parseInt(req.params.id);
    const role = await this.roleRepo.findOne({ where: { id } });
    if (!role) return res.status(404).json({ message: "Role not found" });

    await this.roleRepo.remove(role);
    return res.json({ message: "Role deleted" });
  }
}
