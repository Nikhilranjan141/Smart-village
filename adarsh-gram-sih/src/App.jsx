// import React, { useState, useEffect, useCallback } from 'react';
// import { useTranslation } from 'react-i18next';

// // कंपोनेंट्स और पेज इंपोर्ट
// import Header from './components/Common/Header.jsx'; // पुराने पाथ को समायोजित किया गया
// import DashboardPage from './pages/DashboardPage.jsx';
// import VillageDetailPage from './pages/VillageDetailPage.jsx'; 
// // NOTE: LoginPage को हटाने के बजाय, मैंने लॉगिन लॉजिक को Header में एक प्रॉप (prop) के रूप में पास कर दिया है

// import AdminLayout from './components/AdminLayout/AdminLayout.jsx'; // नया एडमिन लेआउट
// import './index.css'; 
// import './assets/styles/Header.css';
// import './assets/styles/Dashboard.css';

// // पेज व्यू को प्रबंधित करने के लिए सरल स्टेट-आधारित राउटिंग
// const ROUTES = {
//   HOME: 'home',
//   VILLAGE_DETAIL: 'villageDetail',
//   ADMIN_DASHBOARD: 'adminDashboard', // एडमिन रूट
//   // पुराने स्टैटिक रूट्स को हटा दिया गया क्योंकि हम सरल स्टेट राउटिंग का उपयोग कर रहे हैं
// };

// function App() {
//   const { t } = useTranslation();
//   const [currentPage, setCurrentPage] = useState(ROUTES.HOME);
//   const [selectedVillageId, setSelectedVillageId] = useState(null);
//   const [isLoggedIn, setIsLoggedIn] = useState(false); // प्रमाणीकरण स्थिति
//   const [userId, setUserId] = useState(null); // डायनेमिक यूजर ID

//   // --- ऑथेंटिकेशन और इनिशियलाइज़ेशन ---
//   useEffect(() => {
//     // ऐप लोड होने पर localStorage से लॉगिन स्थिति की जाँच
//     const storedAuth = localStorage.getItem('isLoggedIn');
//     if (storedAuth === 'true') {
//       setIsLoggedIn(true);
//       setUserId('admin-user-123'); 
//       setCurrentPage(ROUTES.ADMIN_DASHBOARD);
//     }
//   }, []);

//   const handleNavigate = useCallback((page, id = null) => {
//     setCurrentPage(page);
//     setSelectedVillageId(id);
//   }, []);

//   // यह फ़ंक्शन Header या LoginPage से कॉल किया जाएगा
//   const handleLogin = (success) => {
//     if (success) {
//       setIsLoggedIn(true);
//       setUserId('admin-user-123'); // डायनेमिक यूजर ID सेट करें
//       localStorage.setItem('isLoggedIn', 'true');
//       setCurrentPage(ROUTES.ADMIN_DASHBOARD);
//     } else {
//       // विफल लॉगिन पर एक साधारण संदेश
//       alert(t('login_failed_message') || "Login Failed.");
//     }
//   };

//   const handleLogout = () => {
//     setIsLoggedIn(false);
//     setUserId(null);
//     localStorage.removeItem('isLoggedIn');
//     setCurrentPage(ROUTES.HOME);
//   };
//   // ------------------------------------

//   const renderContent = () => {
//     if (isLoggedIn) {
//       // यदि लॉग इन है, तो साइडबार के साथ AdminLayout दिखाएं
//       return (
//         <AdminLayout 
//           userId={userId} 
//           handleLogout={handleLogout}
//         />
//       );
//     }

//     // सार्वजनिक पेज (लॉगिन से पहले)
//     switch (currentPage) {
//       case ROUTES.VILLAGE_DETAIL:
//         return <VillageDetailPage villageId={selectedVillageId} onBack={() => handleNavigate(ROUTES.HOME)} />;
//       case ROUTES.HOME:
//       default:
//         // DashboardPage को एक प्रॉप पास करें ताकि यह VillageDetailPage पर नेविगेट कर सके
//         return <DashboardPage onVillageClick={(id) => handleNavigate(ROUTES.VILLAGE_DETAIL, id)} />;
      
//       // पुराने स्टैटिक रूट्स अब हटा दिए गए हैं (जैसे /about, /reports)
//     }
//   };

//   // मुख्य एप्लिकेशन संरचना
//   return (
//     <div className="app-container">
//       {/* Header को लॉगिन/लॉगआउट और वर्तमान स्थिति पास करें */}
//       <Header 
//         onLoginAttempt={handleLogin} 
//         isLoggedIn={isLoggedIn} 
//         onLogout={handleLogout} 
//         onNavigate={handleNavigate} // Header से पब्लिक नेविगेशन के लिए
//       />
      
//       <main className="main-content">
//         {renderContent()}
//       </main>
//     </div>
//   );
// }

// export default App;













// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Header from './components/Common/Header.jsx';
// import DashboardPage from './pages/DashboardPage.jsx';
// import LoginPage from './components/Auth/LoginPage.jsx'; 
// import VillageDetailPage from './pages/VillageDetailPage.jsx'; 

// import './index.css'; 
// import './assets/styles/Header.css';
// import './assets/styles/Dashboard.css';

// function App() {
//   return (
//     <Router>
//       <div className="app-container">
//         {/* Header सभी पेजों पर दिखाई देगा */}
//         <Header /> 

//         <main className="main-content">
//           <Routes>
//             <Route path="/" element={<DashboardPage />} />
//             <Route path="/village/:id" element={<VillageDetailPage />} />
//             <Route path="/login" element={<LoginPage />} />
            
//             {/* Static Page Routes */}
//             <Route path="/about" element={<h1>About Us Page</h1>} />
//             <Route path="/reports" element={<h1>Reports Page</h1>} />
//             <Route path="/gallery" element={<h1>Gallery Page</h1>} />
//             {/* ... other routes ... */}
            
