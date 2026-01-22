import React, { useState, useEffect } from 'react';

function Overview() {
    const [mapData, setMapData] = useState(null);
    const [loading, setLoading] = useState(true);
    const user = JSON.parse(localStorage.getItem('user') || '{}');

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
                <h1>Dashboard Overview</h1>
            </div>
            <div className="content-body">
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-label">Industry</div>
                        <div className="stat-value" style={{ fontSize: '18px' }}>
                            {user.industryName}
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-label">Map Status</div>
                        <div className="stat-value" style={{ fontSize: '18px' }}>
                            {mapData?.mapImagePath ? '✓ Uploaded' : '✗ Not Uploaded'}
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-label">Total Nodes</div>
                        <div className="stat-value">
                            {mapData?.nodes?.length || 0}
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-label">Total Connections</div>
                        <div className="stat-value">
                            {mapData?.edges?.length || 0}
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-label">Delivery Point</div>
                        <div className="stat-value" style={{ fontSize: '18px' }}>
                            {mapData?.deliveryNodeId ? '✓ Set' : '✗ Not Set'}
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <h3>Quick Start</h3>
                    </div>
                    <div className="card-body">
                        {!mapData?.mapImagePath ? (
                            <p>
                                📍 <strong>Step 1:</strong> Upload your facility floor map in the Map Navigation section.
                            </p>
                        ) : !mapData?.nodes?.length ? (
                            <p>
                                📍 <strong>Step 2:</strong> Create navigation nodes on your map to mark key locations.
                            </p>
                        ) : !mapData?.edges?.length ? (
                            <p>
                                📍 <strong>Step 3:</strong> Connect nodes to create navigable robot paths.
                            </p>
                        ) : !mapData?.deliveryNodeId ? (
                            <p>
                                📍 <strong>Step 4:</strong> Set a delivery destination point for robot operations.
                            </p>
                        ) : (
                            <p>
                                ✅ <strong>All set!</strong> Your navigation system is configured and ready.
                            </p>
                        )}
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <h3>System Information</h3>
                    </div>
                    <div className="card-body">
                        <p><strong>Admin Email:</strong> {user.email}</p>
                        <p><strong>Role:</strong> {user.role}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Overview;
