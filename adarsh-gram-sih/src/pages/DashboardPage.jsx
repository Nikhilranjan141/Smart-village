// import React, { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faSearch, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
// import { useNavigate } from 'react-router-dom';

// import villageData from '../data/villageData.json'; // Local Data Source
// import KeyMetrics from '../components/Dashboard/KeyMetrics.jsx'; 
// import "../assets/styles/Dashboard.css";

// const DashboardPage = () => {
//     const { t, i18n } = useTranslation();
//     const navigate = useNavigate();
    
//     const [searchTerm, setSearchTerm] = useState('');
//     const [filteredVillages, setFilteredVillages] = useState(villageData);
    
//     // मैप सेंटर (उदाहरण के लिए: भारत का केंद्र)
//     const mapCenter = [23.471, 78.0]; 

//     useEffect(() => {
//         const lowerCaseSearch = searchTerm.toLowerCase();
//         const results = villageData.filter(village =>
//             village.name_en.toLowerCase().includes(lowerCaseSearch) ||
//             village.name_hi.toLowerCase().includes(lowerCaseSearch) ||
//             village.district.toLowerCase().includes(lowerCaseSearch)
//         );
//         setFilteredVillages(results);
//     }, [searchTerm]);

//     const handleVillageClick = (id) => {
//         navigate(`/village/${id}`); 
//     };

//     const getStatusClass = (status) => {
//         return `village-item village-${status.split(' ')[0].toLowerCase()}`;
//     };

//     return (
//         <div className="dashboard-container">
//             {/* Top Search and State Selector Row */}
//             <div className="state-search-row">
//                 <div className="state-selector">
//                     <label>{t('state')}:</label>
//                     <select><option>Madhya Pradesh</option></select>
//                 </div>
                
//                 <div className="search-box">
//                     <input
//                         type="text"
//                         placeholder={t('search_village')}
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                     <FontAwesomeIcon icon={faSearch} />
//                 </div>
//             </div>

//             {/* Key Metrics Section */}
//             <KeyMetrics />

//             {/* Main Grid: Map & Village List */}
//             <section className="main-grid">
                
//                 {/* 1. Dynamic Map Component */}
//                 <div className="map-card card">
//                     <h2>{t('village_mapping')}</h2>
//                     <MapContainer center={mapCenter} zoom={7} scrollWheelZoom={false} className="leaflet-map">
//                         <TileLayer
//                             attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//                             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                         />
//                         {filteredVillages.map((village) => (
//                             <Marker position={[village.lat, village.lng]} key={village.id}>
//                                 <Popup>
//                                     <div className="popup-content">
//                                         <h3>{i18n.language === 'hi' ? village.name_hi : village.name_en}</h3>
//                                         <p>District: {village.district}</p>
//                                         <p>SC %: {village.sc_percent}%</p>
//                                         <p>Progress: {village.progress}%</p>
//                                         <button onClick={() => handleVillageClick(village.id)} className="detail-popup-btn">
//                                             {t('view_details')}
//                                         </button>
//                                     </div>
//                                 </Popup>
//                             </Marker>
//                         ))}
//                     </MapContainer>
//                     <div className="map-legend-items">
//                         <span className="legend-item good">Good Progress</span>
//                         <span className="legend-item moderate">Moderate Progress</span>
//                         <span className="legend-item poor">Poor Progress</span>
//                     </div>
//                 </div>

//                 {/* 2. Village List and Gaps */}
//                 <div className="village-list-card card">
//                     <h2>{t('sc_villages')} ({filteredVillages.length})</h2>
//                     <div className="village-list-scroll">
//                         {filteredVillages.map((village) => (
//                             <div key={village.id} className={getStatusClass(village.status)} onClick={() => handleVillageClick(village.id)}>
//                                 <div className="village-info">
//                                     <h3 className="village-name">{i18n.language === 'hi' ? village.name_hi : village.name_en}</h3>
//                                     <p>SC Population: **{village.sc_percent}%** | Progress: {village.progress}%</p>
//                                 </div>
//                                 <div className="village-stats">
//                                     <div className="progress-bar-bg">
//                                         <div className="progress-bar" style={{ width: `${village.progress}%` }}></div>
//                                     </div>
//                                     {village.gaps.includes('None') ? (
//                                         <span className="gap-status ok">
//                                             {t('no_critical_gaps')}
//                                         </span>
//                                     ) : (
//                                         <span className="gap-status warning">
//                                             <FontAwesomeIcon icon={faExclamationTriangle} /> {t('gap')}: {village.gaps[0]}
//                                         </span>
//                                     )}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default DashboardPage;


















