# Collections and Relations

The Inventory Request Management System stores its data in **3 MongoDB collections**. This page lists each collection's fields and shows how the collections refer to each other. It is the MongoDB version of an ER diagram.

| Collection | What it holds |
|---|---|
| `users` | accounts (STAFF and ADMIN) with email, hashed password and role |
| `inventory_items` | items managed by the admin, with the current available quantity |
| `inventory_requests` | requests made by STAFF for an item and quantity, and the ADMIN's decision |

## Why each collection exists

| Collection | Job | Without it | Written when | Read when |
|---|---|---|---|---|
| `users` | Knows who can log in and with which role (STAFF or ADMIN). | No login, no role checks, no way to say who made or decided a request. | register; first ADMIN is created | login; every API call (the JWT filter reads the role) |
| `inventory_items` | Holds the items and their live stock. `availableQuantity` is what every request is checked against. | Nothing to request and no stock to validate against. | ADMIN creates, updates or deletes an item; ADMIN approves a request (stock goes down) | inventory list; every request submit and approve |
| `inventory_requests` | The thing being approved: which item, how many, who asked and the current status. | STAFF cannot ask and ADMIN has nothing to approve or reject. | STAFF submits; ADMIN approves or rejects | "my requests" for STAFF; all requests for ADMIN |

Roles and statuses are plain string fields, not collections: a role has two values (STAFF, ADMIN) and a status has three (PENDING, APPROVED, REJECTED).

---

## The diagram

- A **box** is a collection.
- A **dashed line** is a **reference**: a field holds the `_id` of a document in another collection. Reading the other side takes a second query or a `$lookup`.
- Line ends show the counts: `||` exactly one, `o|` zero or one, `|{` one or more, `o{` zero or more.
- `PK` = primary key (`_id`), `FK` = holds a reference, `UK` = unique index.

```mermaid
erDiagram
    USERS {
        ObjectId _id PK
        string name
        string email UK "stored lowercase"
        string passwordHash "BCrypt, never returned"
        string role "STAFF, ADMIN"
        date createdAt
    }

    INVENTORY_ITEMS {
        ObjectId _id PK
        string name UK
        string description
        int availableQuantity "never below 0"
        date createdAt
        date updatedAt
    }

    INVENTORY_REQUESTS {
        ObjectId _id PK
        ObjectId itemId FK "inventory_items._id"
        ObjectId requestedBy FK "users._id (STAFF)"
        int quantity "must be <= availableQuantity"
        string status "PENDING, APPROVED, REJECTED"
        string remarks "admin reason, optional"
        ObjectId decidedBy FK "users._id (ADMIN), null until decided"
        date decidedAt
        date createdAt
    }

    USERS ||..o{ INVENTORY_REQUESTS : "1:M · requestedBy"
    USERS |o..o{ INVENTORY_REQUESTS : "1:M · decidedBy"
    INVENTORY_ITEMS ||..o{ INVENTORY_REQUESTS : "1:M · itemId"
```

---

## Fields

### users

| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | Primary key |
| `name` | string | |
| `email` | string | Unique, stored in lowercase |
| `passwordHash` | string | BCrypt hash, never returned by the API |
| `role` | string | `STAFF` or `ADMIN` |
| `createdAt` | date | |

### inventory_items

| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | Primary key |
| `name` | string | Unique |
| `description` | string | |
| `availableQuantity` | int | Current stock, never below 0 |
| `createdAt` | date | |
| `updatedAt` | date | |

### inventory_requests

| Field | Type | Notes |
|---|---|---|
| `_id` | ObjectId | Primary key |
| `itemId` | ObjectId | References `inventory_items._id` |
| `requestedBy` | ObjectId | References `users._id` (STAFF) |
| `quantity` | int | Must not exceed `availableQuantity` |
| `status` | string | `PENDING`, `APPROVED` or `REJECTED` |
| `remarks` | string | Optional admin reason |
| `decidedBy` | ObjectId | References `users._id` (ADMIN), null until decided |
| `decidedAt` | date | Null until decided |
| `createdAt` | date | |