//             <Route path="*" element={<h1>404: Page Not Found</h1>} />
//           </Routes>
//         </main>
//       </div>
//     </Router>
//   );
// }

// export default App;














// import React, { useState, useEffect, useCallback } from 'react';
// import { useTranslation } from 'react-i18next';
// import { Routes, Route, useNavigate } from 'react-router-dom';

// import Header from './components/Common/Header.jsx'; 
// import DashboardPage from './pages/DashboardPage.jsx';
// import VillageDetailPage from './pages/VillageDetailPage.jsx'; 
// import LoginPage from './components/Auth/LoginPage.jsx'; 
// import AdminLayout from './components/AdminLayout/AdminLayout.jsx'; 

// import './index.css'; 
// import './assets/styles/Header.css';
// import './assets/styles/Dashboard.css';

// const ROUTES = {
//   HOME: 'home',
//   VILLAGE_DETAIL: 'villageDetail',
//   ADMIN_DASHBOARD: 'adminDashboard',
// };

// function App() {
//   const { t } = useTranslation();
//   const navigate = useNavigate();

//   const [currentPage, setCurrentPage] = useState(ROUTES.HOME);
//   const [selectedVillageId, setSelectedVillageId] = useState(null);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [userId, setUserId] = useState(null);

//   useEffect(() => {
//     const storedAuth = localStorage.getItem('isLoggedIn');
//     if (storedAuth === 'true') {
//       setIsLoggedIn(true);
//       setUserId('admin-user-123');
//       setCurrentPage(ROUTES.ADMIN_DASHBOARD);
//       navigate('/admin');
//     }
//   }, [navigate]);

//   const handleNavigate = useCallback((page, id = null) => {
//     setCurrentPage(page);
//     setSelectedVillageId(id);

//     switch (page) {
//       case ROUTES.HOME:
//         navigate('/');
//         break;
//       case ROUTES.VILLAGE_DETAIL:
//         if (id) navigate(`/village/${id}`);
//         break;
//       case ROUTES.ADMIN_DASHBOARD:
//         navigate('/admin');
//         break;
//       default:
//         navigate('/');
//     }
//   }, [navigate]);

//   const handleLogin = (success) => {
//     if (success) {
//       setIsLoggedIn(true);
//       setUserId('admin-user-123');
//       localStorage.setItem('isLoggedIn', 'true');
//       setCurrentPage(ROUTES.ADMIN_DASHBOARD);
//       navigate('/admin');
//     } else {
//       alert(t('login_failed_message') || "Login Failed.");
//     }
//   };

//   const handleLogout = () => {
//     setIsLoggedIn(false);
//     setUserId(null);
//     localStorage.removeItem('isLoggedIn');
//     setCurrentPage(ROUTES.HOME);
//     navigate('/');
//   };

//   return (
//     <div className="app-container">
//       <Header 
//         onLoginAttempt={handleLogin} 
//         isLoggedIn={isLoggedIn} 
//         onLogout={handleLogout} 
//         onNavigate={handleNavigate} 
//       />

//       <main className="main-content">
//         <Routes>
//           <Route path="/" element={<DashboardPage onVillageClick={(id) => handleNavigate(ROUTES.VILLAGE_DETAIL, id)} />} />
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/village/:id" element={<VillageDetailPage villageId={selectedVillageId} onBack={() => handleNavigate(ROUTES.HOME)} />} />
//           {isLoggedIn && <Route path="/admin/*" element={<AdminLayout userId={userId} handleLogout={handleLogout} />} />}
//           <Route path="*" element={<h1>404: Page Not Found</h1>} />
//         </Routes>
//       </main>
//     </div>
//   );
// }

// export default App;


















import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Routes, Route, Navigate } from 'react-router-dom';

import Header from './components/Common/Header.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import VillageDetailPage from './pages/VillageDetailPage.jsx';
import LoginPage from './components/Auth/LoginPage.jsx';
import AdminLayout from './components/AdminLayout/AdminLayout.jsx';

import './index.css';
import './assets/styles/Header.css';
import './assets/styles/Dashboard.css';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

function App() {
  const { t } = useTranslation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userId, setUserId] = useState(null);

  // Check authentication status on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem('isLoggedIn');
    const storedUserId = localStorage.getItem('userId');
    
    if (storedAuth === 'true' && storedUserId) {
      setIsLoggedIn(true);
      setUserId(storedUserId);
    }
  }, []);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserId(null);
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userId');
    window.location.href = '/'; // Force reload to home
  };

  return (
    <div className="app-container">
      {/* Header sirf public pages pe dikhega */}
      {!window.location.pathname.startsWith('/admin') && (
        <Header 
          isLoggedIn={isLoggedIn} 
          onLogout={handleLogout}
        />
      )}

      <main className="main-content">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<DashboardPage />} />
          <Route path="/village/:id" element={<VillageDetailPage />} />
          <Route path="/login" element={
            isLoggedIn ? <Navigate to="/admin" replace /> : <LoginPage />
          } />
          
          {/* Protected Admin Routes */}
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute>
                <AdminLayout 
                  userId={userId || localStorage.getItem('userId')} 
                  handleLogout={handleLogout} 
                />
              </ProtectedRoute>
            } 
          />
          
          {/* 404 Route */}
          <Route path="*" element={
            <div style={{ padding: '50px', textAlign: 'center' }}>
              <h1>404: Page Not Found</h1>
              <a href="/" style={{ color: '#0c7cd5', textDecoration: 'none' }}>
                Go back to Home
              </a>
            </div>
          } />
        </Routes>
      </main>
    </div>
  );
}

export default App;