// // src/pages/admin/DashboardPage.jsx
// import React, { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faSearch, faExclamationTriangle, faChartLine, faLightbulb } from '@fortawesome/free-solid-svg-icons';
// import { useNavigate } from 'react-router-dom';

// import villageData from '../data/villageData.json';
// import KeyMetrics from '../components/Dashboard/KeyMetrics.jsx';
// import "../assets/styles/Dashboard.css";

// const DashboardPage = () => {
//     const { t, i18n } = useTranslation();
//     const navigate = useNavigate();
    
//     const [searchTerm, setSearchTerm] = useState('');
//     const [filteredVillages, setFilteredVillages] = useState(villageData);
//     const [predictedGap, setPredictedGap] = useState({ gap: "Connectivity", value: 90 });
//     const [villageHealthIndex, setVillageHealthIndex] = useState(78);

//     const mapCenter = [23.471, 78.0]; 

//     useEffect(() => {
//         const lowerCaseSearch = searchTerm.toLowerCase();
//         const results = villageData.filter(village =>
//             village.name_en.toLowerCase().includes(lowerCaseSearch) ||
//             village.name_hi.toLowerCase().includes(lowerCaseSearch) ||
//             village.district.toLowerCase().includes(lowerCaseSearch)
//         );
//         setFilteredVillages(results);
//     }, [searchTerm]);

//     useEffect(() => {
//         // Mock AI Prediction
//         setTimeout(() => {
//             setPredictedGap({ gap: "Healthcare", value: 85 });
//             setVillageHealthIndex(82);
//         }, 2000);
//     }, []);

//     const handleVillageClick = (id) => {
//         navigate(`/village/${id}`); 
//     };

//     const getStatusClass = (status) => {
//         return `village-item village-${status.split(' ')[0].toLowerCase()}`;
//     };

//     return (
//         <div className="dashboard-container modern-admin-dashboard">

//             {/* Top Search */}
//             <div className="state-search-row">
//                 <div className="state-selector">
//                     <label>{t('state')}:</label>
//                     <select><option>Madhya Pradesh</option></select>
//                 </div>
//                 <div className="search-box">
//                     <input
//                         type="text"
//                         placeholder={t('search_village')}
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                     <FontAwesomeIcon icon={faSearch} />
//                 </div>
//             </div>

//             {/* Key Metrics */}
//             <KeyMetrics />

//             {/* Modern Metrics */}
//             <div className="modern-metrics-grid">
//                 <div className="modern-metric-card" style={{"--card-color":"#0c7cd5"}}>
//                     <div className="metric-card-header">
//                         <div className="metric-icon-wrapper"><FontAwesomeIcon icon={faChartLine} className="metric-main-icon" /></div>
//                     </div>
//                     <div className="metric-card-body">
//                         <span className="metric-card-value">{villageHealthIndex}</span>
//                         <span className="metric-card-title">Village Health Index</span>
//                     </div>
//                 </div>

//                 <div className="modern-metric-card" style={{"--card-color":"#10b981"}}>
//                     <div className="metric-card-header">
//                         <div className="metric-icon-wrapper"><FontAwesomeIcon icon={faLightbulb} className="metric-main-icon" /></div>
//                     </div>
//                     <div className="metric-card-body">
//                         <span className="metric-card-value">{predictedGap.value}%</span>
//                         <span className="metric-card-title">Predicted Gap: {predictedGap.gap}</span>
//                     </div>
//                 </div>
//             </div>

//             {/* Main Grid */}
//             <section className="main-grid">
//                 <div className="map-card card">
//                     <h2>{t('village_mapping')}</h2>
//                     <MapContainer center={mapCenter} zoom={7} scrollWheelZoom={false} className="leaflet-map">
//                         <TileLayer
//                             attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
//                             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                         />
//                         {filteredVillages.map((village) => (
//                             <Marker position={[village.lat, village.lng]} key={village.id}>
//                                 <Popup>
//                                     <div className="popup-content">
//                                         <h3>{i18n.language === 'hi' ? village.name_hi : village.name_en}</h3>
//                                         <p>District: {village.district}</p>
//                                         <p>SC %: {village.sc_percent}%</p>
//                                         <p>Progress: {village.progress}%</p>
//                                         <button onClick={() => handleVillageClick(village.id)} className="detail-popup-btn">
//                                             {t('view_details')}
//                                         </button>
//                                     </div>
//                                 </Popup>
//                             </Marker>
//                         ))}
//                     </MapContainer>
//                     <div className="map-legend-items">
//                         <span className="legend-item good">Good Progress</span>
//                         <span className="legend-item moderate">Moderate Progress</span>
//                         <span className="legend-item poor">Poor Progress</span>
//                     </div>
//                 </div>

