import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";
import { SignupDto } from "../dto/signup.dto";

export type User = {
  id: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
};

/**
 * Пользователи хранятся в памяти (MongoDB — опциональный пункт ДЗ, не используется).
 */
@Injectable()
export class UsersService {
  private readonly users: Map<string, User> = new Map();

  async findByEmail(email: string): Promise<User | undefined> {
    return [...this.users.values()].find((user) => user.email === email);
  }

  async findOne(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async createUser(dto: SignupDto): Promise<User> {
    const user: User = {
      id: randomUUID(),
      email: dto.email,
      password: dto.password,
      firstName: dto.firstName,
      lastName: dto.lastName,
    };
    this.users.set(user.id, user);
    return user;
  }
}
