import { Response, NextFunction } from "express";
import { AuthRequest } from "./auth.middleware";

type Permission =
  | "canViewTask"
  | "canEditTask"
  | "canDeleteTask"
  | "canViewRole"
  | "canEditRole"
  | "canDeleteRole";

export const permissionMiddleware = (permission: Permission) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const role = req.user.role;
    if (!role[permission]) {
      return res
        .status(403)
        .json({ message: `Forbidden: Missing ${permission} permission` });
    }

    next();
  };
};
