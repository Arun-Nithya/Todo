import { IsString, IsBoolean, IsOptional } from "class-validator";

export class CreateRoleDto {
  @IsString()
  name!: string;

  // --- Task Permissions ---
  @IsOptional()
  @IsBoolean()
  canViewTask: boolean = true;

  @IsOptional()
  @IsBoolean()
  canEditTask: boolean = false;

  @IsOptional()
  @IsBoolean()
  canDeleteTask: boolean = false;

  // --- Role Permissions ---
  @IsOptional()
  @IsBoolean()
  canViewRole: boolean = true;

  @IsOptional()
  @IsBoolean()
  canEditRole: boolean = false;

  @IsOptional()
  @IsBoolean()
  canDeleteRole: boolean = false;
}

export class UpdateRoleDto {
  @IsOptional()
  @IsString()
  name?: string;

  // --- Task Permissions ---
  @IsOptional()
  @IsBoolean()
  canViewTask?: boolean;

  @IsOptional()
  @IsBoolean()
  canEditTask?: boolean;

  @IsOptional()
  @IsBoolean()
  canDeleteTask?: boolean;

  // --- Role Permissions ---
  @IsOptional()
  @IsBoolean()
  canViewRole?: boolean;

  @IsOptional()
  @IsBoolean()
  canEditRole?: boolean;

  @IsOptional()
  @IsBoolean()
  canDeleteRole?: boolean;
}
