import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Глобальная валидация DTO (декораторы class-validator в dto/*.dto.ts).
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })
  );
  // Маршруты задания: /api/users/signup, /api/users/signin
  app.setGlobalPrefix("api");
  await app.listen(3000);
}
bootstrap();
