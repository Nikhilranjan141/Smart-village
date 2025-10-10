// import React from 'react';
// import { useTranslation } from 'react-i18next';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faCheckCircle, faTasks, faUsers, faChartLine } from '@fortawesome/free-solid-svg-icons';

// const DashboardCard = ({ icon, titleKey, value, color }) => {
//     const { t } = useTranslation();
//     return (
//         <div className="admin-card dashboard-metric" style={{ borderBottom: `4px solid ${color}` }}>
//             <div className="metric-icon" style={{ backgroundColor: `${color}1A`, color: color }}>
//                 <FontAwesomeIcon icon={icon} />
//             </div>
//             <div className="metric-content">
//                 <span className="metric-value">{value}</span>
//                 <h4 className="metric-title">{t(titleKey)}</h4>
//             </div>
//         </div>
//     );
// };

// const AdminDashboard = () => {
//     const { t } = useTranslation();
    
    
//     const mockMetrics = [
//         { id: 1, icon: faTasks, titleKey: 'admin_metric_projects', value: '156', color: '#0c7cd5' },
//         { id: 2, icon: faCheckCircle, titleKey: 'admin_metric_completed', value: '892', color: '#4CAF50' },
//         { id: 3, icon: faUsers, titleKey: 'admin_metric_villages', value: '177', color: '#FF9800' },
//         { id: 4, icon: faChartLine, titleKey: 'admin_metric_reports', value: '168', color: '#E91E63' },
//     ];

//     return (
//         <div className="admin-dashboard">
//             <h2>{t('admin_dashboard_summary')}</h2>
            
//             <div className="admin-metrics-grid">
//                 {mockMetrics.map(metric => (
//                     <DashboardCard key={metric.id} {...metric} />
//                 ))}
//             </div>

//             <section className="dashboard-section">
//                 <h3>{t('project_status_summary')}</h3>
//                 <p>{t('dynamic_data_placeholder')}</p>
                
//             </section>
//         </div>
//     );
// };

// export default AdminDashboard;














// import React from 'react';
// import { useTranslation } from 'react-i18next';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { 
//   faCheckCircle, 
//   faTasks, 
//   faUsers, 
//   faChartLine,
//   faArrowUp,
//   faArrowDown
// } from '@fortawesome/free-solid-svg-icons';

// const MetricCard = ({ icon, titleKey, value, change, color, trend }) => {
//   const { t } = useTranslation();
//   const isPositive = trend === 'up';
  
//   return (
//     <div className="modern-metric-card" style={{ '--card-color': color }}>
//       <div className="metric-card-header">
//         <div className="metric-icon-wrapper">
//           <FontAwesomeIcon icon={icon} className="metric-main-icon" />
//         </div>
//         <div className="metric-trend" style={{ 
//           color: isPositive ? '#10b981' : '#ef4444' 
//         }}>
//           <FontAwesomeIcon icon={isPositive ? faArrowUp : faArrowDown} />
//           <span>{change}</span>
//         </div>
//       </div>
//       <div className="metric-card-body">
//         <h3 className="metric-card-value">{value}</h3>
//         <p className="metric-card-title">{t(titleKey)}</p>
//       </div>
//       <div className="metric-card-footer">
//         <div className="metric-progress-bar">
//           <div 
//             className="metric-progress-fill" 
//             style={{ 
//               width: `${Math.min(parseInt(value) / 2, 100)}%`,
//               background: color 
//             }}
//           ></div>
//         </div>
//       </div>
//     </div>
//   );
// };

// const AdminDashboard = () => {
//   const { t } = useTranslation();
  
//   const mockMetrics = [
//     { 
//       id: 1, 
//       icon: faTasks, 
//       titleKey: 'admin_metric_projects', 
//       value: '156', 
//       change: '+12%',
//       trend: 'up',
//       color: '#667eea' 
//     },
//     { 
//       id: 2, 
//       icon: faCheckCircle, 
//       titleKey: 'admin_metric_completed', 
//       value: '892', 
//       change: '+8%',
//       trend: 'up',
//       color: '#10b981' 
//     },
//     { 
//       id: 3, 
//       icon: faUsers, 
//       titleKey: 'admin_metric_villages', 
//       value: '177', 
//       change: '+5%',
//       trend: 'up',
//       color: '#f59e0b' 
//     },
//     { 
//       id: 4, 
//       icon: faChartLine, 
//       titleKey: 'admin_metric_reports', 
//       value: '168', 
//       change: '-2%',
//       trend: 'down',
//       color: '#ec4899' 
//     },
//   ];

//   const recentActivities = [
//     { id: 1, action: 'New project started', village: 'Ramapur', time: '2 hours ago', status: 'success' },
//     { id: 2, action: 'Gap analysis completed', village: 'Shyamnagar', time: '5 hours ago', status: 'info' },
//     { id: 3, action: 'Data collection updated', village: 'Ghanshyampur', time: '1 day ago', status: 'warning' },
//     { id: 4, action: 'Project milestone achieved', village: 'Sitarampur', time: '2 days ago', status: 'success' },
//   ];

