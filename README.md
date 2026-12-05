# ДЗ 2.6 «Аутентификация в NestJS, Passport.js, Guards»

Решение домашнего задания к занятию «2.6. Аутентификация в NestJS, Passport.js, Guards» (Netology, курс Node.js/NestJS). Проект на NestJS.

## Задание 1. AuthModule: signup / signin + JWT
- `src/auth/auth.module.ts` + `src/auth/auth.service.ts` — модуль регистрации (`POST /api/users/signup`) и аутентификации (`POST /api/users/signin`);
- после аутентификации генерируется JWT и возвращается клиенту (`{ access_token }`);
- JWT payload: `{ id: string, email: string, firstName: string }`;
- пользователи хранятся в памяти (MongoDB — опциональный пункт ДЗ, не используется).

## Задание 2. Собственная JWT-стратегия (Passport)
- `src/auth/jwt.strategy.ts` — стратегия на `passport-jwt`, токен из `Authorization: Bearer ...`;
- JWT-секрет хранится в `.env` (`src/auth/constants.ts` читает `JWT_SECRET`); скопируйте `.env.example` в `.env` перед запуском.

## Задание 3. Авторизационный Guard
- `src/auth/jwt.auth.guard.ts` — `AuthGuard("jwt")`;
- подключен к контроллеру `src/users/users.controller.ts`: маршрут `GET /api/users/profile` доступен только с валидным Bearer-токеном и возвращает данные пользователя из payload.

## Запуск
```bash
cp .env.example .env
npm install
npm run start:dev
```
Сервер на порту 3000, глобальный префикс `api`.

## Демо-эндпоинты
| Метод | Маршрут | Тело / заголовки | Ожидание |
|---|---|---|---|
| POST | `http://localhost:3000/api/users/signup` | `{ "email": "anna@example.com", "password": "123456", "firstName": "Anna", "lastName": "Ivanova" }` | 201, данные без password + access_token |
| POST | `http://localhost:3000/api/users/signin` | `{ "email": "anna@example.com", "password": "123456" }` | 200, `{ "access_token": "..." }` |
| GET | `http://localhost:3000/api/users/profile` | без токена | 401 |
| GET | `http://localhost:3000/api/users/profile` | `Authorization: Bearer <access_token>` | 200, `{ id, email, firstName }` |
| GET | `http://localhost:3000/api/hello` | — | 200 (незащищённый маршрут) |

Payload токена можно проверить на jwt.io — содержит `{ id, email, firstName }`.
Токен живёт 60 секунд (как в примере с лекции`;` настраивается в `.env` → `JWT_EXPIRES_IN`).
