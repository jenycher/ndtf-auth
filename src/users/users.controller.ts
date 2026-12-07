import { Body, Controller, Get, HttpCode, Post, Req, UseGuards } from "@nestjs/common";
import { AuthService } from "../auth/auth.service";
import { JwtAuthGuard } from "../auth/jwt.auth.guard";
import { SignupDto } from "../dto/signup.dto";
import { SigninDto } from "../dto/signin.dto";

@Controller("users")
export class UsersController {
  constructor(private readonly authService: AuthService) {}

  /** Задание 1. Регистрация пользователей. */
  @Post("signup")
  async signup(@Body() dto: SignupDto) {
    return await this.authService.signup(dto);
  }

  /** Задание 1. Аутентификация пользователей (выдача JWT). */
  @Post("signin")
  @HttpCode(200)
  async signin(@Body() dto: SigninDto) {
    return await this.authService.signin(dto);
  }

  /** Задание 3. Защищённый Guard'ом маршрут (требуется Bearer-токен). */
  @UseGuards(JwtAuthGuard)
  @Get("profile")
  async profile(@Req() req) {
    return req.user;
  }
}