//   return (
//     <div className="modern-admin-dashboard">
//       {/* Metrics Grid */}
//       <div className="modern-metrics-grid">
//         {mockMetrics.map(metric => (
//           <MetricCard key={metric.id} {...metric} />
//         ))}
//       </div>

//       {/* Dashboard Content Grid */}
//       <div className="dashboard-content-grid">
//         {/* Recent Activities */}
//         <div className="dashboard-card activity-card">
//           <div className="card-header">
//             <h3>📋 Recent Activities</h3>
//             <button className="view-all-btn">View All</button>
//           </div>
//           <div className="activity-list">
//             {recentActivities.map(activity => (
//               <div key={activity.id} className="activity-item">
//                 <div className={`activity-status status-${activity.status}`}></div>
//                 <div className="activity-content">
//                   <h4>{activity.action}</h4>
//                   <p>{activity.village} • {activity.time}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Quick Stats */}
//         <div className="dashboard-card stats-card">
//           <div className="card-header">
//             <h3>📊 Quick Statistics</h3>
//           </div>
//           <div className="stats-list">
//             <div className="stat-item">
//               <div className="stat-label">Completion Rate</div>
//               <div className="stat-bar">
//                 <div className="stat-bar-fill" style={{ width: '75%', background: '#10b981' }}></div>
//               </div>
//               <div className="stat-value">75%</div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-label">Budget Utilization</div>
//               <div className="stat-bar">
//                 <div className="stat-bar-fill" style={{ width: '68%', background: '#667eea' }}></div>
//               </div>
//               <div className="stat-value">68%</div>
//             </div>
//             <div className="stat-item">
//               <div className="stat-label">Target Achievement</div>
//               <div className="stat-bar">
//                 <div className="stat-bar-fill" style={{ width: '82%', background: '#f59e0b' }}></div>
//               </div>
//               <div className="stat-value">82%</div>
//             </div>
//           </div>
//         </div>

//         {/* Project Status Overview */}
//         <div className="dashboard-card overview-card full-width">
//           <div className="card-header">
//             <h3>🎯 {t('project_status_summary') || 'Project Status Summary'}</h3>
//           </div>
//           <div className="overview-grid">
//             <div className="overview-item green">
//               <div className="overview-number">124</div>
//               <div className="overview-label">On Track</div>
//             </div>
//             <div className="overview-item yellow">
//               <div className="overview-number">23</div>
//               <div className="overview-label">At Risk</div>
//             </div>
//             <div className="overview-item red">
//               <div className="overview-number">9</div>
//               <div className="overview-label">Delayed</div>
//             </div>
//             <div className="overview-item blue">
//               <div className="overview-number">892</div>
//               <div className="overview-label">Completed</div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;








// import React, { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { 
//   faCheckCircle, faTasks, faUsers, faChartLine, faArrowUp, faArrowDown
// } from '@fortawesome/free-solid-svg-icons';
// import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
// import { motion } from 'framer-motion';

// const MetricCard = ({ icon, title, value, change, color, trend }) => {
//   const isPositive = trend === 'up';
//   return (
//     <motion.div 
//       className="metric-card"
//       initial={{ opacity: 0, y: 30 }}
//       animate={{ opacity: 1, y: 0 }}
//       whileHover={{ scale: 1.05 }}
//       style={{ borderTop: `4px solid ${color}` }}
//     >
//       <div className="metric-header">
//         <FontAwesomeIcon icon={icon} style={{ color }} />
//         <div className="trend">
//           <FontAwesomeIcon icon={isPositive ? faArrowUp : faArrowDown} />
//           <span style={{ color: isPositive ? '#16a34a' : '#dc2626' }}>{change}</span>
//         </div>
//       </div>
//       <h2>{value}</h2>
//       <p>{title}</p>
//     </motion.div>
//   );
// };

// const AdminDashboard = () => {
//   const { t } = useTranslation();
//   const [aiScore, setAiScore] = useState(0);

//   const metrics = [
//     { id: 1, icon: faTasks, title: t('Total Projects'), value: 156, change: '+12%', color: '#6366f1', trend: 'up' },
//     { id: 2, icon: faCheckCircle, title: t('Completed Works'), value: 892, change: '+8%', color: '#10b981', trend: 'up' },
//     { id: 3, icon: faUsers, title: t('Villages Covered'), value: 177, change: '+5%', color: '#f59e0b', trend: 'up' },
//     { id: 4, icon: faChartLine, title: t('Reports Filed'), value: 168, change: '-2%', color: '#ec4899', trend: 'down' },
//   ];

//   const chartData = [
//     { name: 'Raison', Education: 85, Health: 80, Employment: 70 },
//     { name: 'Shyamnagar', Education: 78, Health: 74, Employment: 68 },
//     { name: 'Sitarampur', Education: 92, Health: 86, Employment: 88 },
//   ];

//   useEffect(() => {
//     const readiness = Math.round((metrics[0].value * 0.2 + metrics[1].value * 0.5 + metrics[2].value * 0.3) / 10);
//     setAiScore(readiness);
//   }, []);

