import { IsEmail, IsString } from "class-validator";

/** Структура данных для аутентификации (задание 1). */
export class SigninDto {
  @IsEmail({}, { message: "Некорректный email" })
  email: string;

  @IsString({ message: "Пароль должен быть строкой" })
  password: string;
}
