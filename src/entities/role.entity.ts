import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import { User } from "./user.entity";

@Entity()
export class Role {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  name!: string;

  // --- Task Permissions ---
  @Column({ default: true })
  canViewTask!: boolean;

  @Column({ default: false })
  canEditTask!: boolean;

  @Column({ default: false })
  canDeleteTask!: boolean;

  // --- Role Management Permissions ---
  @Column({ default: true })
  canViewRole!: boolean;

  @Column({ default: false })
  canEditRole!: boolean;

  @Column({ default: false })
  canDeleteRole!: boolean;

  @OneToMany(() => User, (user) => user.role)
  users!: User[];
}