//                 <div className="village-list-card card">
//                     <h2>{t('sc_villages')} ({filteredVillages.length})</h2>
//                     <div className="village-list-scroll">
//                         {filteredVillages.map((village) => (
//                             <div key={village.id} className={getStatusClass(village.status)} onClick={() => handleVillageClick(village.id)}>
//                                 <div className="village-info">
//                                     <h3 className="village-name">{i18n.language === 'hi' ? village.name_hi : village.name_en}</h3>
//                                     <p>SC Population: <strong>{village.sc_percent}%</strong> | Progress: {village.progress}%</p>
//                                 </div>
//                                 <div className="village-stats">
//                                     <div className="progress-bar-bg">
//                                         <div className="progress-bar" style={{ width: `${village.progress}%` }}></div>
//                                     </div>
//                                     {village.gaps.includes('None') ? (
//                                         <span className="gap-status ok">{t('no_critical_gaps')}</span>
//                                     ) : (
//                                         <span className="gap-status warning">
//                                             <FontAwesomeIcon icon={faExclamationTriangle} /> {t('gap')}: {village.gaps[0]}
//                                         </span>
//                                     )}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default DashboardPage;










// import React, { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faSearch, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
// import { useNavigate } from 'react-router-dom';

// import villageData from '../data/villageData.json';
// import KeyMetrics from '../components/Dashboard/KeyMetrics.jsx';
// import "../assets/styles/Dashboard.css";

// const DashboardPage = () => {
//     const { t, i18n } = useTranslation();
//     const navigate = useNavigate();

//     const [searchTerm, setSearchTerm] = useState('');
//     const [filteredVillages, setFilteredVillages] = useState(villageData);

//     const mapCenter = [23.471, 78.0];

//     useEffect(() => {
//         const lowerCaseSearch = searchTerm.toLowerCase();
//         const results = villageData.filter(village =>
//             village.name_en.toLowerCase().includes(lowerCaseSearch) ||
//             village.name_hi.toLowerCase().includes(lowerCaseSearch) ||
//             village.district.toLowerCase().includes(lowerCaseSearch)
//         );
//         setFilteredVillages(results);
//     }, [searchTerm]);

//     const handleVillageClick = (id) => {
//         navigate(`/village/${id}`);
//     };

//     const getStatusClass = (status) => {
//         return `village-item village-${status.split(' ')[0].toLowerCase()}`;
//     };

//     return (
//         <div className="dashboard-container">

//             {/* State Selector & Search */}
//             <div className="state-search-row">
//                 <div className="state-selector">
//                     <label>{t('state')}:</label>
//                     <select><option>Madhya Pradesh</option></select>
//                 </div>

//                 <div className="search-box">
//                     <input
//                         type="text"
//                         placeholder={t('search_village')}
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                     <FontAwesomeIcon icon={faSearch} />
//                 </div>
//             </div>

//             {/* Modern Metrics Section */}
//             <section className="modern-admin-dashboard modern-metrics-grid">
//                 <div className="modern-metric-card" style={{ "--card-color": "#0c7cd5" }}>
//                     <div className="metric-card-header">
//                         <div className="metric-icon-wrapper">📊</div>
//                         <div className="metric-card-title">{t('total_villages')}</div>
//                     </div>
//                     <div className="metric-card-body">
//                         <span className="metric-card-value">{villageData.length}</span>
//                     </div>
//                 </div>

//                 <div className="modern-metric-card" style={{ "--card-color": "#28a745" }}>
//                     <div className="metric-card-header">
//                         <div className="metric-icon-wrapper">✅</div>
//                         <div className="metric-card-title">{t('completed_projects')}</div>
//                     </div>
//                     <div className="metric-card-body">
//                         <span className="metric-card-value">
//                             {villageData.filter(v => v.progress === 100).length}
//                         </span>
//                     </div>
//                 </div>

