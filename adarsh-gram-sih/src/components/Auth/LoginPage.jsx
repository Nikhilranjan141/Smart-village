// import React from 'react';
// import { useTranslation } from 'react-i18next';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faSignInAlt, faUser, faLock } from '@fortawesome/free-solid-svg-icons';
// import '../../assets/styles/Dashboard.css'; // कॉमन स्टाइलिंग

// const LoginPage = () => {
//     const { t } = useTranslation();

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         // यहाँ लॉगिन लॉजिक जाएगा
//         alert("Login Attempted. (Dummy Logic)"); 
//     };

//     return (
//         <div className="login-container">
//             <div className="login-card card">
//                 <h2><FontAwesomeIcon icon={faSignInAlt} /> {t('login')}</h2>
//                 <form onSubmit={handleSubmit}>
//                     <div className="input-group">
//                         <FontAwesomeIcon icon={faUser} />
//                         <input type="text" placeholder="Username / User ID" required />
//                     </div>
//                     <div className="input-group">
//                         <FontAwesomeIcon icon={faLock} />
//                         <input type="password" placeholder="Password" required />
//                     </div>
//                     <button type="submit" className="login-submit-btn">
//                         {t('login')}
//                     </button>
//                 </form>
//                 <div className="login-info">
//                     <p>Only for authorized government personnel (Gram Sewak, BDO, etc.).</p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default LoginPage;








// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faSignInAlt, faUser, faLock } from '@fortawesome/free-solid-svg-icons';
// import '../../assets/styles/Dashboard.css';

// const LoginPage = () => {
//     const { t } = useTranslation();
//     const navigate = useNavigate();
//     const [username, setUsername] = useState('');
//     const [password, setPassword] = useState('');
//     const [error, setError] = useState('');
//     const [loading, setLoading] = useState(false);

//     const handleSubmit = (e) => {
//         e.preventDefault();
//         setError('');
//         setLoading(true);

//         // Demo credentials - Production mein ye API call hoga
//         setTimeout(() => {
//             if (username === 'admin' && password === 'admin123') {
//                 // Login successful
//                 localStorage.setItem('isLoggedIn', 'true');
//                 localStorage.setItem('userId', username);
//                 navigate('/admin');
//             } else {
//                 setError(t('login_failed') || 'Invalid username or password');
//             }
//             setLoading(false);
//         }, 500);
//     };

//     return (
//         <div className="login-container">
//             <div className="login-card card">
//                 <h2>
//                     <FontAwesomeIcon icon={faSignInAlt} /> {t('login')}
//                 </h2>
                
//                 {error && (
//                     <div className="error-message" style={{
//                         backgroundColor: '#ffebee',
//                         color: '#c62828',
//                         padding: '10px',
//                         borderRadius: '4px',
//                         marginBottom: '15px'
//                     }}>
//                         {error}
//                     </div>
//                 )}

//                 <form onSubmit={handleSubmit}>
//                     <div className="input-group">
//                         <FontAwesomeIcon icon={faUser} />
//                         <input
//                             type="text"
//                             placeholder="Username (demo: admin)"
//                             value={username}
//                             onChange={(e) => setUsername(e.target.value)}
//                             required
//                             disabled={loading}
//                         />
//                     </div>
//                     <div className="input-group">
//                         <FontAwesomeIcon icon={faLock} />
//                         <input
//                             type="password"
//                             placeholder="Password (demo: admin123)"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             required
//                             disabled={loading}
//                         />
//                     </div>
//                     <button 
//                         type="submit" 
//                         className="login-submit-btn"
//                         disabled={loading}
//                     >
//                         {loading ? t('logging_in') || 'Logging in...' : t('login')}
//                     </button>
//                 </form>
//                 <div className="login-info">
//                     <p>Only for authorized government personnel (Gram Sewak, BDO, etc.).</p>
//                     <p style={{ marginTop: '10px', fontSize: '0.9em', color: '#666' }}>
//                         Demo: username: <strong>admin</strong>, password: <strong>admin123</strong>
//                     </p>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default LoginPage;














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