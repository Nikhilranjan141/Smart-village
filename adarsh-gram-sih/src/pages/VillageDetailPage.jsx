// import React, { useState, useEffect } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import villageData from '../data/villageData.json';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faArrowLeft, faChartBar, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';

// import '../assets/styles/Dashboard.css';

// const VillageDetailPage = () => {
//     const { id } = useParams(); // URL से गांव की ID प्राप्त करें
//     const { t, i18n } = useTranslation();
//     const [village, setVillage] = useState(null);

//     useEffect(() => {
//         // ID के आधार पर गांव का डेटा खोजें
//         const foundVillage = villageData.find(v => v.id === parseInt(id));
//         setVillage(foundVillage);
//     }, [id]);

//     if (!village) {
//         return (
//             <div className="container detail-page-container">
//                 <h1>Village Not Found</h1>
//                 <p>Could not find village details for ID: {id}</p>
//                 <Link to="/" className="back-link"><FontAwesomeIcon icon={faArrowLeft} /> Back to Dashboard</Link>
//             </div>
//         );
//     }
    
//     // वर्तमान भाषा के अनुसार नाम चुनें
//     const villageName = i18n.language === 'hi' ? village.name_hi : village.name_en;

//     return (
//         <div className="detail-page-container">
//             <Link to="/" className="back-link">
//                 <FontAwesomeIcon icon={faArrowLeft} /> Back to Dashboard
//             </Link>
            
//             <div className="detail-header card">
//                 <h1>{villageName} ({village.district})</h1>
//                 <div className="progress-indicator">
//                     <span className={`status-label ${village.status.split(' ')[0].toLowerCase()}`}>{village.status}</span>
//                     <div className="progress-bar-bg">
//                         <div className="progress-bar" style={{ width: `${village.progress}%` }}></div>
//                     </div>
//                     <strong>{village.progress}% Overall Progress</strong>
//                 </div>
//             </div>

//             <section className="detail-grid">
//                 {/* Dummy Project Status Card */}
//                 <div className="project-status-card card">
//                     <h2><FontAwesomeIcon icon={faChartBar} /> Project Status Summary</h2>
//                     <ul>
//                         <li>Road Construction: 45% (Delayed)</li>
//                         <li>School Building: 80% (On Track)</li>
//                         <li>Water Supply: 100% (Completed)</li>
//                         <li>**SC Population:** {village.sc_percent}%</li>
//                     </ul>
//                     <p className="mt-4">This is the detail page for **{villageName}**. Here you would integrate detailed charts, project lists, and photos.</p>
//                 </div>
                
//                 {/* Dummy Map/Location Card */}
//                 <div className="location-card card">
//                     <h2><FontAwesomeIcon icon={faMapMarkerAlt} /> Location Details</h2>
//                     <p>Latitude: {village.lat}, Longitude: {village.lng}</p>
//                     <div className="map-placeholder">
//                         {/* The actual Leaflet map component would go here */}
//                         <p style={{textAlign: 'center', padding: '50px', backgroundColor: '#f0f0f0', border: '1px solid #ccc'}}>Map of {villageName}</p>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default VillageDetailPage;






// import React, { useState, useEffect } from "react";
// import { useParams, Link, useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faArrowLeft, faChartBar, faMapMarkerAlt, faInfoCircle } from "@fortawesome/free-solid-svg-icons";
// import villageData from "../data/villageData.json";
// import "../assets/styles/VillageDetailPage.css";


// const VillageDetailPage = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   // find village from JSON
//   const village = villageData.find(v => v.id === parseInt(id));

//   if (!village) {
//     return (
//       <div className="village-error">
//         <h2>⚠️ Village not found</h2>
//         <button className="back-btn" onClick={() => navigate(-1)}>
//           <FontAwesomeIcon icon={faArrowLeft} /> Go Back
//         </button>
//       </div>
//     );
//   }

//   // dynamic OpenStreetMap URL
//   const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
//     village.lng - 0.02
//   }%2C${village.lat - 0.02}%2C${village.lng + 0.02}%2C${village.lat + 0.02}&layer=mapnik&marker=${village.lat}%2C${village.lng}`;