//                 <div className="modern-metric-card" style={{ "--card-color": "#f59e0b" }}>
//                     <div className="metric-card-header">
//                         <div className="metric-icon-wrapper">⚠️</div>
//                         <div className="metric-card-title">{t('at_risk_projects')}</div>
//                     </div>
//                     <div className="metric-card-body">
//                         <span className="metric-card-value">
//                             {villageData.filter(v => v.progress < 80 && v.progress >= 50).length}
//                         </span>
//                     </div>
//                 </div>

//                 <div className="modern-metric-card" style={{ "--card-color": "#ef4444" }}>
//                     <div className="metric-card-header">
//                         <div className="metric-icon-wrapper">❌</div>
//                         <div className="metric-card-title">{t('delayed_projects')}</div>
//                     </div>
//                     <div className="metric-card-body">
//                         <span className="metric-card-value">
//                             {villageData.filter(v => v.progress < 50).length}
//                         </span>
//                     </div>
//                 </div>
//             </section>

//             {/* Key Metrics Section */}
//             <KeyMetrics />

//             {/* Main Grid: Map & Village List */}
//             <section className="main-grid">

//                 {/* Map Card */}
//                 <div className="map-card card">
//                     <h2>{t('village_mapping')}</h2>
//                     <MapContainer center={mapCenter} zoom={7} scrollWheelZoom={false} className="leaflet-map">
//                         <TileLayer
//                             attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//                             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//                         />
//                         {filteredVillages.map((village) => (
//                             <Marker position={[village.lat, village.lng]} key={village.id}>
//                                 <Popup>
//                                     <div className="popup-content">
//                                         <h3>{i18n.language === 'hi' ? village.name_hi : village.name_en}</h3>
//                                         <p>District: {village.district}</p>
//                                         <p>SC %: {village.sc_percent}%</p>
//                                         <p>Progress: {village.progress}%</p>
//                                         <button onClick={() => handleVillageClick(village.id)} className="detail-popup-btn">
//                                             {t('view_details')}
//                                         </button>
//                                     </div>
//                                 </Popup>
//                             </Marker>
//                         ))}
//                     </MapContainer>
//                     <div className="map-legend-items">
//                         <span className="legend-item good">Good Progress</span>
//                         <span className="legend-item moderate">Moderate Progress</span>
//                         <span className="legend-item poor">Poor Progress</span>
//                     </div>
//                 </div>

//                 {/* Village List Card */}
//                 <div className="village-list-card card">
//                     <h2>{t('sc_villages')} ({filteredVillages.length})</h2>
//                     <div className="village-list-scroll">
//                         {filteredVillages.map((village) => (
//                             <div key={village.id} className={getStatusClass(village.status)} onClick={() => handleVillageClick(village.id)}>
//                                 <div className="village-info">
//                                     <h3 className="village-name">{i18n.language === 'hi' ? village.name_hi : village.name_en}</h3>
//                                     <p>SC Population: {village.sc_percent}% | Progress: {village.progress}%</p>
//                                 </div>
//                                 <div className="village-stats">
//                                     <div className="progress-bar-bg">
//                                         <div className="progress-bar" style={{ width: `${village.progress}%` }}></div>
//                                     </div>
//                                     {village.gaps.includes('None') ? (
//                                         <span className="gap-status ok">
//                                             {t('no_critical_gaps')}
//                                         </span>
//                                     ) : (
//                                         <span className="gap-status warning">
//                                             <FontAwesomeIcon icon={faExclamationTriangle} /> {t('gap')}: {village.gaps[0]}
//                                         </span>
//                                     )}
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//             </section>
//         </div>
//     );
// };

// export default DashboardPage;










// // src/pages/DashboardPage.jsx
// import React, { useState, useEffect } from "react";
// import { useTranslation } from "react-i18next";
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faSearch, faExclamationTriangle } from "@fortawesome/free-solid-svg-icons";
// import { useNavigate } from "react-router-dom";

// import villages from "../data/villageData";
// import KeyMetrics from "../components/Dashboard/KeyMetrics";
// import "../assets/styles/Dashboard.css";

// const DashboardPage = () => {
//   const { t, i18n } = useTranslation();
//   const navigate = useNavigate();

//   const [searchTerm, setSearchTerm] = useState("");
//   const [filtered, setFiltered] = useState(villages);
//   const mapCenter = [23.471, 78.0];

