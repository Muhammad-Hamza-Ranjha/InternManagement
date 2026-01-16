import { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import axios from "axios";
import ProfileModal from "../components/ProfileModal";

const InternDashboard = () => {
    const { logout, user } = useContext(AuthContext);
    const [showProfile, setShowProfile] = useState(false);
    const [tasks, setTasks] = useState([]);
    const [msg, setMsg] = useState("");

    const apiStr = process.env.REACT_APP_API_URL || 'http://localhost:5000';

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const res = await axios.get(`${apiStr}/api/tasks`);
            setTasks(res.data);
        } catch (error) {
            console.error(error);
        }
    };

    const updateStatus = async (taskId, newStatus) => {
        try {
            await axios.put(`${apiStr}/api/tasks/${taskId}`, { status: newStatus });
            setTasks(tasks.map(t => t._id === taskId ? { ...t, status: newStatus } : t));
            setMsg("Status updated!");
            setTimeout(() => setMsg(""), 3000);
        } catch (error) {
            setMsg("Error updating status.");
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'completed': return '#16a34a'; // Green
            case 'in-progress': return '#ca8a04'; // Yellow
            default: return '#64748b'; // Gray
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '2rem auto', padding: '0 1rem' }}>
            {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
            <div className="card" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>Intern Dashboard</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontWeight: 'bold' }}>{user?.name}</div>
                        <button onClick={() => setShowProfile(true)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', fontSize: '0.8rem', textDecoration: 'underline' }}>Edit Profile</button>
                    </div>
                    <button onClick={logout} className="btn" style={{ backgroundColor: '#dc2626', color: 'white' }}>Logout</button>
                </div>
            </div>

            {msg && <div className="card" style={{ marginBottom: '1rem', padding: '1rem', backgroundColor: '#334155', textAlign: 'center' }}>{msg}</div>}

            <div className="card">
                <h3>My Tasks</h3>
                {tasks.length === 0 ? <p>No tasks assigned yet.</p> : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {tasks.map(task => (
                            <div key={task._id} style={{ padding: '1rem', backgroundColor: '#334155', borderRadius: '0.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <h4 style={{ margin: 0 }}>{task.title}</h4>
                                    <span style={{
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '0.25rem',
                                        fontSize: '0.875rem',
                                        backgroundColor: getStatusColor(task.status)
                                    }}>
                                        {task.status}
                                    </span>
                                </div>
                                <p style={{ margin: '0 0 1rem 0', color: '#cbd5e1' }}>{task.description}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
                                        Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}
                                    </div>
                                    <div>
                                        {task.status !== 'in-progress' && task.status !== 'completed' && (
                                            <button onClick={() => updateStatus(task._id, 'in-progress')} className="btn" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem', marginRight: '0.5rem', backgroundColor: '#ca8a04' }}>Start</button>
                                        )}
                                        {task.status !== 'completed' && (
                                            <button onClick={() => updateStatus(task._id, 'completed')} className="btn" style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem', backgroundColor: '#16a34a' }}>Complete</button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default InternDashboard;
