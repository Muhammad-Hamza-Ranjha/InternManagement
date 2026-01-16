import { useState, useContext } from "react";
import axios from "axios";
import AuthContext from "../context/AuthContext";

const ProfileModal = ({ onClose }) => {
    const { user, setUser } = useContext(AuthContext);
    const [formData, setFormData] = useState({
        name: user?.name || "",
        email: user?.email || "",
        password: ""
    });
    const [msg, setMsg] = useState("");

    const apiStr = process.env.REACT_APP_API_URL || 'http://localhost:5000';

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.put(`${apiStr}/api/users/profile`, formData);

            // Update context user data
            const updatedUser = {
                ...user,
                name: res.data.name,
                email: res.data.email
            };
            // Ideally we should decode the new token or update the user state logic in context to accept partial updates or re-decode
            // The backend returns a new token. Let's use it.
            if (res.data.token) {
                localStorage.setItem("token", res.data.token);
                axios.defaults.headers.common["Authorization"] = `Bearer ${res.data.token}`;
                // We need to trigger a reload or update context. 
                // AuthContext doesn't expose a 'setUser' that re-decodes easily without page reload or manual set.
                // We passed 'setUser' in context? Let's check AuthContext.js
                // Yes, I saw setUser was used in AuthContext but verify if it is exported in value.
            }

            setMsg("Profile updated successfully! Reloading...");
            setTimeout(() => {
                window.location.reload(); // Simple way to refresh state
            }, 1000);
        } catch (error) {
            setMsg("Error updating profile.");
        }
    };

    return (
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px', position: 'relative' }}>
                <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'none', border: 'none', color: 'white', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
                <h3 style={{ marginTop: 0 }}>Update Profile</h3>
                {msg && <p className={msg.includes("Error") ? "text-danger" : "text-primary"}>{msg}</p>}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label">Name</label>
                        <input className="input-field" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Email</label>
                        <input type="email" className="input-field" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                    </div>
                    <div className="input-group">
                        <label className="input-label">New Password (leave blank to keep)</label>
                        <input type="password" className="input-field" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} />
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%' }}>Save Changes</button>
                </form>
            </div>
        </div>
    );
};

export default ProfileModal;
