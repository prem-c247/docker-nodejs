# API Conventions

## Versioning
- All REST endpoints under `/api/v1/`
- Future versions go under `/api/v2/` — old version stays until deprecated

## Response Format (always use `apiResponse` utility)
```json
{
  "success": true,
  "data": {},
  "message": "Users fetched successfully"
}
```

## Request Handling
- All async handlers wrapped with `asyncHandler` — no try/catch in controllers
- Validation via Joi in `src/validations/` before logic runs
- Errors thrown in service layer, caught globally by `errorHandler` middleware

## Logging
- HTTP requests: Morgan middleware (dev format in dev, combined in prod)
- App events: Winston logger (`src/utils/logger.js`)
- Never use raw `console.log` in `src/` — always use logger

## Redis / Caching
- Cache logic lives in `src/services/cache.service.js` only
- Controllers and repositories never call Redis directly
- Cache key format: `resource:identifier` (e.g., `users:all`, `users:123`)
- **Centralized Keys:** All cache keys must be defined under `src/constants/cacheKeys.js` to avoid magic constants in services.

## Swagger — MANDATORY for every route
- Every route MUST have a `@swagger` JSDoc block
- Add it before considering any feature done
- Document: summary, tags, requestBody (if POST/PUT), responses (200, 400, 500)
- Swagger UI at `GET /api-docs`
- Reusable schemas in `src/docs/components/`

### Swagger template
```js
/**
 * @swagger
 * /api/v1/resource:
 *   get:
 *     summary: Get all resources
 *     tags: [Resource]
 *     responses:
 *       200:
 *         description: Success
 *       500:
 *         description: Internal server error
 */
```
