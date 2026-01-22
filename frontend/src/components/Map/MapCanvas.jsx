import React, { useRef, useEffect, useState } from 'react';

function MapCanvas({
    mapImagePath,
    nodes,
    edges,
    deliveryNodeId,
    mode,
    selectedNodes,
    onCanvasClick,
    onNodeClick,
    onNodeDrag
}) {
    const canvasRef = useRef(null);
    const [image, setImage] = useState(null);
    const [draggingNode, setDraggingNode] = useState(null);
    const [hoveredNode, setHoveredNode] = useState(null);
    const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 });

    const NODE_RADIUS = 8;
    const NODE_HOVER_RADIUS = 12;

    // Load image
    useEffect(() => {
        if (mapImagePath) {
            const img = new Image();
            img.onload = () => {
                setImage(img);
                // Set canvas size to match image
                setCanvasSize({ width: img.width, height: img.height });
            };
            img.src = mapImagePath;
        }
    }, [mapImagePath]);

    // Draw canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw map image
        if (image) {
            ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        }

        // Draw edges
        ctx.strokeStyle = '#6c7a89';
        ctx.lineWidth = 2;
        edges.forEach(edge => {
            const fromNode = nodes.find(n => n.id === edge.from);
            const toNode = nodes.find(n => n.id === edge.to);

            if (fromNode && toNode) {
                ctx.beginPath();
                ctx.moveTo(fromNode.x, fromNode.y);
                ctx.lineTo(toNode.x, toNode.y);
                ctx.stroke();
            }
        });

        // Draw nodes
        nodes.forEach(node => {
            const isDelivery = node.id === deliveryNodeId;
            const isSelected = selectedNodes.includes(node.id);
            const isHovered = hoveredNode === node.id;

            ctx.beginPath();
            ctx.arc(node.x, node.y, isHovered ? NODE_HOVER_RADIUS : NODE_RADIUS, 0, 2 * Math.PI);

            // Fill color
            if (isDelivery) {
                ctx.fillStyle = '#4a9d5f'; // Green for delivery
            } else if (isSelected) {
                ctx.fillStyle = '#d4a12a'; // Yellow for selected
            } else {
                ctx.fillStyle = '#2c5aa0'; // Blue for normal
            }
            ctx.fill();

            // Border
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Draw label if exists
            if (node.label) {
                ctx.fillStyle = '#2c3e50';
                ctx.font = '12px sans-serif';
                ctx.fillText(node.label, node.x + 12, node.y - 12);
            }
        });
    }, [image, nodes, edges, deliveryNodeId, selectedNodes, hoveredNode]);

    const getMousePos = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    };

    const findNodeAtPosition = (x, y) => {
        return nodes.find(node => {
            const distance = Math.sqrt((node.x - x) ** 2 + (node.y - y) ** 2);
            return distance <= NODE_HOVER_RADIUS;
        });
    };

    const handleMouseDown = (e) => {
        const pos = getMousePos(e);
        const node = findNodeAtPosition(pos.x, pos.y);

        if (node) {
            if (mode === 'edit' || mode === 'view') {
                setDraggingNode(node);
            } else {
                onNodeClick(node.id);
            }
        } else if (mode === 'addNode') {
            onCanvasClick(pos.x, pos.y);
        }
    };

    const handleMouseMove = (e) => {
        const pos = getMousePos(e);
        const node = findNodeAtPosition(pos.x, pos.y);

        setHoveredNode(node ? node.id : null);

        if (draggingNode && mode === 'edit') {
            onNodeDrag(draggingNode.id, { x: pos.x, y: pos.y });
        }
    };

    const handleMouseUp = () => {
        setDraggingNode(null);
    };

    return (
        <div className="map-canvas-wrapper">
            <canvas
                ref={canvasRef}
                width={canvasSize.width}
                height={canvasSize.height}
                className={`map-canvas ${draggingNode ? 'dragging' : ''}`}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                style={{
                    cursor: mode === 'addNode' ? 'crosshair' :
                        draggingNode ? 'move' :
                            hoveredNode ? 'pointer' : 'default'
                }}
            />
        </div>
    );
}

export default MapCanvas;
