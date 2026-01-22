# Navigo - Industry Indoor Robot Navigation System

A complete web platform for managing indoor robot navigation and delivery in industrial facilities.

## Features

- **Industry Account Management**: Isolated workspaces per industry
- **Map Upload**: Upload facility floor plans (PNG/JPG)
- **Interactive Node Editor**: Create and manage navigation points
- **Path Network**: Connect nodes to create navigable routes
- **Delivery Destination**: Set target locations for robot operations
- **Clean Professional UI**: Designed for industrial environments

## Tech Stack

### Backend
- Node.js + Express
- MongoDB with Mongoose
- JWT Authentication
- Multer for file uploads

### Frontend
- React 18
- React Router
- HTML5 Canvas for map interaction
- Professional CSS (no frameworks)

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally or remote)

### Setup

1. **Install root dependencies**:
   ```bash
   npm install
   ```

2. **Install backend dependencies**:
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**:
   ```bash
   cd frontend
   npm install
   ```

4. **Configure environment**:
   - Edit `backend/.env` if needed
   - Default MongoDB: `mongodb://localhost:27017/navigo`
   - Default Port: `5000`

## Running the Application

### Development Mode

**Option 1: Run all services together** (from root directory):
```bash
npm run dev
```

**Option 2: Run separately**:

Terminal 1 - Backend:
```bash
npm run server
```

Terminal 2 - Frontend:
```bash
npm run client
```

### Access

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Usage Guide

### 1. Create Industry Account
- Navigate to signup page
- Enter industry name and admin credentials
- System creates isolated workspace

### 2. Upload Map
- Go to "Map Navigation" section
- Upload facility floor plan (PNG/JPG, max 10MB)

### 3. Create Nodes
- Enable "Add Node" mode
- Click on map to create navigation points
- Each node represents a location (warehouse, assembly line, etc.)

### 4. Edit Nodes
- Switch to "Edit Node" mode
- Click nodes to add labels or delete
- Drag nodes to reposition

### 5. Connect Nodes
- Enable "Connect Nodes" mode
- Click two nodes to create a path
- Paths represent navigable routes for robots

### 6. Set Delivery Point
- Enable "Set Delivery Point" mode
- Click a node to mark it as the delivery destination
- Delivery nodes are highlighted in green

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create industry + admin
- `POST /api/auth/login` - Authenticate user
- `GET /api/auth/me` - Get current user

### Map Management
- `POST /api/map/upload` - Upload map image
- `GET /api/map` - Get industry map data
- `DELETE /api/map` - Remove map

### Node Operations
- `POST /api/nodes` - Create node
- `PUT /api/nodes/:id` - Update node
- `DELETE /api/nodes/:id` - Delete node
- `POST /api/nodes/connect` - Create edge
- `POST /api/nodes/disconnect` - Remove edge
- `PUT /api/nodes/delivery` - Set delivery point

## Data Structure

```json
{
  "mapImagePath": "/uploads/map.png",
  "nodes": [
    { "id": "N_123", "x": 120, "y": 300, "label": "Warehouse" }
  ],
  "edges": [
    { "from": "N_123", "to": "N_456" }
  ],
  "deliveryNodeId": "N_456"
}
```

## Future Integration

This system is designed for easy integration with:
- **ROS (Robot Operating System)**: Export node graph as navigation waypoints
- **Path Planning Algorithms**: A* / Dijkstra using edge network
- **ML Navigation**: Use nodes as training waypoints
- **IoT Sensors**: Attach sensor data to nodes
- **Real-time Tracking**: Monitor robot position on map

## Project Structure

```
navigo/
├── backend/
│   ├── config/          # Database configuration
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Authentication
│   └── uploads/         # Map images
├── frontend/
│   └── src/
│       ├── components/
│       │   ├── Auth/    # Login/Signup
│       │   ├── Dashboard/
│       │   └── Map/     # Interactive map editor
│       └── App.jsx
└── package.json
```

## Security Notes

- Passwords hashed with bcrypt
- JWT tokens for stateless authentication
- Industry data isolation enforced at database level
- File upload validation (type, size)
- CORS enabled for development

## License

MIT
