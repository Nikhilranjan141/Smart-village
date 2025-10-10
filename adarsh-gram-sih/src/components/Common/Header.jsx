import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGlobe, faSignInAlt, faCaretDown } from '@fortawesome/free-solid-svg-icons';
import { useTranslation } from 'react-i18next'; 
import '../../assets/styles/Header.css'; 

const Header = () => {
    const { t, i18n } = useTranslation();

    const changeLanguage = (lng) => {
        // i18n लाइब्रेरी भाषा बदलती है और इसे localStorage में सेव करती है
        i18n.changeLanguage(lng);
    };

    // मेन्यू लिंक्स
    const navLinks = [
        { path: "/", labelKey: "home" },
        { path: "/about", labelKey: "about" },
        { path: "/reports", labelKey: "reports", dropdown: [
            { path: "/reports/village", label: "Village Reports" },
            { path: "/reports/district", label: "District Reports" }
        ]},
        { path: "/gallery", labelKey: "gallery" },
        { path: "/downloads", labelKey: "downloads" },
        { path: "/contact", labelKey: "contact" }
    ];

    return (
        <header className="main-header">
            <div className="header-top">
                <div className="logo-title">
                    {/* Public फ़ोल्डर से logo.png लोड करें */}
                    <img src="/logo.png" alt="Project Logo" className="logo" />
                    <h1>{t('project_title')}</h1>
                </div>
            </div>

            <nav className="main-nav">
                <ul className="nav-links">
                    {navLinks.map(link => (
                        <li key={link.labelKey} className={link.dropdown ? "dropdown" : ""}>
                            <Link to={link.path}>
                                {t(link.labelKey)} 
                                {link.dropdown && <FontAwesomeIcon icon={faCaretDown} className="dropdown-icon" />}
                            </Link>
                            {link.dropdown && (
                                <ul className="dropdown-menu">
                                    {link.dropdown.map(item => (
                                        <li key={item.path}>
                                            <Link to={item.path}>{item.label}</Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                    
                    {/* Language Selector */}
                    <li className="language-selector">
                        <FontAwesomeIcon icon={faGlobe} className="globe-icon" />
                        <div className="language-btn-group">
                            <button onClick={() => changeLanguage('en')} className={i18n.language === 'en' ? 'active-lang' : ''}>EN</button>
                            <button onClick={() => changeLanguage('hi')} className={i18n.language === 'hi' ? 'active-lang' : ''}>HI</button>
                        </div>
                    </li>

                    {/* Login Button */}
                    <li className="login-item">
                        <Link to="/login" className="login-button">
                            <FontAwesomeIcon icon={faSignInAlt} /> {t('login')}
                        </Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;







// import React, { useState, useEffect, useRef } from 'react';
// import { Link, useLocation, useNavigate } from 'react-router-dom';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { 
//   faGlobe, faSignInAlt, faCaretDown, faUser, 
//   faBell, faSearch, faBars, faTimes, faHome,
//   faChartLine, faImages, faDownload, faEnvelope,
//   faSignOutAlt, faCog, faUserCircle, faMoon, faSun
// } from '@fortawesome/free-solid-svg-icons';
// import { useTranslation } from 'react-i18next'; 
// import '../../assets/styles/Header.css'; 

// const Header = () => {
//     const { t, i18n } = useTranslation();
//     const location = useLocation();
//     const navigate = useNavigate();
//     const [isMenuOpen, setIsMenuOpen] = useState(false);
//     const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
//     const [isScrolled, setIsScrolled] = useState(false);
//     const [searchQuery, setSearchQuery] = useState('');
//     const [notifications, setNotifications] = useState([]);
//     const [darkMode, setDarkMode] = useState(false);
//     const dropdownRef = useRef(null);
//     const userMenuRef = useRef(null);

//     // Scroll effect
//     useEffect(() => {
//         const handleScroll = () => {
//             setIsScrolled(window.scrollY > 50);
//         };
//         window.addEventListener('scroll', handleScroll);
//         return () => window.removeEventListener('scroll', handleScroll);
//     }, []);

//     // Close dropdowns when clicking outside
//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//                 setIsMenuOpen(false);
//             }
//             if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
//                 setIsUserMenuOpen(false);
//             }
//         };
//         document.addEventListener('mousedown', handleClickOutside);
//         return () => document.removeEventListener('mousedown', handleClickOutside);
//     }, []);

//     // Sample notifications
//     useEffect(() => {
//         setNotifications([
//             { id: 1, message: 'New village evaluation submitted', time: '5 min ago', read: false },
//             { id: 2, message: 'Project report generated successfully', time: '1 hour ago', read: false },
//             { id: 3, message: 'System maintenance scheduled', time: '2 hours ago', read: true }
//         ]);
//     }, []);

//     const changeLanguage = (lng) => {
//         i18n.changeLanguage(lng);
//         localStorage.setItem('preferred-language', lng);
//     };

//     const toggleDarkMode = () => {
//         setDarkMode(!darkMode);
//         document.body.classList.toggle('dark-mode');
//         localStorage.setItem('dark-mode', !darkMode);
//     };

//     const handleSearch = (e) => {
//         e.preventDefault();
//         if (searchQuery.trim()) {
//             navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
//             setSearchQuery('');
//         }
//     };

//     const markNotificationAsRead = (id) => {
//         setNotifications(notifications.map(notif => 
//             notif.id === id ? { ...notif, read: true } : notif
//         ));
//     };

//     const clearAllNotifications = () => {
//         setNotifications([]);
//     };

//     const unreadNotificationsCount = notifications.filter(n => !n.read).length;

//     // Dynamic navigation links based on user role
//     const getNavLinks = () => {
//         const baseLinks = [
//             { 
//                 path: "/", 
//                 labelKey: "home", 
//                 icon: faHome,
//                 exact: true 
//             },
//             { 
//                 path: "/dashboard", 
//                 labelKey: "dashboard", 
//                 icon: faChartLine 
//             },
//             { 
//                 path: "/adarsh-gram", 
//                 labelKey: "adarsh_gram", 
//                 icon: faHome 
//             },
//             { 
//                 path: "/reports", 
//                 labelKey: "reports", 
//                 icon: faChartLine,
//                 dropdown: [
//                     { path: "/reports/village", label: "Village Reports", icon: faHome },
//                     { path: "/reports/district", label: "District Reports", icon: faChartLine },
//                     { path: "/reports/progress", label: "Progress Reports", icon: faChartLine },
//                     { path: "/reports/analytics", label: "Analytics", icon: faChartLine }
//                 ]
//             },
//             { 
//                 path: "/gallery", 
//                 labelKey: "gallery", 
//                 icon: faImages 
//             },
//             { 
//                 path: "/downloads", 
//                 labelKey: "downloads", 
//                 icon: faDownload 
//             },
//             { 
//                 path: "/contact", 
//                 labelKey: "contact", 
//                 icon: faEnvelope 
//             }
//         ];

//         return baseLinks;
//     };

//     const navLinks = getNavLinks();

//     // User menu items
//     const userMenuItems = [
//         { path: "/profile", label: t('profile'), icon: faUserCircle },
//         { path: "/settings", label: t('settings'), icon: faCog },
//         { type: 'divider' },
//         { 
//             action: () => { 
//                 console.log('Logout clicked'); 
//                 setIsUserMenuOpen(false);
//             }, 
//             label: t('logout'), 
//             icon: faSignOutAlt 
//         }
//     ];

//     // Check if user is logged in (for demo purposes)
//     const isLoggedIn = localStorage.getItem('user-token') !== null;

//     return (
//         <header className={`main-header ${isScrolled ? 'scrolled' : ''} ${darkMode ? 'dark' : ''}`}>
//             {/* Top Bar */}
//             <div className="header-top">
//                 <div className="container">
//                     <div className="header-top-content">
//                         <div className="welcome-message">
//                             <span>🚀 {t('welcome_message')}</span>
//                         </div>
//                         <div className="top-links">
//                             <button 
//                                 className="theme-toggle"
//                                 onClick={toggleDarkMode}
//                                 title={darkMode ? t('switch_to_light') : t('switch_to_dark')}
//                             >
//                                 <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
//                             </button>
//                             <span className="separator">|</span>
//                             <a href="/help">{t('help_center')}</a>
//                             <span className="separator">|</span>
//                             <a href="/support">{t('support')}</a>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Main Header */}
//             <div className="header-main">
//                 <div className="container">
//                     <div className="header-main-content">
//                         {/* Logo and Title */}
//                         <div className="logo-title">
//                             <Link to="/" className="logo-link">
//                                 <img 
//                                     src="/logo.png" 
//                                     alt="Adarsh Gram Logo" 
//                                     className="logo" 
//                                     onError={(e) => {
//                                         e.target.style.display = 'none';
//                                         e.target.nextSibling.style.display = 'block';
//                                     }}
//                                 />
//                                 <div className="logo-fallback" style={{display: 'none'}}>
//                                     <FontAwesomeIcon icon={faHome} className="fallback-icon" />
//                                 </div>
//                                 <div className="title-container">
//                                     <h1 className="site-title">{t('project_title')}</h1>
//                                     <span className="site-tagline">{t('project_tagline')}</span>
//                                 </div>
//                             </Link>
//                         </div>

//                         {/* Search Bar */}
//                         <div className="search-container">
//                             <form onSubmit={handleSearch} className="search-form">
//                                 <div className="search-input-group">
//                                     <FontAwesomeIcon icon={faSearch} className="search-icon" />
//                                     <input
//                                         type="text"
//                                         placeholder={t('search_placeholder')}
//                                         value={searchQuery}
//                                         onChange={(e) => setSearchQuery(e.target.value)}
//                                         className="search-input"
//                                     />
//                                     <button type="submit" className="search-button">
//                                         {t('search')}
//                                     </button>
//                                 </div>
//                             </form>
//                         </div>

//                         {/* Header Actions */}
//                         <div className="header-actions">
//                             {/* Language Selector */}
//                             <div className="language-selector">
//                                 <FontAwesomeIcon icon={faGlobe} className="globe-icon" />
//                                 <select 
//                                     value={i18n.language} 
//                                     onChange={(e) => changeLanguage(e.target.value)}
//                                     className="language-select"
//                                 >
//                                     <option value="en">English</option>
//                                     <option value="hi">हिन्दी</option>
//                                     <option value="te">తెలుగు</option>
//                                     <option value="ta">தமிழ்</option>
//                                 </select>
//                             </div>

//                             {/* Notifications */}
//                             <div className="notification-bell" ref={dropdownRef}>
//                                 <button 
//                                     className="notification-button"
//                                     onClick={() => setIsMenuOpen(!isMenuOpen)}
//                                 >
//                                     <FontAwesomeIcon icon={faBell} />
//                                     {unreadNotificationsCount > 0 && (
//                                         <span className="notification-badge">
//                                             {unreadNotificationsCount}
//                                         </span>
//                                     )}
//                                 </button>
                                
//                                 {isMenuOpen && (
//                                     <div className="notification-dropdown">
//                                         <div className="notification-header">
//                                             <h3>{t('notifications')}</h3>
//                                             <button 
//                                                 className="clear-all"
//                                                 onClick={clearAllNotifications}
//                                             >
//                                                 {t('clear_all')}
//                                             </button>
//                                         </div>
//                                         <div className="notification-list">
//                                             {notifications.length > 0 ? (
//                                                 notifications.map(notification => (
//                                                     <div 
//                                                         key={notification.id} 
//                                                         className={`notification-item ${notification.read ? 'read' : 'unread'}`}
//                                                         onClick={() => markNotificationAsRead(notification.id)}
//                                                     >
//                                                         <div className="notification-content">
//                                                             <p className="notification-message">
//                                                                 {notification.message}
//                                                             </p>
//                                                             <span className="notification-time">
//                                                                 {notification.time}
//                                                             </span>
//                                                         </div>
//                                                         {!notification.read && (
//                                                             <div className="unread-dot"></div>
//                                                         )}
//                                                     </div>
//                                                 ))
//                                             ) : (
//                                                 <div className="no-notifications">
//                                                     {t('no_notifications')}
//                                                 </div>
//                                             )}
//                                         </div>
//                                         <div className="notification-footer">
//                                             <Link to="/notifications" onClick={() => setIsMenuOpen(false)}>
//                                                 {t('view_all_notifications')}
//                                             </Link>
//                                         </div>
//                                     </div>
//                                 )}
//                             </div>

//                             {/* User Menu */}
//                             {isLoggedIn ? (
//                                 <div className="user-menu" ref={userMenuRef}>
//                                     <button 
//                                         className="user-button"
//                                         onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
//                                     >
//                                         <FontAwesomeIcon icon={faUserCircle} className="user-avatar" />
//                                         <span className="user-name">Admin User</span>
//                                         <FontAwesomeIcon icon={faCaretDown} className="dropdown-chevron" />
//                                     </button>
                                    
//                                     {isUserMenuOpen && (
//                                         <div className="user-dropdown">
//                                             <div className="user-info">
//                                                 <FontAwesomeIcon icon={faUserCircle} className="user-dropdown-avatar" />
//                                                 <div className="user-details">
//                                                     <strong>Admin User</strong>
//                                                     <span>admin@adarshgram.com</span>
//                                                 </div>
//                                             </div>
//                                             <div className="dropdown-divider"></div>
//                                             {userMenuItems.map((item, index) => (
//                                                 item.type === 'divider' ? (
//                                                     <div key={index} className="dropdown-divider"></div>
//                                                 ) : (
//                                                     <div 
//                                                         key={index}
//                                                         className="dropdown-item"
//                                                         onClick={item.action || (() => navigate(item.path))}
//                                                     >
//                                                         <FontAwesomeIcon icon={item.icon} />
//                                                         <span>{item.label}</span>
//                                                     </div>
//                                                 )
//                                             ))}
//                                         </div>
//                                     )}
//                                 </div>
//                             ) : (
//                                 <div className="auth-buttons">
//                                     <Link to="/register" className="register-button">
//                                         {t('register')}
//                                     </Link>
//                                     <Link to="/login" className="login-button">
//                                         <FontAwesomeIcon icon={faSignInAlt} />
//                                         {t('login')}
//                                     </Link>
//                                 </div>
//                             )}

//                             {/* Mobile Menu Toggle */}
//                             <button 
//                                 className="mobile-menu-toggle"
//                                 onClick={() => setIsMenuOpen(!isMenuOpen)}
//                             >
//                                 <FontAwesomeIcon icon={isMenuOpen ? faTimes : faBars} />
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Main Navigation */}
//             <nav className={`main-nav ${isMenuOpen ? 'mobile-open' : ''}`}>
//                 <div className="container">
//                     <ul className="nav-links">
//                         {navLinks.map(link => (
//                             <li 
//                                 key={link.labelKey} 
//                                 className={`
//                                     nav-item 
//                                     ${link.dropdown ? "dropdown" : ""}
//                                     ${location.pathname === link.path ? "active" : ""}
//                                     ${location.pathname.startsWith(link.path) && !link.exact ? "active" : ""}
//                                 `}
//                             >
//                                 <Link 
//                                     to={link.path}
//                                     className="nav-link"
//                                     onClick={() => window.innerWidth < 768 && setIsMenuOpen(false)}
//                                 >
//                                     {link.icon && <FontAwesomeIcon icon={link.icon} className="nav-icon" />}
//                                     {t(link.labelKey)}
//                                     {link.dropdown && <FontAwesomeIcon icon={faCaretDown} className="dropdown-icon" />}
//                                 </Link>
//                                 {link.dropdown && (
//                                     <ul className="dropdown-menu">
//                                         {link.dropdown.map(item => (
//                                             <li key={item.path} className="dropdown-item">
//                                                 <Link 
//                                                     to={item.path}
//                                                     onClick={() => window.innerWidth < 768 && setIsMenuOpen(false)}
//                                                 >
//                                                     {item.icon && <FontAwesomeIcon icon={item.icon} />}
//                                                     {item.label}
//                                                 </Link>
//                                             </li>
//                                         ))}
//                                     </ul>
//                                 )}
//                             </li>
//                         ))}
//                     </ul>
//                 </div>
//             </nav>

//             {/* Mobile Menu Overlay */}
//             {isMenuOpen && (
//                 <div 
//                     className="mobile-overlay"
//                     onClick={() => setIsMenuOpen(false)}
//                 ></div>
//             )}
//         </header>
//     );
// };

// export default Header;