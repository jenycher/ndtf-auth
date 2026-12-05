// Задание 2. JWT-секрет хранится в .env (см. .env.example)
export const jwtConstants = {
  secret: process.env.JWT_SECRET,
  expiresIn: process.env.JWT_EXPIRES_IN ?? "60s",
};
