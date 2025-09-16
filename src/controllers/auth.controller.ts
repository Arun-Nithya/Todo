import { Request, Response } from "express";
import { AppDataSource } from "../config/db";
import { User } from "../entities/user.entity";
import bcrypt from "bcryptjs";
import { signJwt } from "../utils/jwt";

export class AuthController {
  async login(req: Request, res: Response) {
    const { email, password } = req.body;

    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOne({
      where: { email },
      relations: ["role"],
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = signJwt({ id: user.id, role: user.role.name });

    return res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role.name,
      },
    });
  }

  async logout(req: Request, res: Response) {
    return res.json({ message: "Logout successful" });
  }
}
