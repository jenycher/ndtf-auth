import { IsEmail, IsString, MinLength } from "class-validator";

/** Структура данных для регистрации (задание 1). */
export class SignupDto {
  @IsEmail({}, { message: "Некорректный email" })
  email: string;

  @IsString({ message: "Пароль должен быть строкой" })
  @MinLength(6, { message: "Пароль должен содержать не менее 6 символов" })
  password: string;

  @IsString({ message: "firstName должен быть строкой" })
  firstName: string;

  @IsString({ message: "lastName должен быть строкой" })
  lastName: string;
}
