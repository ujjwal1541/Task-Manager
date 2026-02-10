# API Documentation

This document describes the API endpoints and operations available in the Task Management Application.

## Base URL

```
https://<your-supabase-project>.supabase.co
```

## Authentication

All authenticated requests require a JWT token in the Authorization header:

```
Authorization: Bearer <jwt-token>
```

The JWT token is automatically obtained after successful login and managed by the Supabase client.

---

## Authentication Endpoints

### 1. Sign Up

Create a new user account.

**Endpoint**: `POST /auth/v1/signup`

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response** (Success - 200):
```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "created_at": "2024-01-01T00:00:00Z"
  },
  "session": {
    "access_token": "jwt-token",
    "refresh_token": "refresh-token",
    "expires_in": 3600
  }
}
```

**Response** (Error - 400):
```json
{
  "error": "User already registered"
}
```

**Validation Rules**:
- Email must be valid format
- Password must be at least 6 characters

---

### 2. Sign In

Authenticate an existing user.

**Endpoint**: `POST /auth/v1/token?grant_type=password`

**Request Body**:
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response** (Success - 200):
```json
{
  "access_token": "jwt-token",
  "token_type": "bearer",
  "expires_in": 3600,
  "refresh_token": "refresh-token",
  "user": {
    "id": "uuid",
    "email": "user@example.com"
  }
}
```

**Response** (Error - 400):
```json
{
  "error": "Invalid login credentials"
}
```

---

### 3. Sign Out

End the current user session.

**Endpoint**: `POST /auth/v1/logout`

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Response** (Success - 204):
No content

---

### 4. Get Current User

Retrieve the authenticated user's information.

**Endpoint**: `GET /auth/v1/user`

**Headers**:
```
Authorization: Bearer <jwt-token>
```

**Response** (Success - 200):
```json
{
  "id": "uuid",
  "email": "user@example.com",
  "created_at": "2024-01-01T00:00:00Z"
}
```

---

## Task Endpoints

### 1. Get All Tasks

Retrieve all tasks for the authenticated user.

**Endpoint**: `GET /rest/v1/tasks?select=*&order=created_at.desc`

**Headers**:
```
Authorization: Bearer <jwt-token>
apikey: <supabase-anon-key>
```

**Query Parameters**:
- `select` - Columns to return (default: `*`)
- `order` - Sort order (e.g., `created_at.desc`)
- `status` - Filter by status (optional)
- `priority` - Filter by priority (optional)

**Response** (Success - 200):
```json
[
  {
    "id": "uuid",
    "user_id": "uuid",
    "title": "Complete project documentation",
    "description": "Write comprehensive API docs",
    "status": "in_progress",
    "priority": "high",
    "due_date": "2024-01-15T00:00:00Z",
    "created_at": "2024-01-01T10:00:00Z",
    "updated_at": "2024-01-01T10:00:00Z"
  },
  {
    "id": "uuid",
    "user_id": "uuid",
    "title": "Review code changes",
    "description": "Review pull requests",
    "status": "pending",
    "priority": "medium",
    "due_date": null,
    "created_at": "2024-01-01T09:00:00Z",
    "updated_at": "2024-01-01T09:00:00Z"
  }
]
```

---

### 2. Create Task

Create a new task.

**Endpoint**: `POST /rest/v1/tasks`

**Headers**:
```
Authorization: Bearer <jwt-token>
apikey: <supabase-anon-key>
Content-Type: application/json
Prefer: return=representation
```

**Request Body**:
```json
{
  "title": "New task",
  "description": "Task description",
  "status": "pending",
  "priority": "medium",
  "due_date": "2024-01-15T00:00:00Z"
}
```

**Response** (Success - 201):
```json
{
  "id": "uuid",
  "user_id": "uuid",
  "title": "New task",
  "description": "Task description",
  "status": "pending",
  "priority": "medium",
  "due_date": "2024-01-15T00:00:00Z",
  "created_at": "2024-01-01T10:00:00Z",
  "updated_at": "2024-01-01T10:00:00Z"
}
```

**Validation Rules**:
- `title` - Required, minimum 3 characters
- `status` - Must be one of: `pending`, `in_progress`, `completed`
- `priority` - Must be one of: `low`, `medium`, `high`
- `due_date` - Optional, ISO 8601 format

---

### 3. Update Task

Update an existing task.

**Endpoint**: `PATCH /rest/v1/tasks?id=eq.<task-id>`

**Headers**:
```
Authorization: Bearer <jwt-token>
apikey: <supabase-anon-key>
Content-Type: application/json
Prefer: return=representation
```

**Request Body** (partial update):
```json
{
  "status": "completed",
  "priority": "low"
}
```

**Response** (Success - 200):
```json
{
  "id": "uuid",
  "user_id": "uuid",
  "title": "Task title",
  "description": "Task description",
  "status": "completed",
  "priority": "low",
  "due_date": "2024-01-15T00:00:00Z",
  "created_at": "2024-01-01T10:00:00Z",
  "updated_at": "2024-01-02T15:30:00Z"
}
```

**Response** (Error - 404):
```json
{
  "message": "No rows found"
}
```

---

### 4. Delete Task

Delete a task.

