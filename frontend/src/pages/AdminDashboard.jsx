import { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import axios from "axios";
import ProfileModal from "../components/ProfileModal";

const AdminDashboard = () => {
    const { logout, user } = useContext(AuthContext);
    const [showProfile, setShowProfile] = useState(false);
    const [tasks, setTasks] = useState([]);
    const [interns, setInterns] = useState([]);
    const [pendingInterns, setPendingInterns] = useState([]);
    const [newTask, setNewTask] = useState({
        title: "",
        description: "",
        assignedTo: "",
        dueDate: ""
    });
    const [msg, setMsg] = useState("");

    const apiStr = process.env.REACT_APP_API_URL || 'http://localhost:5000';

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const tasksRes = await axios.get(`${apiStr}/api/tasks`);
            setTasks(tasksRes.data);
            const internsRes = await axios.get(`${apiStr}/api/users/interns`);
            setInterns(internsRes.data);
            const pendingRes = await axios.get(`${apiStr}/api/users/pending`);
            setPendingInterns(pendingRes.data);
        } catch (error) {
            console.error("Error fetching data", error);
        }
    };

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${apiStr}/api/tasks`, newTask);
            setMsg("Task assigned successfully!");
            setNewTask({ title: "", description: "", assignedTo: "", dueDate: "" });
            fetchData();
        } catch (error) {
            setMsg("Error creating task.");
        }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm("Are you sure?")) return;
        try {
            await axios.delete(`${apiStr}/api/tasks/${id}`);
            fetchData();
        } catch (error) {
            console.error(error);
        }
    };

    const handleApprove = async (id) => {
        try {
            await axios.put(`${apiStr}/api/users/${id}/approve`);
            fetchData();
            setMsg("Intern Approved!");
        } catch (error) {
            console.error(error);
        }
    };

    const handleReject = async (id) => {
        if (!window.confirm("Reject this user?")) return;
        try {
            await axios.delete(`${apiStr}/api/users/${id}`);
            fetchData();
            setMsg("Intern Rejected/Deleted.");
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '2rem auto', padding: '0 1rem' }}>
            <div className="card" style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ margin: 0 }}>Admin Dashboard</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <span>Hello, {user?.name}</span>
                    <button onClick={logout} className="btn" style={{ backgroundColor: '#dc2626', color: 'white' }}>Logout</button>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem' }}>
                <div>
                    {/* Pending Approvals Section */}
                    <div className="card" style={{ marginBottom: '2rem', border: '1px solid #eab308' }}>
                        <h3 style={{ color: '#eab308' }}>Pending Approvals</h3>
                        {pendingInterns.length === 0 ? <p>No pending approvals.</p> : (
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {pendingInterns.map(intern => (
                                    <li key={intern._id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #334155', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div>
                                            <div style={{ fontWeight: 'bold' }}>{intern.name}</div>
                                            <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{intern.email}</div>
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button onClick={() => handleApprove(intern._id)} className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', backgroundColor: '#16a34a' }}>✓</button>
                                            <button onClick={() => handleReject(intern._id)} className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem', backgroundColor: '#dc2626' }}>✕</button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="card">
                        <h3>Assign New Task</h3>
                        {msg && <p className={msg.includes("Error") ? "text-danger" : "text-primary"}>{msg}</p>}
                        <form onSubmit={handleCreateTask}>
                            <div className="input-group">
                                <label className="input-label">Title</label>
                                <input className="input-field" value={newTask.title} onChange={e => setNewTask({ ...newTask, title: e.target.value })} required />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Description</label>
                                <textarea className="input-field" rows="3" value={newTask.description} onChange={e => setNewTask({ ...newTask, description: e.target.value })} required></textarea>
                            </div>
                            <div className="input-group">
                                <label className="input-label">Assign To</label>
                                <select className="input-field" value={newTask.assignedTo} onChange={e => setNewTask({ ...newTask, assignedTo: e.target.value })} required>
                                    <option value="">Select Intern</option>
                                    {interns.map(intern => (
                                        <option key={intern._id} value={intern._id}>{intern.name} ({intern.email})</option>
                                    ))}
                                </select>
                            </div>
                            <div className="input-group">
                                <label className="input-label">Due Date</label>
                                <input type="date" className="input-field" value={newTask.dueDate} onChange={e => setNewTask({ ...newTask, dueDate: e.target.value })} />
                            </div>
                            <button className="btn btn-primary" style={{ width: '100%' }}>Assign Task</button>
                        </form>
                    </div>

                    <div className="card" style={{ marginTop: '2rem' }}>
                        <h3>Registered Interns</h3>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {interns.map(intern => (
                                <li key={intern._id} style={{ padding: '0.5rem 0', borderBottom: '1px solid #334155', display: 'flex', justifyContent: 'space-between' }}>
                                    {intern.name}
                                    <button onClick={() => handleReject(intern._id)} className="btn" style={{ padding: '0.1rem 0.4rem', fontSize: '0.7rem', backgroundColor: '#dc2626' }}>Delete</button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="card">
                    <h3>All Tasks</h3>
                    {tasks.length === 0 ? <p>No tasks found.</p> : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {tasks.map(task => (
                                <div key={task._id} style={{ padding: '1rem', backgroundColor: '#334155', borderRadius: '0.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <h4 style={{ margin: 0 }}>{task.title}</h4>
                                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                            <span style={{
                                                padding: '0.25rem 0.5rem',
                                                borderRadius: '0.25rem',
                                                fontSize: '0.875rem',
                                                backgroundColor: task.status === 'completed' ? '#16a34a' : task.status === 'in-progress' ? '#ca8a04' : '#64748b'
                                            }}>
                                                {task.status}
                                            </span>
                                            <button onClick={() => handleDeleteTask(task._id)} className="btn" style={{ padding: '0.25rem', backgroundColor: 'transparent', color: '#ef4444' }}>🗑</button>
                                        </div>
                                    </div>
                                    <p style={{ margin: '0.5rem 0', color: '#cbd5e1' }}>{task.description}</p>
                                    <div style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
                                        Assigned to: {task.assignedTo?.name || 'Unknown'} | Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
