# NestJS Mongo Template

Base project with NestJS and MongoDB using Mongoose.

This repository is intended as a simple starting point for backend projects that need:

- NestJS application structure
- MongoDB integration with Mongoose
- environment-based configuration through `.env`
- DTO validation with `class-validator`
- a sample `users` module with basic CRUD operations
- an e2e test example

## Stack

- NestJS
- TypeScript
- MongoDB
- Mongoose
- pnpm

## Getting Started

Install dependencies:

```bash
pnpm install
```

Create your local environment file:

```bash
cp .env.example .env
```

Set your MongoDB connection in `.env`:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/test_db
```

Start the application in development mode:

```bash
pnpm run start:dev
```

The API will be available at `http://localhost:3000`.

## Available Scripts

```bash
pnpm run start
pnpm run start:dev
pnpm run start:prod
pnpm run build
pnpm run lint
pnpm run format
pnpm run test
pnpm run test:e2e
pnpm run test:cov
```

## Tests

This template currently includes an e2e test example in `test/app.e2e-spec.ts`.

Run e2e tests with:

```bash
pnpm run test:e2e
```

`pnpm run test` is reserved for unit tests inside `src/**/*.spec.ts`. No unit tests are included yet.

## Project Structure

```text
src/
  app.module.ts
  main.ts
  config/
    env.ts
  schemas/
    User.schema.ts
  users/
    dto/
    users.controller.ts
    users.module.ts
    users.service.ts
test/
  app.e2e-spec.ts
```

## Notes

- MongoDB connection is configured through `MONGODB_URI`.
- Environment values are centralized in `src/config/env.ts`.
- Global validation is enabled in `main.ts`.
- The `users` module is included as an example module and can be replaced or extended based on your domain.