//   useEffect(() => {
//     const q = searchTerm.trim().toLowerCase();
//     if (!q) return setFiltered(villages);
//     setFiltered(
//       villages.filter(v =>
//         v.name_en.toLowerCase().includes(q) ||
//         v.name_hi.toLowerCase().includes(q) ||
//         v.district.toLowerCase().includes(q)
//       )
//     );
//   }, [searchTerm]);

//   const goToVillage = (id) => {
//     navigate(`/village/${id}`);
//   };

//   const statusClass = (progress) => {
//     if (progress >= 80) return "village-good";
//     if (progress >= 50) return "village-moderate";
//     return "village-poor";
//   };

//   return (
//     <div className="dashboard-container">
//       {/* Top row */}
//       <div className="state-search-row">
//         <div className="state-selector">
//           <label>{t("state") || "State"}:</label>
//           <select>
//             <option>Madhya Pradesh</option>
//           </select>
//         </div>

//         <div className="search-box">
//           <input
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             placeholder={t("search_village") || "Search village, district..."}
//           />
//           <FontAwesomeIcon icon={faSearch} />
//         </div>
//       </div>

//       <KeyMetrics />

//       {/* Simple modern metrics (top quick view) */}
//       {/* You can remove this if KeyMetrics suffices */}
//       <section className="modern-admin-dashboard modern-metrics-grid">
//         <div className="modern-metric-card" style={{ "--card-color": "#0c7cd5" }}>
//           <div className="metric-card-header">
//             <div className="metric-icon-wrapper">📊</div>
//           </div>
//           <div className="metric-card-body">
//             <span className="metric-card-value">{villages.length}</span>
//             <p className="metric-card-title">Total Villages</p>
//           </div>
//         </div>
//         <div className="modern-metric-card" style={{ "--card-color": "#10b981" }}>
//           <div className="metric-card-header">
//             <div className="metric-icon-wrapper">✅</div>
//           </div>
//           <div className="metric-card-body">
//             <span className="metric-card-value">{villages.filter(v => v.progress === 100).length}</span>
//             <p className="metric-card-title">Completed</p>
//           </div>
//         </div>
//       </section>

//       <section className="main-grid">
//         <div className="map-card card">
//           <h2>{t("village_mapping") || "Village Mapping"}</h2>
//           <MapContainer center={mapCenter} zoom={7} scrollWheelZoom={false} className="leaflet-map">
//             <TileLayer
//               attribution='&copy; OpenStreetMap contributors'
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//             />
//             {filtered.map(v => (
//               <Marker position={[v.lat, v.lng]} key={v.id}>
//                 <Popup>
//                   <div className="popup-content">
//                     <h3>{i18n.language === "hi" ? v.name_hi : v.name_en}</h3>
//                     <p>District: {v.district}</p>
//                     <p>Progress: {v.progress}%</p>
//                     <button className="detail-popup-btn" onClick={() => goToVillage(v.id)}>View Details</button>
//                   </div>
//                 </Popup>
//               </Marker>
//             ))}
//           </MapContainer>

//           <div className="map-legend-items">
//             <span className="legend-item good">Good Progress</span>
//             <span className="legend-item moderate">Moderate Progress</span>
//             <span className="legend-item poor">Poor Progress</span>
//           </div>
//         </div>

//         <div className="village-list-card card">
//           <h2>{t("sc_villages") || "SC Villages"} ({filtered.length})</h2>
//           <div className="village-list-scroll">
//             {filtered.map(v => (
//               <div key={v.id} className={`village-item ${statusClass(v.progress)}`} onClick={() => goToVillage(v.id)}>
//                 <div className="village-info">
//                   <h3 className="village-name">{i18n.language === "hi" ? v.name_hi : v.name_en}</h3>
//                   <p>SC Population: <strong>{v.sc_percent}%</strong> | Progress: {v.progress}%</p>
//                 </div>

//                 <div className="village-stats">
//                   <div className="progress-bar-bg">
//                     <div className="progress-bar" style={{ width: `${v.progress}%` }}></div>
//                   </div>

//                   {v.gaps && v.gaps.length && v.gaps[0] !== "None" ? (
//                     <span className="gap-status warning"><FontAwesomeIcon icon={faExclamationTriangle} /> {v.gaps[0]}</span>
//                   ) : (
//                     <span className="gap-status ok">No Critical Gaps</span>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default DashboardPage;











// import React, { useState, useEffect } from "react";
// import { useTranslation } from "react-i18next";
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faSearch, faExclamationTriangle } from "@fortawesome/free-solid-svg-icons";
// import { useNavigate } from "react-router-dom";

