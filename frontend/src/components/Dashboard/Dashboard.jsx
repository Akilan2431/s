import React, { useState } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Overview from './Overview';
import MapNavigation from '../Map/MapNavigation';
import Settings from './Settings';

function Dashboard({ onLogout }) {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    return (
        <div className="dashboard-container">
            <div className="sidebar">
                <div className="sidebar-header">
                    <h2>Navigo</h2>
                    <p>{user.industryName}</p>
                </div>

                <nav className="sidebar-nav">
                    <NavLink
                        to="/dashboard/overview"
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        Dashboard
                    </NavLink>
                    <NavLink
                        to="/dashboard/map"
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        Map Navigation
                    </NavLink>
                    <NavLink
                        to="/dashboard/settings"
                        className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                    >
                        Settings
                    </NavLink>
                </nav>

                <div className="sidebar-footer">
                    <button className="btn btn-secondary" onClick={onLogout} style={{ width: '100%' }}>
                        Logout
                    </button>
                </div>
            </div>

            <div className="main-content">
                <Routes>
                    <Route path="/" element={<Overview />} />
                    <Route path="/overview" element={<Overview />} />
                    <Route path="/map" element={<MapNavigation />} />
                    <Route path="/settings" element={<Settings />} />
                </Routes>
            </div>
        </div>
    );
}

export default Dashboard;
