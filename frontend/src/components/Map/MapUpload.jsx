import React, { useState } from 'react';

function MapUpload({ onUploadSuccess }) {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState('');

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Validate file type
        if (!['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
            setError('Only PNG and JPG files are allowed');
            return;
        }

        // Validate file size (10MB)
        if (file.size > 10 * 1024 * 1024) {
            setError('File size must be less than 10MB');
            return;
        }

        setError('');
        setUploading(true);

        const formData = new FormData();
        formData.append('map', file);

        try {
            const token = localStorage.getItem('token');
            const response = await fetch('/api/map/upload', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            });

            if (response.ok) {
                onUploadSuccess();
            } else {
                const data = await response.json();
                setError(data.error || 'Upload failed');
            }
        } catch (err) {
            setError('Network error. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="card">
            <div className="card-header">
                <h3>Upload Facility Map</h3>
            </div>
            <div className="card-body">
                {error && <div className="error-message" style={{ marginBottom: '16px' }}>{error}</div>}

                <label htmlFor="mapUpload" className="upload-section">
                    <input
                        id="mapUpload"
                        type="file"
                        accept="image/png,image/jpeg,image/jpg"
                        onChange={handleFileChange}
                        disabled={uploading}
                    />
                    <div>
                        <p style={{ fontSize: '18px', marginBottom: '8px' }}>
                            {uploading ? '📤 Uploading...' : '📁 Click to upload map'}
                        </p>
                        <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>
                            Supported formats: PNG, JPG (max 10MB)
                        </p>
                    </div>
                </label>
            </div>
        </div>
    );
}

export default MapUpload;
