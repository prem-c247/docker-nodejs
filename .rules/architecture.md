# Architecture Rules

## Project Stack
- Node.js + Express (JavaScript, NOT TypeScript)
- ES Modules (ESM) format for imports/exports (using `import` / `export` with explicit `.js` suffixes for local files)
- MongoDB via Mongoose
- Redis via ioredis
- Handlebars (temporary UI — will be replaced by Next.js)
- Docker + docker-compose for containerisation

## Layer Responsibilities (MANDATORY)

| Layer | Does | Never |
|---|---|---|
| Route | Maps URL → controller only | Contains logic |
| Controller | Validate input → call service → respond | Queries DB |
| Service | Business logic → calls repository | Knows req/res |
| Repository | All DB queries (Mongoose) | Business logic |
| Model | Schema definition only | Business logic |

## File Naming Convention
- Controllers: `name.controller.js`
- Services: `name.service.js`
- Repositories: `name.repository.js`
- Models: `name.model.js`
- Routes: `name.routes.js`
- Middlewares: `name.middleware.js`
- Validations: `name.validation.js`

## Directory Structure
All code lives under `src/`:
```
src/config          ← DB, Redis, env config
src/constants       ← httpStatus.js, messages.js, cacheKeys.js
src/controllers/api ← Thin JSON API orchestrators
src/controllers/web ← Thin HTML view orchestrators (Handlebars)
src/docs            ← Swagger base config + component schemas
src/enums           ← Status values, roles, type constants
src/middlewares     ← errorHandler, notFound, requestLogger
src/models          ← Mongoose schemas
src/repositories    ← ALL DB queries (swap here for Prisma)
src/routes/api      ← JSON API routes (including v1 namespaces, health check)
src/routes/web      ← HTML view routes
src/services        ← Business logic
src/utils           ← asyncHandler, apiResponse, logger
src/validations     ← Joi schemas
src/views           ← Handlebars templates (temporary)
```

## Database (Repository Pattern)
- All Mongoose queries live in `src/repositories/` only
- Services call repositories — never models directly
- Switching to PostgreSQL + Prisma = only rewrite repositories