// import villages from "../data/villageData.json"; // नया dynamic village data
// import KeyMetrics from "../components/Dashboard/KeyMetrics";
// import "../assets/styles/Dashboard.css";

// const DashboardPage = () => {
//   const { t, i18n } = useTranslation();
//   const navigate = useNavigate();

//   const [searchTerm, setSearchTerm] = useState("");
//   const [filtered, setFiltered] = useState(villages);

//   const mapCenter = [23.471, 78.0];

//   useEffect(() => {
//     const q = searchTerm.trim().toLowerCase();
//     if (!q) return setFiltered(villages);
//     setFiltered(
//       villages.filter(v =>
//         v.name_en.toLowerCase().includes(q) ||
//         v.name_hi.toLowerCase().includes(q) ||
//         v.district.toLowerCase().includes(q)
//       )
//     );
//   }, [searchTerm]);

//   const goToVillage = (id) => {
//     navigate(`/village/${id}`);
//   };

//   const statusClass = (progress) => {
//     if (progress >= 80) return "village-good";
//     if (progress >= 50) return "village-moderate";
//     return "village-poor";
//   };

//   return (
//     <div className="dashboard-container">
//       {/* Search Section */}
//       <div className="state-search-row">
//         <div className="state-selector">
//           <label>{t("state") || "State"}:</label>
//           <select>
//             <option>Madhya Pradesh</option>
//           </select>
//         </div>

//         <div className="search-box">
//           <input
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             placeholder={t("search_village") || "Search village, district..."}
//           />
//           <FontAwesomeIcon icon={faSearch} />
//         </div>
//       </div>

//       {/* Key Metrics */}
//       <KeyMetrics />

//       {/* Quick View Metrics */}
//       <section className="modern-admin-dashboard modern-metrics-grid">
//         <div className="modern-metric-card" style={{ "--card-color": "#0c7cd5" }}>
//           <div className="metric-card-header">
//             <div className="metric-icon-wrapper">📊</div>
//           </div>
//           <div className="metric-card-body">
//             <span className="metric-card-value">{villages.length}</span>
//             <p className="metric-card-title">Total Villages</p>
//           </div>
//         </div>
//         <div className="modern-metric-card" style={{ "--card-color": "#10b981" }}>
//           <div className="metric-card-header">
//             <div className="metric-icon-wrapper">✅</div>
//           </div>
//           <div className="metric-card-body">
//             <span className="metric-card-value">{villages.filter(v => v.progress === 100).length}</span>
//             <p className="metric-card-title">Completed</p>
//           </div>
//         </div>
//       </section>

//       {/* Map + Village List */}
//       <section className="main-grid">
//         {/* Map */}
//         <div className="map-card card">
//           <h2>{t("village_mapping") || "Village Mapping"}</h2>
//           <MapContainer center={mapCenter} zoom={7} scrollWheelZoom={false} className="leaflet-map">
//             <TileLayer
//               attribution='&copy; OpenStreetMap contributors'
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//             />
//             {filtered.map(v => (
//               <Marker position={[v.lat, v.lng]} key={v.id}>
//                 <Popup>
//                   <div className="popup-content">
//                     <h3>{i18n.language === "hi" ? v.name_hi : v.name_en}</h3>
//                     <p>District: {v.district}</p>
//                     <p>Progress: {v.progress}%</p>
//                     <button className="detail-popup-btn" onClick={() => goToVillage(v.id)}>View Details</button>
//                   </div>
//                 </Popup>
//               </Marker>
//             ))}
//           </MapContainer>

//           <div className="map-legend-items">
//             <span className="legend-item good">Good Progress</span>
//             <span className="legend-item moderate">Moderate Progress</span>
//             <span className="legend-item poor">Poor Progress</span>
//           </div>
//         </div>

//         {/* Village List */}
//         <div className="village-list-card card">
//           <h2>{t("sc_villages") || "SC Villages"} ({filtered.length})</h2>
//           <div className="village-list-scroll">
//             {filtered.map(v => (
//               <div key={v.id} className={`village-item ${statusClass(v.progress)}`} onClick={() => goToVillage(v.id)}>
//                 <div className="village-info">
//                   <h3 className="village-name">{i18n.language === "hi" ? v.name_hi : v.name_en}</h3>
//                   <p>SC Population: <strong>{v.sc_percent}%</strong> | Progress: {v.progress}%</p>
//                 </div>

