import { Injectable, BadRequestException, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { UsersService } from "../users/users.service";
import { SignupDto } from "../dto/signup.dto";
import { SigninDto } from "../dto/signin.dto";

/**
 * Задание 1. Модуль регистрации (signup) и аутентификации (signin) пользователей.
 */
@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  /** Регистрация: сохраняем пользователя и сразу выдаём JWT. */
  async signup(dto: SignupDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new BadRequestException("Пользователь с таким email уже зарегистрирован");
    }

    const { id, email, firstName } = await this.usersService.createUser(dto);
    const access_token = this.createToken({ id, email, firstName });

    // В ответе нет password
    return { id, email, firstName, access_token };
  }

  /** Аутентификация: проверяем email/password и выдаём JWT. */
  async signin(dto: SigninDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user || user.password !== dto.password) {
      throw new UnauthorizedException("Неверный email или пароль");
    }

    // JWT payload по заданию: { id, email, firstName }
    const access_token = this.createToken({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
    });

    return { access_token };
  }

  createToken(payload: { id: string; email: string; firstName: string }): string {
    return this.jwtService.sign(payload);
  }
}
