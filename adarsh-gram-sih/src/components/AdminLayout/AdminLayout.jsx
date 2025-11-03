// import React, { useState } from 'react';
// import { useTranslation } from 'react-i18next';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faTachometerAlt, faList, faProjectDiagram, faChartBar, faEdit, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
// import AdminDashboard from "../../pages/admin/AdminDashboard";
// import ProjectDetailsPage from "../../pages/admin/ProjectDetailsPage";
// import GapAnalysisPage from "../../pages/admin/GapAnalysisPage";
// import DataCollectionPage from "../../pages/admin/DataCollectionPage";

// import '../../assets/styles/AdminLayout.css'; 


// const adminNavItems = [
//   { id: 'dashboard', icon: faTachometerAlt, labelKey: 'admin_nav_dashboard', component: AdminDashboard },
//   { id: 'projects', icon: faProjectDiagram, labelKey: 'admin_nav_projects', component: ProjectDetailsPage },
//   { id: 'gapAnalysis', icon: faChartBar, labelKey: 'admin_nav_gap_analysis', component: GapAnalysisPage },
//   { id: 'dataCollection', icon: faEdit, labelKey: 'admin_nav_data_collection', component: DataCollectionPage },
// ];

// const AdminLayout = ({ userId, handleLogout }) => {
//   const { t } = useTranslation();
//   const [activeItem, setActiveItem] = useState(adminNavItems[0].id);

//   const ActiveComponent = adminNavItems.find(item => item.id === activeItem).component;

//   return (
//     <div className="admin-layout-container">
//       <aside className="admin-sidebar">
//         <div className="sidebar-header">
//           {t('admin_panel_title')}
//         </div>
//         <nav className="sidebar-nav">
//           <ul>
//             {adminNavItems.map(item => (
//               <li key={item.id} className={activeItem === item.id ? 'active' : ''}>
//                 <button onClick={() => setActiveItem(item.id)}>
//                   <FontAwesomeIcon icon={item.icon} className="nav-icon" />
//                   <span>{t(item.labelKey)}</span>
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </nav>
        
       
//         <div className="sidebar-footer">
//           <div className="user-info">
//             <p>{t('logged_in_as')}:</p>
//             <span className="user-id-text">{userId}</span>
//           </div>
//           <button className="logout-btn" onClick={handleLogout}>
//             <FontAwesomeIcon icon={faSignOutAlt} />
//             {t('logout')}
//           </button>
//         </div>
//       </aside>

//       <main className="admin-content">
//         <header className="admin-content-header">
//           <h1>{t(adminNavItems.find(item => item.id === activeItem).labelKey)}</h1>
//         </header>
//         <div className="admin-content-body">
         
//           <ActiveComponent />
//         </div>
//       </main>
//     </div>
//   );
// };

// export default AdminLayout;















// import React, { useState } from 'react';
// import { useTranslation } from 'react-i18next';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { 
//   faTachometerAlt, 
//   faProjectDiagram, 
//   faChartBar, 
//   faEdit, 
//   faSignOutAlt 
// } from '@fortawesome/free-solid-svg-icons';
// import AdminDashboard from "../../pages/admin/AdminDashboard";
// import ProjectDetailsPage from "../../pages/admin/ProjectDetailsPage";
// import GapAnalysisPage from "../../pages/admin/GapAnalysisPage";
// import DataCollectionPage from "../../pages/admin/DataCollectionPage";

// import '../../assets/styles/AdminLayout.css';

// const adminNavItems = [
//   { 
//     id: 'dashboard', 
//     icon: faTachometerAlt, 
//     labelKey: 'admin_nav_dashboard', 
//     component: AdminDashboard 
//   },
//   { 
//     id: 'projects', 
//     icon: faProjectDiagram, 
//     labelKey: 'admin_nav_projects', 
//     component: ProjectDetailsPage 
//   },
//   { 
//     id: 'gapAnalysis', 
//     icon: faChartBar, 
//     labelKey: 'admin_nav_gap_analysis', 
//     component: GapAnalysisPage 
//   },
//   { 
//     id: 'dataCollection', 
//     icon: faEdit, 
//     labelKey: 'admin_nav_data_collection', 
//     component: DataCollectionPage 
//   },
// ];

// const AdminLayout = ({ userId, handleLogout }) => {
//   const { t } = useTranslation();
//   const [activeItem, setActiveItem] = useState(adminNavItems[0].id);

//   // Find active component safely
//   const activeNavItem = adminNavItems.find(item => item.id === activeItem);
//   const ActiveComponent = activeNavItem ? activeNavItem.component : AdminDashboard;

//   const handleNavClick = (itemId) => {
//     setActiveItem(itemId);
//   };

//   const handleLogoutClick = () => {
//     if (window.confirm(t('logout_confirm') || 'Are you sure you want to logout?')) {
//       handleLogout();
//     }
//   };

