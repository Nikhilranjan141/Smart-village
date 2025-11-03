
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSignInAlt, faUser, faLock } from '@fortawesome/free-solid-svg-icons';
import '../../assets/styles/Dashboard.css';

const LoginPage = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError(''); // Clear error when typing
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        console.log('Attempting login with:', formData); // Debug log
        
        // Simple validation
        if (!formData.username || !formData.password) {
            setError('Please enter both username and password');
            return;
        }

        // Check credentials (case-insensitive for username)
        if (formData.username.toLowerCase() === 'admin' && formData.password === 'admin123') {
            console.log('✅ Login successful!');
            
            // Set localStorage
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userId', formData.username);
            
            // Navigate to admin
            navigate('/admin');
            
            // Reload to update App state
            setTimeout(() => {
                window.location.reload();
            }, 100);
        } else {
            console.log('❌ Login failed');
            setError('❌ Invalid credentials! Try: admin / admin123');
        }
    };

    return (
        <div className="login-container">
            <div className="login-card card">
                <h2>
                    <FontAwesomeIcon icon={faSignInAlt} /> {t('login') || 'Login'}
                </h2>
                
                {error && (
                    <div style={{
                        backgroundColor: '#ffebee',
                        color: '#c62828',
                        padding: '12px',
                        borderRadius: '6px',
                        marginBottom: '15px',
                        fontWeight: '500'
                    }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <FontAwesomeIcon icon={faUser} />
                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            value={formData.username}
                            onChange={handleChange}
                            autoComplete="username"
                        />
                    </div>
                    
                    <div className="input-group">
                        <FontAwesomeIcon icon={faLock} />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            autoComplete="current-password"
                        />
                    </div>
                    
                    <button type="submit" className="login-submit-btn">
                        {t('login') || 'Login'}
                    </button>
                </form>
                
                <div className="login-info">
                    <p>Only for authorized government personnel</p>
                    <div style={{
                        marginTop: '15px',
                        padding: '12px',
                        background: '#e3f2fd',
                        borderRadius: '6px',
                        fontSize: '0.9rem'
                    }}>
                        <strong>🔑 Demo Login:</strong><br/>
                        Username: <code style={{ background: '#fff', padding: '2px 6px', borderRadius: '3px' }}>admin</code><br/>
                        Password: <code style={{ background: '#fff', padding: '2px 6px', borderRadius: '3px' }}>admin123</code>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;