//   return (
//     <div className="village-detail-container">
//       <header className="village-header">
//         <button onClick={() => navigate(-1)} className="back-link">
//           <FontAwesomeIcon icon={faArrowLeft} /> Back
//         </button>
//         <h1>
//           {village.name_en} <span className="village-hi">({village.name_hi})</span>
//         </h1>
//         <p className="village-location">
//           <FontAwesomeIcon icon={faMapMarkerAlt} /> {village.district}, {village.state}
//         </p>
//       </header>

//       <div className="village-stats card">
//         <h2>
//           <FontAwesomeIcon icon={faInfoCircle} /> Overview
//         </h2>
//         <ul>
//           <li>
//             <strong>Population:</strong> {village.population}
//           </li>
//           <li>
//             <strong>SC Population:</strong> {village.sc_percent}%
//           </li>
//           <li>
//             <strong>Development Score:</strong> {village.developmentScore}
//           </li>
//           <li>
//             <strong>Progress:</strong>{" "}
//             <span className="progress-text">{village.progress}%</span>
//           </li>
//         </ul>

//         <div className="progress-bar-container">
//           <div
//             className="progress-bar"
//             style={{ width: `${village.progress}%` }}
//           ></div>
//         </div>
//       </div>

//       <div className="village-main-grid">
//         {/* Amenities Section */}
//         <div className="village-amenities card">
//           <h2>
//             <FontAwesomeIcon icon={faChartBar} /> Key Amenities
//           </h2>
//           <ul>
//             {Object.entries(village.amenities || {}).map(([key, value]) => (
//               <li key={key}>
//                 <strong>{key.replace(/_/g, " ")}:</strong> {value}
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Map Section */}
//         <div className="village-map card">
//           <h2>
//             <FontAwesomeIcon icon={faMapMarkerAlt} /> Map of {village.name_en}
//           </h2>
//           <iframe
//             title={`map-${village.id}`}
//             src={mapUrl}
//             className="village-map-frame"
//             allowFullScreen
//             loading="lazy"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VillageDetailPage;







// import React from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { useTranslation } from "react-i18next";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faArrowLeft, faChartBar, faMapMarkerAlt, faInfoCircle } from "@fortawesome/free-solid-svg-icons";
// import villageData from "../data/villageData.json";
// import "../assets/styles/VillageDetailPage.css";

// const VillageDetailPage = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { i18n } = useTranslation();

//   // Find village from JSON dynamically
//   const village = villageData.find(v => v.id === parseInt(id));

//   if (!village) {
//     return (
//       <div className="village-error">
//         <h2>⚠️ Village not found</h2>
//         <button className="back-btn" onClick={() => navigate(-1)}>
//           <FontAwesomeIcon icon={faArrowLeft} /> Go Back
//         </button>
//       </div>
//     );
//   }

//   // Dynamic OpenStreetMap embed URL
//   const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
//     village.lng - 0.02
//   }%2C${village.lat - 0.02}%2C${village.lng + 0.02}%2C${village.lat + 0.02}&layer=mapnik&marker=${village.lat}%2C${village.lng}`;

//   const villageName = i18n.language === "hi" ? village.name_hi : village.name_en;

//   return (
//     <div className="village-detail-container">
//       {/* Header */}
//       <header className="village-header">
//         <button onClick={() => navigate(-1)} className="back-link">
//           <FontAwesomeIcon icon={faArrowLeft} /> Back
//         </button>
//         <h1>
//           {villageName} <span className="village-hi">({village.name_hi})</span>
//         </h1>
//         <p className="village-location">
//           <FontAwesomeIcon icon={faMapMarkerAlt} /> {village.district}, {village.state}
//         </p>
//       </header>

