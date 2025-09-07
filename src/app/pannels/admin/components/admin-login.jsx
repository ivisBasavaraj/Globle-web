import { useState } from "react";
import { useNavigate } from "react-router-dom";
import processLogin from "../../../form-processing/login";
import { formType } from "../../../../globals/constants";
import { adminRoute, admin } from "../../../../globals/route-names";
import "./admin-login.css";

function AdminLogin() {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleAdminLogin = async (event) => {
        event.preventDefault();
        
        // Client-side validation
        if (!username.trim()) {
            setError('Email is required');
            return;
        }
        if (!password.trim()) {
            setError('Password is required');
            return;
        }
        
        setLoading(true);
        setError('');
        
        await processLogin(
            {
                type: formType.LOGIN_ADMIN,
                username: username,
                password: password
            },
            (result) => {
                setLoading(false);
                if (result.success) {
                    // Store user data for admin panel
                    localStorage.setItem('user', JSON.stringify(result.user));
                    localStorage.setItem('userRole', result.user.role);
                    localStorage.setItem('isAdminLoggedIn', 'true');
                    
                    navigate(adminRoute(admin.DASHBOARD));
                } else {
                    setError(result.message || 'Login failed');
                }
            }
        );
    };

    return (
        <div className="admin-login-wrapper">
            <div className="admin-login-container">
                <div className="admin-login-card">
                    <div className="admin-login-header">
                        <h2>Admin Login</h2>
                        <p>Access the administrative panel</p>
                    </div>
                    
                    <form onSubmit={handleAdminLogin} className="admin-login-form">
                        {error && (
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                        )}
                        
                        <div className="form-group">
                            <label htmlFor="admin-email">Email Address</label>
                            <input
                                id="admin-email"
                                name="username"
                                type="email"
                                required
                                className="form-control"
                                placeholder="Enter your email"
                                value={username}
                                onChange={(event) => setUsername(event.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="admin-password">Password</label>
                            <input
                                id="admin-password"
                                name="password"
                                type="password"
                                className="form-control"
                                required
                                placeholder="Enter your password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                            />
                        </div>

                        <div className="form-group">
                            <button
                                type="submit"
                                className="admin-login-btn"
                                disabled={loading}
                            >
                                {loading ? 'Logging in...' : 'Login'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default AdminLogin;