# LittleSteps — Backend AGENTS.md

## 1. Backend Stack
- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Storage**: MinIO (local dev) / S3-compatible (production)
- **Containerization**: Docker

## 2. Backend Architecture
- **Domain-Driven Organization**: Code should be organized by domain responsibility, not just by screen or technical layer.
  - `Users`, `Journeys`, `Children`, `Milestones`, `Memories`, `Media`, `Storage`.
- **Media Upload Flow**: The API does NOT proxy large image or video uploads. It generates short-lived signed URLs for the mobile app to upload directly to object storage.
- **Database Source of Truth**: PostgreSQL stores metadata and `storage_key`. It does NOT store binary files.

## 3. Coding Conventions
- Follow standard NestJS conventions (Modules, Controllers, Services).
- Use Prisma Client for database operations. Avoid raw SQL unless strictly necessary for performance.
- Use strict TypeScript checking. No `any` types unless communicating with a poorly typed third-party library.

## 4. Testing Rules
- **Unit Tests**: Focus on the Service layer, especially for business logic and ownership validation. Mock Prisma and Storage adapters.
- **Integration Tests**: Focus on API endpoints. Verify authorization properly restricts cross-journey data access.

## 5. Constraints
- **Do not** build complex background job systems (BullMQ) or caching layers (Redis) for V1 unless specifically approved.
- **Do not** skip authorization checks. Every resource (Journey, Milestone, Memory, Media) belongs to a User, and this ownership must be validated.