//                 <div className="village-stats">
//                   <div className="progress-bar-bg">
//                     <div className="progress-bar" style={{ width: `${v.progress}%` }}></div>
//                   </div>

//                   {v.project_status && Object.keys(v.project_status).length > 0 ? (
//                     <span className="gap-status warning">
//                       <FontAwesomeIcon icon={faExclamationTriangle} /> {Object.keys(v.project_status)[0]}: {v.project_status[Object.keys(v.project_status)[0]]}
//                     </span>
//                   ) : (
//                     <span className="gap-status ok">No Critical Gaps</span>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default DashboardPage;










// src/pages/DashboardPage.jsx
// import React, { useState, useEffect } from "react";
// import { useTranslation } from "react-i18next";
// import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faSearch, faExclamationTriangle, faChartPie, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
// import { useNavigate } from "react-router-dom";

// import villages from "../data/villageData.json"; // dynamic village data
// import KeyMetrics from "../components/Dashboard/KeyMetrics";
// import "../assets/styles/Dashboard.css";

// const DashboardPage = () => {
//   const { t, i18n } = useTranslation();
//   const navigate = useNavigate();

//   const [searchTerm, setSearchTerm] = useState("");
//   const [filtered, setFiltered] = useState(villages);

//   const mapCenter = [23.471, 78.0];

//   useEffect(() => {
//     const q = searchTerm.trim().toLowerCase();
//     if (!q) return setFiltered(villages);
//     setFiltered(
//       villages.filter(v =>
//         v.name_en.toLowerCase().includes(q) ||
//         v.name_hi.toLowerCase().includes(q) ||
//         v.district.toLowerCase().includes(q)
//       )
//     );
//   }, [searchTerm]);

//   const goToVillage = (id) => {
//     navigate(`/village/${id}`);
//   };

//   const statusClass = (progress) => {
//     if (progress >= 80) return "village-good";
//     if (progress >= 50) return "village-moderate";
//     return "village-poor";
//   };

//   return (
//     <div className="dashboard-container">
//       {/* Search Section */}
//       <div className="state-search-row">
//         <div className="state-selector">
//           <label>{t("state") || "State"}:</label>
//           <select>
//             <option>Madhya Pradesh</option>
//           </select>
//         </div>

//         <div className="search-box">
//           <input
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             placeholder={t("search_village") || "Search village, district..."}
//           />
//           <FontAwesomeIcon icon={faSearch} />
//         </div>
//       </div>

//       {/* Key Metrics */}
//       <KeyMetrics />

//       {/* Quick View Metrics */}
//       <section className="modern-admin-dashboard modern-metrics-grid">
//         <div className="modern-metric-card" style={{ "--card-color": "#0c7cd5" }}>
//           <div className="metric-card-header">
//             <div className="metric-icon-wrapper">📊</div>
//           </div>
//           <div className="metric-card-body">
//             <span className="metric-card-value">{villages.length}</span>
//             <p className="metric-card-title">Total Villages</p>
//           </div>
//         </div>
//         <div className="modern-metric-card" style={{ "--card-color": "#10b981" }}>
//           <div className="metric-card-header">
//             <div className="metric-icon-wrapper">✅</div>
//           </div>
//           <div className="metric-card-body">
//             <span className="metric-card-value">{villages.filter(v => v.progress === 100).length}</span>
//             <p className="metric-card-title">Completed</p>
//           </div>
//         </div>
//       </section>

//       {/* Map + Village List */}
//       <section className="main-grid">
//         {/* Map */}
//         <div className="map-card card">
//           <h2>{t("village_mapping") || "Village Mapping"}</h2>
//           <MapContainer center={mapCenter} zoom={7} scrollWheelZoom={false} className="leaflet-map">
//             <TileLayer
//               attribution='&copy; OpenStreetMap contributors'
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//             />
//             {filtered.map(v => (
//               <Marker position={[v.lat, v.lng]} key={v.id}>
//                 <Popup>
//                   <div className="popup-content">
//                     <h3>{i18n.language === "hi" ? v.name_hi : v.name_en}</h3>
//                     <p>District: {v.district}</p>
//                     <p>Progress: {v.progress}%</p>
//                     <button className="detail-popup-btn" onClick={() => goToVillage(v.id)}>View Details</button>
//                   </div>
//                 </Popup>
//               </Marker>
//             ))}
//           </MapContainer>

