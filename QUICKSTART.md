# Quick Start Guide - Navigo Platform

## Prerequisites

Before running the system, ensure you have:
- **Node.js** v16+ installed
- **MongoDB** installed and running
- Terminal/Command Prompt access

## Installation

1. **Install all dependencies**:
   ```bash
   cd d:\Shiga\navigo
   
   # Root dependencies
   npm install
   
   # Backend dependencies
   cd backend
   npm install
   
   # Frontend dependencies
   cd ../frontend
   npm install
   cd ..
   ```

2. **Start MongoDB** (if not already running):
   ```bash
   # Windows: Check if MongoDB service is running
   # Or start manually in a separate terminal
   ```

## Running the Application

### Option 1: Run Everything (Recommended)

From the root directory (`d:\Shiga\navigo`):
```bash
npm run dev
```

This starts both backend (port 5000) and frontend (port 3000) simultaneously.

### Option 2: Run Separately

**Terminal 1 - Backend**:
```bash
cd d:\Shiga\navigo
npm run server
```

**Terminal 2 - Frontend**:
```bash
cd d:\Shiga\navigo
npm run client
```

## Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## First Time Setup

1. **Create an Account**:
   - Click "Sign up here" on the login page
   - Enter your industry name (e.g., "Acme Manufacturing")
   - Enter admin email and password
   - Click "Create Account"

2. **Upload a Map**:
   - Navigate to "Map Navigation" from the sidebar
   - Click the upload area
   - Select a floor plan image (PNG or JPG)
   - The map will appear on the canvas

3. **Create Navigation Network**:
   - Click "Add Node" to create navigation points
   - Click "Connect Nodes" to link them
   - Click "Set Delivery Point" to mark destinations

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB service is running
- Check connection string in `backend/.env`

### Port Already in Use
- Backend uses port 5000, frontend uses 3000
- Change ports in `backend/.env` and `frontend/package.json` if needed

### Dependencies Issues
- Delete `node_modules` folders
- Run `npm install` again in root, backend, and frontend

## Sample Workflow

1. Sign up with industry account
2. Upload facility map (sample provided in walkthrough)
3. Switch to "Add Node" mode
4. Click on map to create nodes at key locations:
   - Warehouse entrance
   - Assembly line stations
   - Packaging area
   - Shipping dock
5. Switch to "Edit Node" mode and add labels
6. Switch to "Connect Nodes" mode
7. Connect nodes to form navigable paths
8. Set delivery destination node

Your robot navigation system is now configured!

## Next Steps

- Integrate with ROS for actual robot control
- Implement path planning algorithms (A*, Dijkstra)
- Add real-time robot position tracking
- Export navigation graph for ML training

For detailed documentation, see README.md and walkthrough.md
