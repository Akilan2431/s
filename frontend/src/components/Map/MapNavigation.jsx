import React, { useState, useEffect } from 'react';
import MapUpload from './MapUpload';
import MapCanvas from './MapCanvas';

function MapNavigation() {
    const [mapData, setMapData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [mode, setMode] = useState('view'); // view, addNode, connect, delivery
    const [selectedNodes, setSelectedNodes] = useState([]);
    const [editingNode, setEditingNode] = useState(null);

    useEffect(() => {
        fetchMapData();
    }, []);

    const fetchMapData = async () => {
        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/map', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setMapData(data);
            }
        } catch (error) {
            console.error('Error fetching map data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleMapUploaded = () => {
        fetchMapData();
    };

    const handleCreateNode = async (x, y) => {
        const nodeId = `N_${Date.now()}`;
        const token = localStorage.getItem('token');

        try {
            const response = await fetch('/api/nodes', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ id: nodeId, x, y, label: '' })
            });

            if (response.ok) {
                fetchMapData();
            }
        } catch (error) {
            console.error('Error creating node:', error);
        }
    };

    const handleUpdateNode = async (nodeId, updates) => {
        const token = localStorage.getItem('token');

        try {
            const response = await fetch(`/api/nodes/${nodeId}`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updates)
            });

            if (response.ok) {
                fetchMapData();
            }
        } catch (error) {
            console.error('Error updating node:', error);
        }
    };

    const handleDeleteNode = async (nodeId) => {
        const token = localStorage.getItem('token');

        try {
            const response = await fetch(`/api/nodes/${nodeId}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.ok) {
                fetchMapData();
                setEditingNode(null);
            }
        } catch (error) {
            console.error('Error deleting node:', error);
        }
    };

    const handleConnectNodes = async (fromId, toId) => {
        const token = localStorage.getItem('token');

        try {
            const response = await fetch('/api/nodes/connect', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ from: fromId, to: toId })
            });

            if (response.ok) {
                fetchMapData();
                setSelectedNodes([]);
                setMode('view');
            }
        } catch (error) {
            console.error('Error connecting nodes:', error);
        }
    };

    const handleSetDeliveryNode = async (nodeId) => {
        const token = localStorage.getItem('token');

        try {
            const response = await fetch('/api/nodes/delivery', {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ nodeId })
            });

            if (response.ok) {
                fetchMapData();
            }
        } catch (error) {
            console.error('Error setting delivery node:', error);
        }
    };

    const handleNodeClick = (nodeId) => {
        if (mode === 'connect') {
            const newSelected = [...selectedNodes, nodeId];
            setSelectedNodes(newSelected);

            if (newSelected.length === 2) {
                handleConnectNodes(newSelected[0], newSelected[1]);
            }
        } else if (mode === 'delivery') {
            handleSetDeliveryNode(nodeId);
            setMode('view');
        } else if (mode === 'edit') {
            const node = mapData.nodes.find(n => n.id === nodeId);
            setEditingNode(node);
        }
    };

    if (loading) {
        return (
            <div className="content-body">
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div>
            <div className="content-header">
                <h1>Map Navigation</h1>
            </div>
            <div className="content-body">
                {!mapData?.mapImagePath ? (
                    <MapUpload onUploadSuccess={handleMapUploaded} />
                ) : (
                    <div className="map-container">
                        <div className="map-toolbar">
                            <button
                                className={`mode-btn ${mode === 'view' ? 'active' : ''}`}
                                onClick={() => setMode('view')}
                            >
                                View Mode
                            </button>
                            <button
                                className={`mode-btn ${mode === 'addNode' ? 'active' : ''}`}
                                onClick={() => setMode('addNode')}
                            >
                                Add Node
                            </button>
                            <button
                                className={`mode-btn ${mode === 'edit' ? 'active' : ''}`}
                                onClick={() => setMode('edit')}
                            >
                                Edit Node
                            </button>
                            <button
                                className={`mode-btn ${mode === 'connect' ? 'active' : ''}`}
                                onClick={() => {
                                    setMode('connect');
                                    setSelectedNodes([]);
                                }}
                            >
                                Connect Nodes
                                {selectedNodes.length > 0 && ` (${selectedNodes.length}/2)`}
                            </button>
                            <button
                                className={`mode-btn ${mode === 'delivery' ? 'active' : ''}`}
                                onClick={() => setMode('delivery')}
                            >
                                Set Delivery Point
                            </button>
                        </div>

                        <MapCanvas
                            mapImagePath={mapData.mapImagePath}
                            nodes={mapData.nodes}
                            edges={mapData.edges}
                            deliveryNodeId={mapData.deliveryNodeId}
                            mode={mode}
                            selectedNodes={selectedNodes}
                            onCanvasClick={handleCreateNode}
                            onNodeClick={handleNodeClick}
                            onNodeDrag={handleUpdateNode}
                        />

                        {editingNode && (
                            <div className="modal-overlay" onClick={() => setEditingNode(null)}>
                                <div className="modal" onClick={(e) => e.stopPropagation()}>
                                    <div className="modal-header">
                                        <h3>Edit Node</h3>
                                    </div>
                                    <div className="form-group">
                                        <label>Node ID</label>
                                        <input type="text" value={editingNode.id} disabled />
                                    </div>
                                    <div className="form-group">
                                        <label>Label</label>
                                        <input
                                            type="text"
                                            value={editingNode.label}
                                            onChange={(e) => setEditingNode({ ...editingNode, label: e.target.value })}
                                            placeholder="Enter location name"
                                        />
                                    </div>
                                    <div className="modal-footer">
                                        <button
                                            className="btn btn-danger"
                                            onClick={() => {
                                                if (window.confirm('Delete this node and all its connections?')) {
                                                    handleDeleteNode(editingNode.id);
                                                }
                                            }}
                                        >
                                            Delete
                                        </button>
                                        <button
                                            className="btn btn-secondary"
                                            onClick={() => setEditingNode(null)}
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            className="btn btn-primary"
                                            onClick={() => {
                                                handleUpdateNode(editingNode.id, { label: editingNode.label });
                                                setEditingNode(null);
                                            }}
                                        >
                                            Save
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default MapNavigation;