//   return (
//     <div className="admin-layout-container">
//       <aside className="admin-sidebar">
//         <div className="sidebar-header">
//           {t('admin_panel_title') || 'Admin Panel'}
//         </div>
        
//         <nav className="sidebar-nav">
//           <ul>
//             {adminNavItems.map(item => (
//               <li 
//                 key={item.id} 
//                 className={activeItem === item.id ? 'active' : ''}
//               >
//                 <button onClick={() => handleNavClick(item.id)}>
//                   <FontAwesomeIcon icon={item.icon} className="nav-icon" />
//                   <span>{t(item.labelKey) || item.id}</span>
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </nav>
        
//         <div className="sidebar-footer">
//           <div className="user-info">
//             <p>{t('logged_in_as') || 'Logged in as'}:</p>
//             <span className="user-id-text">{userId || 'Admin'}</span>
//           </div>
//           <button className="logout-btn" onClick={handleLogoutClick}>
//             <FontAwesomeIcon icon={faSignOutAlt} />
//             {t('logout') || 'Logout'}
//           </button>
//         </div>
//       </aside>

//       <main className="admin-content">
//         <header className="admin-content-header">
//           <h1>
//             {activeNavItem ? (t(activeNavItem.labelKey) || activeNavItem.id) : 'Dashboard'}
//           </h1>
//         </header>
        
//         <div className="admin-content-body">
//           {ActiveComponent && <ActiveComponent />}
//         </div>
//       </main>
//     </div>
//   );
// };

// export default AdminLayout;













import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faTachometerAlt, faProjectDiagram, faChartBar, faEdit, 
  faSignOutAlt, faUser, faBars, faTimes, faLandmark 
} from '@fortawesome/free-solid-svg-icons';
import AdminDashboard from '../../pages/admin/AdminDashboard';
import ProjectDetailsPage from '../../pages/admin/ProjectDetailsPage';
import GapAnalysisPage from '../../pages/admin/GapAnalysisPage';
import DataCollectionPage from '../../pages/admin/DataCollectionPage';
import AdarshGramPage from '../../pages/admin/AdarshGramPage';

import '../../assets/styles/AdminLayout.css';

const adminNavItems = [
  { id: 'dashboard', icon: faTachometerAlt, labelKey: 'Dashboard', component: AdminDashboard, color: '#0c7cd5' },
  { id: 'projects', icon: faProjectDiagram, labelKey: 'Projects', component: ProjectDetailsPage, color: '#4CAF50' },
  { id: 'gapAnalysis', icon: faChartBar, labelKey: 'Gap Analysis', component: GapAnalysisPage, color: '#FF9800' },
  { id: 'dataCollection', icon: faEdit, labelKey: 'Data Collection', component: DataCollectionPage, color: '#E91E63' },
  { id: 'adarshGram', icon: faLandmark, labelKey: 'Adarsh Gram', component: AdarshGramPage, color: '#9C27B0' },
];

const AdminLayout = ({ userId, handleLogout }) => {
  const { t } = useTranslation();
  const [activeItem, setActiveItem] = useState(adminNavItems[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const ActiveComponent = adminNavItems.find(item => item.id === activeItem)?.component || AdminDashboard;

  return (
    <div className="modern-admin-container">
      {/* Navbar */}
      <nav className="admin-top-navbar">
        <div className="admin-brand">
          <FontAwesomeIcon icon={faTachometerAlt} />
          <h2>{t('Admin Panel')}</h2>
        </div>

        <div className="navbar-center desktop-nav">
          {adminNavItems.map(item => (
            <button
              key={item.id}
              className={`nav-btn ${activeItem === item.id ? 'active' : ''}`}
              onClick={() => setActiveItem(item.id)}
              style={{ '--item-color': item.color }}
            >
              <FontAwesomeIcon icon={item.icon} />
              <span>{item.labelKey}</span>
            </button>
          ))}
        </div>

        <div className="navbar-right">
          <div className="user-info">
            <FontAwesomeIcon icon={faUser} /> {userId}
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <FontAwesomeIcon icon={faSignOutAlt} /> Logout
          </button>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <FontAwesomeIcon icon={mobileMenuOpen ? faTimes : faBars} />
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="mobile-nav-menu">
          {adminNavItems.map(item => (
            <button
              key={item.id}
              className={`mobile-nav-btn ${activeItem === item.id ? 'active' : ''}`}
              onClick={() => {
                setActiveItem(item.id);
                setMobileMenuOpen(false);
              }}
            >
              <FontAwesomeIcon icon={item.icon} />
              {item.labelKey}
            </button>
          ))}
        </div>
      )}

      {/* Page Content */}
      <main className="admin-main-content">
        <ActiveComponent />
      </main>

      {/* Footer */}
      {/* <footer className="admin-footer">
        <p>© 2025 SC Village Development Monitoring System | Designed for SIH</p>
      </footer> */}
    </div>
  );
};

export default AdminLayout;