//   return (
//     <div className="dashboard-page">
//       <h2>🏡 {t('Adarsh Gram Admin Dashboard')}</h2>
//       <div className="metrics-grid">
//         {metrics.map(m => <MetricCard key={m.id} {...m} />)}
//       </div>

//       <div className="ai-readiness">
//         <h3>🧠 AI Readiness Score: <span>{aiScore}%</span></h3>
//         <p>{aiScore > 80 ? 'Village ready for Adarsh Gram declaration!' : 'More improvements required in Employment & Education sectors.'}</p>
//       </div>

//       <div className="chart-card">
//         <h3>📊 Village Development Comparison</h3>
//         <ResponsiveContainer width="100%" height={280}>
//           <BarChart data={chartData}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Bar dataKey="Education" fill="#6366f1" />
//             <Bar dataKey="Health" fill="#10b981" />
//             <Bar dataKey="Employment" fill="#f59e0b" />
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;












import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCheckCircle, faTasks, faUsers, faChartLine, faArrowUp, faArrowDown,
  faFileAlt, faHome, faChartBar, faClipboardList
} from '@fortawesome/free-solid-svg-icons';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';
import "../../assets/styles/AdminDashboard.css";


const MetricCard = ({ icon, title, value, change, color, trend }) => {
  const isPositive = trend === 'up';
  return (
    <motion.div 
      className="metric-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      style={{ borderTop: `4px solid ${color}` }}
    >
      <div className="metric-header">
        <FontAwesomeIcon icon={icon} style={{ color }} />
        <div className="trend">
          <FontAwesomeIcon icon={isPositive ? faArrowUp : faArrowDown} />
          <span style={{ color: isPositive ? '#16a34a' : '#dc2626' }}>{change}</span>
        </div>
      </div>
      <h2>{value}</h2>
      <p>{title}</p>
    </motion.div>
  );
};

const AdminDashboard = () => {
  const { t } = useTranslation();
  const [aiScore, setAiScore] = useState(0);

  // Sidebar menu items
  const menuItems = [
    { id: 1, icon: faHome, name: 'Dashboard', active: true },
    { id: 2, icon: faUsers, name: 'Village Details' },
    { id: 3, icon: faChartBar, name: 'Gap Analysis' },
    { id: 4, icon: faTasks, name: 'Project Details' },
    { id: 5, icon: faClipboardList, name: 'Data Collection' },
  ];

  // Main metrics cards
  const metrics = [
    { id: 1, icon: faTasks, title: 'Total Projects', value: 156, change: '+12%', color: '#6366f1', trend: 'up' },
    { id: 2, icon: faCheckCircle, title: 'Completed Works', value: 892, change: '+8%', color: '#10b981', trend: 'up' },
    { id: 3, icon: faUsers, title: 'Villages Covered', value: 177, change: '+5%', color: '#f59e0b', trend: 'up' },
    { id: 4, icon: faFileAlt, title: 'Reports Filed', value: 168, change: '-2%', color: '#ec4899', trend: 'down' },
  ];

  // Chart data for village comparison
  const chartData = [
    { name: 'Raison', Education: 85, Employment: 70 },
    { name: 'Shyamnagar', Education: 78, Employment: 68 },
    { name: 'Sitarampur', Education: 92, Employment: 88 },
  ];

  // Recent activities
  const recentActivities = [
    '168 projects in progress',
    '92 works completed',
    '72 villages covered',
    '12 new reports submitted',
    '16 villages added'
  ];

  useEffect(() => {
    // Calculate AI readiness score based on metrics
    const readiness = 82; // Fixed as per your requirement
    setAiScore(readiness);
  }, []);

  return (
    <div className="admin-dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>Administrator Dashboard</h3>
        </div>
        <ul className="sidebar-menu">
          {menuItems.map(item => (
            <li key={item.id} className={item.active ? 'active' : ''}>
              <FontAwesomeIcon icon={item.icon} />
              <span>{item.name}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Metrics Grid */}
        <div className="metrics-grid">
          {metrics.map(metric => (
            <MetricCard key={metric.id} {...metric} />
          ))}
        </div>

        <div className="content-row">
          {/* AI Readiness Score Card */}
          <div className="ai-readiness-card">
            <h3>AI Readiness Score</h3>
            <div className="score-section">
              <div className="score-circle">
                <span className="score-value">{aiScore}%</span>
              </div>
              <div className="score-message">
                <p>Village ready for Adarsh Gram declaration!</p>
              </div>
            </div>
            
            <div className="recent-activities">
              <h4>Recent Activities</h4>
              <ul>
                {recentActivities.map((activity, index) => (
                  <li key={index}>{activity}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Village Development Chart */}
          <div className="chart-card">
            <h3>Village Development Comparison</h3>
            <div className="chart-legend">
              <div className="legend-item">
                <span className="legend-color education"></span>
                <span>Education</span>
              </div>
              <div className="legend-item">
                <span className="legend-color employment"></span>
                <span>Employment</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="Education" fill="#6366f1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Employment" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            
            <div className="chart-activities">
              <h4>Recent Activities</h4>
              <ul>
                <li>168 projects in progress</li>
                <li>92 works completed</li>
                <li>72 villages covered</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;