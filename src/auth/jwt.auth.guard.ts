import { ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

/**
 * Задание 3. Авторизационный Guard с использованием JWT-стратегии.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {
  canActivate(context: ExecutionContext) {
    return super.canActivate(context);
  }

  handleRequest(err, user, info) {
    if (err) {
      throw err;
    }
    if (!user) {
      throw new UnauthorizedException(info?.message ?? "Требуется авторизация");
    }
    return user;
  }
}
