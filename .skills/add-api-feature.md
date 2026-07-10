# Skill: Add New API Feature

Use this skill whenever a new resource/feature needs to be added to the docker-nodejs API.
This ensures EVERY layer is created properly and nothing is missed.

## When to use
Invoke with: "use add-api-feature skill to create [resource] API"

## Checklist — execute ALL steps in order

### Step 1: Model
- [ ] Create `src/models/[name].model.js`
- [ ] Define Mongoose schema with all required fields
- [ ] Add `{ timestamps: true }`
- [ ] Add indexes for frequently queried fields

### Step 2: Enum (if applicable)
- [ ] Create or update `src/enums/[name].enum.js`
- [ ] Define status values, roles, or type constants

### Step 3: Constants
- [ ] Add resource-specific messages to `src/constants/messages.js`
  - e.g., `RESOURCE_NOT_FOUND`, `RESOURCE_CREATED`

### Step 4: Validation
- [ ] Create `src/validations/[name].validation.js`
- [ ] Write Joi schema for create + update operations
- [ ] Include field-level error messages

### Step 5: Repository
- [ ] Create `src/repositories/[name].repository.js`
- [ ] Implement ONLY DB query functions — no business logic:
  - `findAll(filter)`, `findById(id)`, `findOne(filter)`
  - `create(data)`, `updateById(id, data)`, `deleteById(id)`

### Step 6: Service
- [ ] Create `src/services/[name].service.js`
- [ ] Calls repository for DB operations (never model directly)
- [ ] Calls `cache.service` for Redis caching if needed
- [ ] Contains all business logic

### Step 7: Controller
- [ ] Create `src/controllers/[name].controller.js`
- [ ] Each method: validate → call service → `apiResponse`
- [ ] Wrap every method in `asyncHandler`
- [ ] NO try/catch, NO direct DB calls

### Step 8: Routes + Swagger
- [ ] Create `src/routes/v1/[name].routes.js`
- [ ] Add `@swagger` JSDoc block above EVERY route — MANDATORY
- [ ] Mount in `src/routes/v1/index.js`

### Step 9: Swagger Schema Component
- [ ] Add `src/docs/components/[name].yaml`
- [ ] Define the resource schema for `$ref` usage

### Step 10: Verify
- [ ] `docker compose build --no-cache && docker compose up -d`
- [ ] Test all endpoints via `localhost:3000/api-docs`
- [ ] Confirm Redis caching works (check `source: cache` on 2nd GET)

## File naming
```
[name].model.js       → src/models/
[name].enum.js        → src/enums/
[name].validation.js  → src/validations/
[name].repository.js  → src/repositories/
[name].service.js     → src/services/
[name].controller.js  → src/controllers/
[name].routes.js      → src/routes/v1/
[name].yaml           → src/docs/components/
```