**Endpoint**: `DELETE /rest/v1/tasks?id=eq.<task-id>`

**Headers**:
```
Authorization: Bearer <jwt-token>
apikey: <supabase-anon-key>
```

**Response** (Success - 204):
No content

**Response** (Error - 404):
```json
{
  "message": "No rows found"
}
```

---

### 5. Search Tasks

Search tasks by title or description.

**Endpoint**: `GET /rest/v1/tasks?or=(title.ilike.%search%,description.ilike.%search%)`

**Headers**:
```
Authorization: Bearer <jwt-token>
apikey: <supabase-anon-key>
```

**Query Parameters**:
- `search` - Search term (case-insensitive)

**Example**:
```
GET /rest/v1/tasks?or=(title.ilike.%documentation%,description.ilike.%documentation%)
```

**Response** (Success - 200):
Same as "Get All Tasks" response, filtered by search term.

---

### 6. Filter Tasks by Status

Get tasks filtered by status.

**Endpoint**: `GET /rest/v1/tasks?status=eq.<status-value>`

**Headers**:
```
Authorization: Bearer <jwt-token>
apikey: <supabase-anon-key>
```

**Status Values**:
- `pending`
- `in_progress`
- `completed`

**Example**:
```
GET /rest/v1/tasks?status=eq.completed
```

---

### 7. Filter Tasks by Priority

Get tasks filtered by priority.

**Endpoint**: `GET /rest/v1/tasks?priority=eq.<priority-value>`

**Headers**:
```
Authorization: Bearer <jwt-token>
apikey: <supabase-anon-key>
```

**Priority Values**:
- `low`
- `medium`
- `high`

**Example**:
```
GET /rest/v1/tasks?priority=eq.high
```

---

## Error Codes

| Status Code | Description |
|-------------|-------------|
| 200 | Success |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Invalid or missing token |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 409 | Conflict - Resource already exists |
| 500 | Internal Server Error |

---

## Rate Limiting

Supabase implements rate limiting to prevent abuse:
- Authentication endpoints: 30 requests per hour per IP
- API endpoints: 100 requests per second per project

---

## Postman Collection

### Setup

1. Import the following environment variables:
```
SUPABASE_URL: https://<your-project>.supabase.co
SUPABASE_ANON_KEY: <your-anon-key>
JWT_TOKEN: <obtained-after-login>
```

2. Set up authentication:
   - In Postman, create a new collection
   - Add the following to the collection's Authorization:
     - Type: Bearer Token
     - Token: `{{JWT_TOKEN}}`

3. Add the following headers to all requests:
```
apikey: {{SUPABASE_ANON_KEY}}
Content-Type: application/json
```

### Sample Requests

#### Sign Up
```
POST {{SUPABASE_URL}}/auth/v1/signup
Body:
{
  "email": "test@example.com",
  "password": "password123"
}
```

#### Sign In
```
POST {{SUPABASE_URL}}/auth/v1/token?grant_type=password
Body:
{
  "email": "test@example.com",
  "password": "password123"
}
```

#### Create Task
```
POST {{SUPABASE_URL}}/rest/v1/tasks
Headers:
  Prefer: return=representation
Body:
{
  "title": "Test Task",
  "description": "Testing API",
  "status": "pending",
  "priority": "medium"
}
```

#### Get All Tasks
```
GET {{SUPABASE_URL}}/rest/v1/tasks?select=*&order=created_at.desc
```

#### Update Task
```
PATCH {{SUPABASE_URL}}/rest/v1/tasks?id=eq.<task-id>
Headers:
  Prefer: return=representation
Body:
{
  "status": "completed"
}
```

#### Delete Task
```
DELETE {{SUPABASE_URL}}/rest/v1/tasks?id=eq.<task-id>
```

---

## JavaScript/TypeScript Client Examples

### Using Supabase Client

```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://<project>.supabase.co',
  '<anon-key>'
);

// Sign Up
const { data, error } = await supabase.auth.signUp({
  email: 'user@example.com',
  password: 'password123'
});

// Sign In
const { data, error } = await supabase.auth.signInWithPassword({
  email: 'user@example.com',
  password: 'password123'
});

// Get Tasks
const { data: tasks, error } = await supabase
  .from('tasks')
  .select('*')
  .order('created_at', { ascending: false });

// Create Task
const { data: task, error } = await supabase
  .from('tasks')
  .insert([{
    title: 'New Task',
    status: 'pending',
    priority: 'medium'
  }])
  .select()
  .single();

// Update Task
const { data, error } = await supabase
  .from('tasks')
  .update({ status: 'completed' })
  .eq('id', taskId)
  .select()
  .single();

// Delete Task
const { error } = await supabase
  .from('tasks')
  .delete()
  .eq('id', taskId);
```

---

## Security Notes

1. **Never expose your service role key** - Only use the anon key in client applications
2. **Row Level Security** - All database operations are protected by RLS policies
3. **JWT Tokens** - Tokens expire after 1 hour and need to be refreshed
4. **HTTPS Only** - All API requests must use HTTPS in production
5. **Input Validation** - Always validate input on both client and server

---

## Support

For issues or questions about the API:
- Check the Supabase documentation: https://supabase.com/docs
- Review the application's README.md
- Contact the development team
