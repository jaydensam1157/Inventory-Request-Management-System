# Collections Diagram

```mermaid
erDiagram
    USERS {
        ObjectId _id PK
        string name
        string email UK
        string passwordHash
        string role "STAFF, ADMIN"
        date createdAt
    }

    INVENTORY_ITEMS {
        ObjectId _id PK
        string name UK
        string description
        int availableQuantity
        date createdAt
        date updatedAt
    }

    INVENTORY_REQUESTS {
        ObjectId _id PK
        ObjectId itemId FK
        ObjectId requestedBy FK
        int quantity
        string status "PENDING, APPROVED, REJECTED"
        string remarks
        ObjectId decidedBy FK
        date decidedAt
        date createdAt
    }

    USERS ||--o{ INVENTORY_REQUESTS : requestedBy
    USERS |o--o{ INVENTORY_REQUESTS : decidedBy
    INVENTORY_ITEMS ||--o{ INVENTORY_REQUESTS : itemId
```

## users

| Field | Type | Notes |
|---|---|---|
| _id | ObjectId | Primary key |
| name | string | |
| email | string | Unique |
| passwordHash | string | BCrypt hash |
| role | string | STAFF or ADMIN |
| createdAt | date | |

## inventory_items

| Field | Type | Notes |
|---|---|---|
| _id | ObjectId | Primary key |
| name | string | Unique |
| description | string | |
| availableQuantity | int | Current stock |
| createdAt | date | |
| updatedAt | date | |

## inventory_requests

| Field | Type | Notes |
|---|---|---|
| _id | ObjectId | Primary key |
| itemId | ObjectId | Refers to inventory_items |
| requestedBy | ObjectId | Refers to users (STAFF) |
| quantity | int | Must not exceed availableQuantity |
| status | string | PENDING, APPROVED or REJECTED |
| remarks | string | Optional |
| decidedBy | ObjectId | Refers to users (ADMIN) |
| decidedAt | date | |
| createdAt | date | |

## Relationships

- One user can have many requests (requestedBy)
- One admin can decide many requests (decidedBy)
- One item can have many requests (itemId)