---

## Every relation, one row each

| # | Relation | Type | Field | Kind | Count |
|---|---|---|---|---|---|
| 1 | users → inventory_requests (requester) | **1:M** | `inventory_requests.requestedBy` | reference | each request has exactly 1 requester; a user has 0..many requests |
| 2 | users → inventory_requests (decider) | **1:M** | `inventory_requests.decidedBy` | reference, `null` while PENDING | a request is decided by 0..1 admin; an admin decides 0..many requests |
| 3 | inventory_items → inventory_requests | **1:M** | `inventory_requests.itemId` | reference | each request is for exactly 1 item; an item has 0..many requests |
| 4 | users ↔ inventory_items | **M:M** | through `inventory_requests` | `inventory_requests` acts as the junction table | a user requests many items; an item is requested by many users |
| 5 | request quantity → item stock | value changed | `inventory_requests.quantity`, `inventory_items.availableQuantity` | no stored link: on approval the quantity is subtracted from the stock | one approval reduces the stock of 1 item |

## 1:M and M:M in this project

| Type | Meaning | Example here | How MongoDB stores it |
|---|---|---|---|
| **1:M** | one A has many B; each B belongs to one A | an item and the requests made for it | a reference on the "many" side: each request stores `itemId` |
| **M:M** | one A has many B and one B has many A | users and items: a user requests many items, an item is requested by many users | a collection that pairs one user with one item per document: `inventory_requests`, like a junction table in SQL |

A request has one requester and, once decided, one admin. Both are users, so `requestedBy` and `decidedBy` point to the same collection as two separate relations.

## Reference design

| Data | Choice | Reason |
|---|---|---|
| the item in a request | reference (`itemId`) | stock changes often and lives in one place, so every check reads the same number |
| the requester and the decider | reference (`requestedBy`, `decidedBy`) | user data lives in one place and cannot go out of date inside requests |
| `status` | plain string field | only three values, no data of its own |

MongoDB does not enforce foreign keys. The backend checks that the item and the user exist before saving a request.

---

## Verifying the relations

Run in mongosh against the project database.

**Follow a reference by hand** (two queries): a request, then its item.
```js
const r = db.inventory_requests.findOne()
db.inventory_items.findOne({ _id: r.itemId }, { _id: 0, name: 1, availableQuantity: 1 })
```
Returns the requested item with its current stock.

**Follow it with `$lookup`** (one query): every request with the item name and the requester's email.
```js
db.inventory_requests.aggregate([
  { $lookup: { from: "inventory_items", localField: "itemId", foreignField: "_id", as: "item" } },
  { $lookup: { from: "users", localField: "requestedBy", foreignField: "_id", as: "requester" } },
  { $project: { _id: 0, item: { $first: "$item.name" }, requester: { $first: "$requester.email" }, quantity: 1, status: 1 } }
])
```
Returns one row per request with item name, requester email, quantity and status.

**One-to-many from the "one" side:** number of requests per item (items with none show 0).
```js
db.inventory_items.aggregate([
  { $lookup: { from: "inventory_requests", localField: "_id", foreignField: "itemId", as: "reqs" } },
  { $project: { _id: 0, name: 1, requests: { $size: "$reqs" } } },
  { $sort: { requests: -1 } }
])
```

**No broken references:** every `itemId` exists in `inventory_items`.
```js
db.inventory_requests.aggregate([
  { $lookup: { from: "inventory_items", localField: "itemId", foreignField: "_id", as: "i" } },
  { $match: { i: { $size: 0 } } },
  { $count: "brokenItemLinks" }
])
```
No output means every request points to an existing item.

**Stock never negative:**
```js
db.inventory_items.find({ availableQuantity: { $lt: 0 } })
```
Returns no documents.