//       {/* Overview */}
//       <div className="village-stats card">
//         <h2>
//           <FontAwesomeIcon icon={faInfoCircle} /> Overview
//         </h2>
//         <ul>
//           <li><strong>Population:</strong> {village.population}</li>
//           <li><strong>SC Population:</strong> {village.sc_percent}%</li>
//           <li><strong>Development Score:</strong> {village.developmentScore}</li>
//           <li><strong>Progress:</strong> <span className="progress-text">{village.progress}%</span></li>
//         </ul>

//         <div className="progress-bar-container">
//           <div className="progress-bar" style={{ width: `${village.progress}%` }}></div>
//         </div>
//       </div>

//       {/* Main Grid */}
//       <div className="village-main-grid">
//         {/* Project Status */}
//         <div className="village-project-status card">
//           <h2><FontAwesomeIcon icon={faChartBar} /> Project Status</h2>
//           <ul>
//             {village.project_status &&
//               Object.entries(village.project_status).map(([project, status]) => (
//                 <li key={project}>
//                   <strong>{project}:</strong> {status}
//                 </li>
//               ))
//             }
//           </ul>
//         </div>

//         {/* Amenities */}
//         <div className="village-amenities card">
//           <h2><FontAwesomeIcon icon={faChartBar} /> Key Amenities</h2>
//           <ul>
//             {village.amenities &&
//               Object.entries(village.amenities).map(([key, value]) => (
//                 <li key={key}>
//                   <strong>{key.replace(/_/g, " ")}:</strong> {value}
//                 </li>
//               ))
//             }
//           </ul>
//         </div>

//         {/* Map */}
//         <div className="village-map card">
//           <h2><FontAwesomeIcon icon={faMapMarkerAlt} /> Map of {villageName}</h2>
//           <iframe
//             title={`map-${village.id}`}
//             src={mapUrl}
//             className="village-map-frame"
//             allowFullScreen
//             loading="lazy"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VillageDetailPage;













import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faChartBar, faMapMarkerAlt, faInfoCircle } from "@fortawesome/free-solid-svg-icons";
import villageData from "../data/villageData.json";
import "../assets/styles/VillageDetailPage.css";

const VillageDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const village = villageData.find(v => v.id === parseInt(id));

  if (!village) {
    return (
      <div className="village-error">
        <h2>⚠️ Village not found</h2>
        <button onClick={() => navigate(-1)}><FontAwesomeIcon icon={faArrowLeft} /> Go Back</button>
      </div>
    );
  }

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    village.lng - 0.02
  }%2C${village.lat - 0.02}%2C${village.lng + 0.02}%2C${village.lat + 0.02}&layer=mapnik&marker=${village.lat}%2C${village.lng}`;

  return (
    <div className="village-detail-container">
      <header className="village-header">
        <button onClick={() => navigate(-1)}><FontAwesomeIcon icon={faArrowLeft} /> Back</button>
        <h1>{village.name_en} <span>({village.name_hi})</span></h1>
        <p><FontAwesomeIcon icon={faMapMarkerAlt} /> {village.district}, {village.state}</p>
      </header>

      {/* Overview */}
      <div className="village-overview card">
        <h2><FontAwesomeIcon icon={faInfoCircle} /> Overview</h2>
        <ul>
          <li><strong>Population:</strong> {village.population}</li>
          <li><strong>SC Population:</strong> {village.sc_percent}%</li>
          <li><strong>Development Score:</strong> {village.developmentScore}</li>
          <li><strong>Progress:</strong> {village.progress}%</li>
        </ul>
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${village.progress}%` }}></div>
        </div>
      </div>

      {/* Amenities */}
      <div className="village-amenities card">
        <h2><FontAwesomeIcon icon={faChartBar} /> Key Amenities</h2>
        <ul>
          {Object.entries(village.amenities).map(([key, value]) => (
            <li key={key}><strong>{key}:</strong> {value}</li>
          ))}
        </ul>
      </div>

      {/* Map */}
      <div className="village-map card">
        <h2><FontAwesomeIcon icon={faMapMarkerAlt} /> Map</h2>
        <iframe title={`map-${village.id}`} src={mapUrl} className="village-map-frame" loading="lazy" />
      </div>
    </div>
  );
};

export default VillageDetailPage;
