# Entity relationship diagram

This diagram documents the `User`, `Session`, and `Project` models defined in [`backend/database/prisma/schema.prisma`](../backend/database/prisma/schema.prisma). Database types below use Prisma scalar types and include PostgreSQL native type annotations where the schema specifies them. A missing default means the schema declares no default.

```mermaid
erDiagram
    User ||--o{ Session : has

    User {
        String id PK "cuid()"
        String username UK "VarChar(30)"
        String email UK "VarChar(320)"
        String passwordHash "VarChar(255)"
        DateTime createdAt "default now()"
    }

    Session {
        String id PK
        String userId FK
        DateTime expiresAt
        DateTime createdAt "default now()"
    }

    Project {
        String id PK "cuid()"
        String name "VarChar(100)"
        String description "Text"
        String githubUrl "VarChar(500)"
        String language "VarChar(50)"
        String submittedBy "VarChar(100), username snapshot"
        DateTime createdAt "default now()"
        String intent "default SHOWCASE, VarChar(30)"
        String courseCode "optional, VarChar(30)"
        String courseName "optional, VarChar(160)"
    }
```

## Fields and constraints

`PK` marks the primary key, `UK` a unique constraint, and `FK` a foreign key. All fields are required unless marked optional.

| Model | Field | Type | Default / constraint |
| --- | --- | --- | --- |
| User | `id` | `String` | Primary key; `cuid()` |
| User | `username` | `String @db.VarChar(30)` | Unique |
| User | `email` | `String @db.VarChar(320)` | Unique |
| User | `passwordHash` | `String @db.VarChar(255)` | — |
| User | `createdAt` | `DateTime` | `now()` |
| Session | `id` | `String` | Primary key; no default |
| Session | `userId` | `String` | Foreign key to `User.id` |
| Session | `expiresAt` | `DateTime` | — |
| Session | `createdAt` | `DateTime` | `now()` |
| Project | `id` | `String` | Primary key; `cuid()` |
| Project | `name` | `String @db.VarChar(100)` | — |
| Project | `description` | `String @db.Text` | — |
| Project | `githubUrl` | `String @db.VarChar(500)` | — |
| Project | `language` | `String @db.VarChar(50)` | — |
| Project | `submittedBy` | `String @db.VarChar(100)` | Username snapshot string; **not a foreign key** |
| Project | `createdAt` | `DateTime` | `now()` |
| Project | `intent` | `String @db.VarChar(30)` | `"SHOWCASE"` |
| Project | `courseCode` | `String? @db.VarChar(30)` | Optional; no default |
| Project | `courseName` | `String? @db.VarChar(160)` | Optional; no default |

## Relationships and indexes

- **User → Session:** one `User` may have zero or many `Session` rows; each `Session` belongs to exactly one `User` through `Session.userId` → `User.id`. Deleting a user cascades to their sessions (`onDelete: Cascade`).
- **Project:** no relations to `User` or `Session` are declared. In particular, `Project.submittedBy` stores a username snapshot string and has no foreign-key relationship.
- **Unique constraints:** `User.username` and `User.email` are unique. The primary keys (`User.id`, `Session.id`, `Project.id`) are also unique.
- **Indexes:** `Session(userId)`, `Session(expiresAt)`, `Project(language)`, `Project(courseCode)`, `Project(intent)`, and `Project(createdAt)`.
