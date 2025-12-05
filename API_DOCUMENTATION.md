# API Documentation

## Base URL
`http://localhost:5000/api`

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <token>
```

## Endpoints

### Authentication Endpoints

#### Register User
- **POST** `/auth/register`
- **Body:**
  ```json
  {
    "username": "string",
    "email": "string",
    "password": "string",
    "userType": "reporter|researcher",
    "latitude": "number",
    "longitude": "number"
  }
  ```
- **Response:** `{ token: "string", user: {...} }`

#### Login
- **POST** `/auth/login`
- **Body:**
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- **Response:** `{ token: "string", user: {...} }`

#### Get Profile
- **GET** `/auth/profile` (Protected)
- **Response:** User object

#### Update Location
- **PUT** `/auth/location` (Protected)
- **Body:**
  ```json
  {
    "latitude": "number",
    "longitude": "number"
  }
  ```

### Disaster Endpoints

#### Report Disaster
- **POST** `/disasters/report` (Protected)
- **Body:**
  ```json
  {
    "title": "string",
    "description": "string",
    "type": "earthquake|flood|hurricane|wildfire|tornado|tsunami|landslide|drought|other",
    "severity": "low|medium|high|critical",
    "latitude": "number",
    "longitude": "number",
    "address": "string",
    "affectedPeople": "number",
    "casualties": "number",
    "damageEstimate": "string",
    "mediaUrls": ["string"]
  }
  ```

#### Get Disasters
- **GET** `/disasters/list`
- **Query Parameters:**
  - `type`: Filter by disaster type
  - `severity`: Filter by severity
  - `status`: Filter by status
  - `latitude`: For location-based filtering
  - `longitude`: For location-based filtering
  - `limit`: Number of results (default: 50)
  - `page`: Page number (default: 1)

#### Get Disaster by ID
- **GET** `/disasters/:id`
- **Response:** Disaster object with related data

#### Update Disaster
- **PUT** `/disasters/:id` (Protected)
- **Body:** Any updatable fields

#### Delete Disaster
- **DELETE** `/disasters/:id` (Protected)

### Notification Endpoints

#### Get Notifications
- **GET** `/notifications` (Protected)
- **Query Parameters:**
  - `unreadOnly`: Get only unread (true|false)
  - `limit`: Number of results
  - `page`: Page number

#### Mark as Read
- **PUT** `/notifications/:id/read` (Protected)

#### Mark All as Read
- **PUT** `/notifications/read-all` (Protected)

#### Delete Notification
- **DELETE** `/notifications/:id` (Protected)

### Analytics Endpoints (Researcher Only)

#### Get Statistics
- **GET** `/analytics/statistics` (Protected - Researcher)
- **Query Parameters:**
  - `startDate`: ISO date string
  - `endDate`: ISO date string
- **Response:**
  ```json
  {
    "total": "number",
    "byType": [{ "_id": "string", "count": "number" }],
    "bySeverity": [...],
    "byStatus": [...],
    "totalAffected": "number",
    "totalCasualties": "number"
  }
  ```

#### Get Trends
- **GET** `/analytics/trends` (Protected - Researcher)
- **Query Parameters:**
  - `days`: Number of days to look back (default: 30)

#### Export Data
- **GET** `/analytics/export` (Protected - Researcher)
- **Query Parameters:**
  - `format`: "json" or "csv" (default: json)
  - `startDate`: ISO date string
  - `endDate`: ISO date string

## WebSocket Events

### Connection
```javascript
const socket = io('http://localhost:5000');
```

### Events
- **join-disaster-alerts**: Join real-time alerts room
- **location-update**: Broadcast location update
- **disconnect**: Handle disconnection

### Example Usage
```javascript
socket.emit('join-disaster-alerts');
socket.on('message', (data) => console.log(data));
```

## Error Responses

All errors follow this format:
```json
{
  "message": "Error description"
}
```

Common HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

## Rate Limiting

Currently not implemented, but recommended for production.

## CORS

Configured for: `http://localhost:3000`

For production, update the CORS origin in `server.js`.