//           <div className="map-legend-items">
//             <span className="legend-item good">Good Progress</span>
//             <span className="legend-item moderate">Moderate Progress</span>
//             <span className="legend-item poor">Poor Progress</span>
//           </div>
//         </div>

//         {/* Village List */}
//         <div className="village-list-card card">
//           <h2>{t("sc_villages") || "SC Villages"} ({filtered.length})</h2>
//           <div className="village-list-scroll">
//             {filtered.map(v => (
//               <div key={v.id} className={`village-item ${statusClass(v.progress)}`} onClick={() => goToVillage(v.id)}>
//                 <div className="village-info">
//                   <h3 className="village-name">{i18n.language === "hi" ? v.name_hi : v.name_en}</h3>
//                   <p>SC Population: <strong>{v.sc_percent}%</strong> | Progress: {v.progress}%</p>
//                 </div>

//                 <div className="village-stats">
//                   <div className="progress-bar-bg">
//                     <div className="progress-bar" style={{ width: `${v.progress}%` }}></div>
//                   </div>

//                   {v.project_status && Object.keys(v.project_status).length > 0 ? (
//                     <span className="gap-status warning">
//                       <FontAwesomeIcon icon={faExclamationTriangle} /> {Object.keys(v.project_status)[0]}: {v.project_status[Object.keys(v.project_status)[0]]}
//                     </span>
//                   ) : (
//                     <span className="gap-status ok">No Critical Gaps</span>
//                   )}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default DashboardPage;







import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch, faExclamationTriangle } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

import villages from "../data/villageData.json";
import "../assets/styles/Dashboard.css";

const DashboardPage = () => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [filtered, setFiltered] = useState(villages);

  const mapCenter = [23.471, 78.0];

  useEffect(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return setFiltered(villages);
    setFiltered(
      villages.filter(v =>
        v.name_en.toLowerCase().includes(q) ||
        v.name_hi.toLowerCase().includes(q) ||
        v.district.toLowerCase().includes(q)
      )
    );
  }, [searchTerm]);

  const goToVillage = (id) => {
    navigate(`/village/${id}`);
  };

  const statusClass = (progress) => {
    if (progress >= 80) return "village-good";
    if (progress >= 50) return "village-moderate";
    return "village-poor";
  };

  return (
    <div className="dashboard-container">
      {/* Search */}
      <div className="state-search-row">
        <div className="state-selector">
          <label>{t("state") || "State"}:</label>
          <select>
            <option>Madhya Pradesh</option>
          </select>
        </div>

        <div className="search-box">
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t("search_village") || "Search village, district..."}
          />
          <FontAwesomeIcon icon={faSearch} />
        </div>
      </div>

      {/* Metrics */}
      <section className="modern-admin-dashboard modern-metrics-grid">
        <div className="modern-metric-card" style={{ "--card-color": "#0c7cd5" }}>
          <div className="metric-card-header">📊</div>
          <div className="metric-card-body">
            <span className="metric-card-value">{villages.length}</span>
            <p>Total Villages</p>
          </div>
        </div>
        <div className="modern-metric-card" style={{ "--card-color": "#10b981" }}>
          <div className="metric-card-header">✅</div>
          <div className="metric-card-body">
            <span className="metric-card-value">{villages.filter(v => v.progress >= 100).length}</span>
            <p>Completed</p>
          </div>
        </div>
      </section>

      {/* Map + List */}
      <section className="main-grid">
        <div className="map-card card">
          <h2>{t("village_mapping") || "Village Mapping"}</h2>
          <MapContainer center={mapCenter} zoom={7} scrollWheelZoom={false} className="leaflet-map">
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {filtered.map(v => (
              <Marker position={[v.lat, v.lng]} key={v.id}>
                <Popup>
                  <div className="popup-content">
                    <h3>{i18n.language === "hi" ? v.name_hi : v.name_en}</h3>
                    <p>District: {v.district}</p>
                    <p>Progress: {v.progress}%</p>
                    <button onClick={() => goToVillage(v.id)}>View Details</button>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <div className="village-list-card card">
          <h2>Villages ({filtered.length})</h2>
          <div className="village-list-scroll">
            {filtered.map(v => (
              <div key={v.id} className={`village-item ${statusClass(v.progress)}`} onClick={() => goToVillage(v.id)}>
                <h3>{i18n.language === "hi" ? v.name_hi : v.name_en}</h3>
                <p>SC Population: {v.sc_percent}% | Progress: {v.progress}%</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
