import React from 'react';

function Settings() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    return (
        <div>
            <div className="content-header">
                <h1>Settings</h1>
            </div>
            <div className="content-body">
                <div className="card">
                    <div className="card-header">
                        <h3>Industry Profile</h3>
                    </div>
                    <div className="card-body">
                        <div className="form-group" style={{ marginBottom: '16px' }}>
                            <label>Industry Name</label>
                            <input
                                type="text"
                                value={user.industryName}
                                disabled
                                style={{ backgroundColor: '#f5f7fa' }}
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '16px' }}>
                            <label>Admin Email</label>
                            <input
                                type="email"
                                value={user.email}
                                disabled
                                style={{ backgroundColor: '#f5f7fa' }}
                            />
                        </div>

                        <div className="form-group">
                            <label>Role</label>
                            <input
                                type="text"
                                value={user.role}
                                disabled
                                style={{ backgroundColor: '#f5f7fa' }}
                            />
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-header">
                        <h3>System Information</h3>
                    </div>
                    <div className="card-body">
                        <p><strong>Version:</strong> 1.0.0</p>
                        <p><strong>Platform:</strong> Navigo Industrial Navigation System</p>
                        <p><strong>Purpose:</strong> Indoor robot navigation and delivery management</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Settings;
