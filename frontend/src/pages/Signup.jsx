import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import AuthContext from "../context/AuthContext";

const Signup = () => {
    const { register } = useContext(AuthContext);
    const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "intern" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        const res = await register(formData);
        if (!res.success) {
            setError(res.message);
        } else {
            // Check if it was an admin auto-login (not expected for intern signup usually, but logic depends on AuthContext)
            // Actually AuthContext register logs in automatically. 
            // For intern (approval needed), we might expect a specific response or handle it in AuthContext.
            // Let's rely on AuthContext return. 
            // If role is intern, it might fail login due to !isApproved.
            // We need to check how AuthContext handles register response.
        }
    };

    // Modified submit to handle the "Pending Approval" state better
    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        const res = await register(formData);

        if (res.success) {
            // If successful, AuthContext might have redirected. 
            // But for interns, they are NOT approved, so login inside register might fail or we shouldn't login?
            // Actually, backend register endpoint RETURNS a token even if not approved? 
            // Wait, looking at backend: register returns token. 
            // Login endpoint checks approval. Register endpoint DOES NOT check approval before returning token.
            // So specific requirement: "Admin can approve". 
            // If I register, I get a token. I am logged in. 
            // BUT, if I try to access protected route? 
            // Start -> Signup -> Get Token -> Redirect to InternDashboard.
            // Issue: Intern Dashboard works because we have a token. 
            // We need to Block access or show "Pending" on dashboard. 
            // OR, Backend register should NOT return token for interns?
            // PROPOSED CHANGE: Backend register should NOT return token for intern.
            // Let's check backend auth.js again.
        } else {
            setError(res.message);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
                <h2 className="text-center" style={{ marginBottom: '2rem' }}>Create Account</h2>
                {error && <div className="text-danger text-center" style={{ marginBottom: '1rem' }}>{error}</div>}
                <form onSubmit={handleRegister}>
                    <div className="input-group">
                        <label className="input-label">Full Name</label>
                        <input className="input-field" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Email Address</label>
                        <input type="email" className="input-field" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                    </div>
                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <input type="password" className="input-field" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} required />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Sign Up</button>
                    <div className="text-center mt-4">
                        <Link to="/" style={{ color: '#6366f1', textDecoration: 'none' }}>Already have an account? Login</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;
