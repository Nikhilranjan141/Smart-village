// import React, { useState } from 'react';
// import { useTranslation } from 'react-i18next';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faCamera, faCommentDots, faTag, faSave, faFileUpload } from '@fortawesome/free-solid-svg-icons';
// // Based on image 'Screenshot 2025-10-07 183342.png'

// const DataCollectionPage = () => {
//     const { t } = useTranslation();
//     const [progress, setProgress] = useState(65);

//     return (
//         <div className="data-collection-page">
//             <h2>{t('data_collection_title')}</h2>
            
//             <section className="progress-update-section admin-section">
//                 <h3>{t('progress_update')} ({progress}%)</h3>
//                 <div className="slider-container">
//                     <input 
//                         type="range" 
//                         min="0" 
//                         max="100" 
//                         value={progress} 
//                         onChange={(e) => setProgress(e.target.value)} 
//                         className="progress-slider"
//                     />
//                     <span className="progress-value">{progress}%</span>
//                 </div>
                
//                 <button className="site-photos-btn">
//                     <FontAwesomeIcon icon={faCamera} />
//                     {t('set_new_progress')} / {t('site_photos')}
//                 </button>
//             </section>
            
//             <section className="issue-comment-section admin-section">
//                 <h3>{t('issue_comment_title')}</h3>
//                 <div className="issue-box">
//                     <p><strong>{t('issue')}:</strong> {t('issue_youth_unemployment')}</p>
//                     <p><strong>{t('suggestion')}:</strong> {t('suggestion_vocational_center')}</p>
//                 </div>
                
//                 <div className="comment-box">
//                     <FontAwesomeIcon icon={faCommentDots} />
//                     <textarea placeholder={t('enter_comments_placeholder')} rows="3"></textarea>
//                 </div>
//             </section>

//             <section className="tags-meta-section admin-section">
//                 <h3>{t('tags_meta_title')}</h3>
//                 <div className="tag-list">
//                     <span className="tag on-track"><FontAwesomeIcon icon={faTag} /> {t('tag_on_track')}</span>
//                     <span className="meta-info">{t('meta_info')}: 1-208 - 12.5/029</span>
//                 </div>
//             </section>
            
//             <div className="action-buttons-bottom">
//                 <button className="action-btn sync-btn"><FontAwesomeIcon icon={faSave} /> {t('sync_offline_data')}</button>
//                 <button className="action-btn submit-btn"><FontAwesomeIcon icon={faFileUpload} /> {t('submit_update')}</button>
//             </div>
//         </div>
//     );
// };

// export default DataCollectionPage;








// import React, { useState } from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faCamera, faCommentDots, faSave, faFileUpload } from '@fortawesome/free-solid-svg-icons';
// import { useTranslation } from 'react-i18next';
// import "../../assets/styles/DataCollectionPage.css";

// const DataCollectionPage = () => {
//   const { t } = useTranslation();
//   const [progress, setProgress] = useState(65);
//   const [imagePreview, setImagePreview] = useState(null);
//   const [status, setStatus] = useState("On Track");

//   const handleProgressChange = e => {
//     const val = +e.target.value;
//     setProgress(val);
//     setStatus(val < 50 ? "Delayed" : val < 80 ? "At Risk" : "On Track");
//   };

//   const handleImageUpload = e => {
//     const file = e.target.files[0];
//     if (file) setImagePreview(URL.createObjectURL(file));
//   };

//   return (
//     <div className="data-collection-page">
//       <h2>📷 {t('Data Collection & Updates')}</h2>

//       <div className="section">
//         <h3>Progress ({progress}%)</h3>
//         <input type="range" min="0" max="100" value={progress} onChange={handleProgressChange} />
//         <p className={`status ${status.toLowerCase()}`}>{status}</p>
//       </div>

//       <div className="section upload">
//         <input type="file" accept="image/*" onChange={handleImageUpload} />
//         {imagePreview && <img src={imagePreview} alt="Preview" className="upload-preview" />}
//         <button><FontAwesomeIcon icon={faCamera} /> Upload Site Photo</button>
//       </div>

//       <div className="section comments">
//         <FontAwesomeIcon icon={faCommentDots} /> 
//         <textarea placeholder="Add remarks or observations..."></textarea>
//       </div>


//       <div className="actions">
//         <button><FontAwesomeIcon icon={faSave} /> Save Offline</button>
//         <button><FontAwesomeIcon icon={faFileUpload} /> Submit</button>
//       </div>
//     </div>
//   );
// };

// export default DataCollectionPage;















// import React, { useState } from "react";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faCamera, faCommentDots, faSave, faFileUpload } from "@fortawesome/free-solid-svg-icons";
// import "../../assets/styles/DataCollectionPage.css";

// const DataCollectionPage = () => {
//   const [progress, setProgress] = useState(65);
//   const [imagePreview, setImagePreview] = useState(null);
//   const [status, setStatus] = useState("On Track");

//   const handleProgressChange = e => {
//     const val = +e.target.value;
//     setProgress(val);
//     setStatus(val < 50 ? "Delayed" : val < 80 ? "At Risk" : "On Track");
//   };

//   const handleImageUpload = e => {
//     const file = e.target.files[0];
//     if (file) setImagePreview(URL.createObjectURL(file));
//   };

//   return (
//     <div className="data-collection-page">
//       <h2>Data Collection & Updates</h2>

//       <div>
//         <label>Progress: {progress}%</label>
//         <input type="range" min="0" max="100" value={progress} onChange={handleProgressChange} />
//         <p>Status: {status}</p>
//       </div>

//       <div>
//         <input type="file" accept="image/*" onChange={handleImageUpload} />
//         {imagePreview && <img src={imagePreview} alt="Preview" className="upload-preview" />}
//         <button><FontAwesomeIcon icon={faCamera} /> Upload Photo</button>
//       </div>

//       <div>
//         <FontAwesomeIcon icon={faCommentDots} />
//         <textarea placeholder="Remarks..." />
//       </div>

//       <div>
//         <button><FontAwesomeIcon icon={faSave} /> Save Offline</button>
//         <button><FontAwesomeIcon icon={faFileUpload} /> Submit</button>
//       </div>
//     </div>
//   );
// };

// export default DataCollectionPage;










import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faCamera, faCommentDots, faSave, faFileUpload, 
  faMapMarkerAlt, faCalendar, faUser, faChartLine,
  faCheckCircle, faExclamationTriangle, faClock,
  faCloudUploadAlt, faSync, faDownload, faQrcode,
  faMicrophone, faVideo, faMapPin, faLocationDot,
  faFileExcel, faFilePdf, faPrint, faShareAlt,
  faDatabase, faMobileAlt, faWifi, faCloud,
  faUsers, faHome, faBuilding // Added missing icons
} from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";
import "../../assets/styles/DataCollectionPage.css";

const DataCollectionPage = () => {
  const [progress, setProgress] = useState(65);
  const [imagePreview, setImagePreview] = useState(null);
  const [status, setStatus] = useState("On Track");
  const [activeTab, setActiveTab] = useState("field");
  const [formData, setFormData] = useState({
    projectName: "SC Majority Village - Rampur Development",
    location: "Rampur, Uttar Pradesh",
    date: new Date().toISOString().split('T')[0],
    collectorName: "Rajesh Kumar",
    remarks: "",
    beneficiaryCount: 120,
    infrastructureProgress: 75,
    educationProgress: 60,
    healthcareProgress: 45,
    employmentProgress: 30
  });
  const [mediaFiles, setMediaFiles] = useState([]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncStatus, setSyncStatus] = useState("synced");
  const [showQR, setShowQR] = useState(false);

  // Sample previous submissions
  const previousSubmissions = [
    { id: 1, date: "2024-01-08", progress: 58, status: "Submitted", images: 3 },
    { id: 2, date: "2024-01-01", progress: 45, status: "Submitted", images: 2 },
    { id: 3, date: "2023-12-25", progress: 30, status: "Draft", images: 1 }
  ];

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleProgressChange = (e, field = null) => {
    const val = +e.target.value;
    if (field) {
      setFormData(prev => ({ ...prev, [field]: val }));
    } else {
      setProgress(val);
      setStatus(val < 50 ? "Delayed" : val < 80 ? "At Risk" : "On Track");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newFiles = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      type: 'image',
      timestamp: new Date().toISOString()
    }));
    setMediaFiles(prev => [...prev, ...newFiles]);
  };

  const handleVideoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const videoFile = {
        file,
        preview: URL.createObjectURL(file),
        type: 'video',
        timestamp: new Date().toISOString()
      };
      setMediaFiles(prev => [...prev, videoFile]);
    }
  };

  const handleAudioRecord = () => {
    // Simulate audio recording
    alert("Audio recording feature would be implemented here");
  };

  const handleLocationCapture = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          alert(`Location captured: ${position.coords.latitude}, ${position.coords.longitude}`);
        },
        (error) => {
          alert("Error capturing location: " + error.message);
        }
      );
    } else {
      alert("Geolocation is not supported by this browser.");
    }
  };

  const handleSaveDraft = () => {
    setSyncStatus("saving");
    setTimeout(() => {
      setSyncStatus("saved");
      alert("Draft saved successfully!");
    }, 1000);
  };

  const handleSubmit = () => {
    setSyncStatus("syncing");
    setTimeout(() => {
      setSyncStatus("synced");
      alert("Data submitted successfully!");
    }, 2000);
  };

  const handleExport = (format) => {
    alert(`Exporting data as ${format.toUpperCase()}`);
  };

  const calculateOverallProgress = () => {
    const { infrastructureProgress, educationProgress, healthcareProgress, employmentProgress } = formData;
    return Math.round((infrastructureProgress + educationProgress + healthcareProgress + employmentProgress) / 4);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Submitted": return <FontAwesomeIcon icon={faCheckCircle} className="submitted" />;
      case "Delayed": return <FontAwesomeIcon icon={faExclamationTriangle} className="delayed" />;
      default: return <FontAwesomeIcon icon={faClock} className="draft" />;
    }
  };

  const overallProgress = calculateOverallProgress();

  return (
    <div className="data-collection-dashboard">
      {/* Header */}
      <div className="dc-header">
        <motion.div 
          className="header-content"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>
            <FontAwesomeIcon icon={faMobileAlt} />
            Field Data Collection
          </h1>
          <p>Real-time data gathering for SC Majority Village Development</p>
        </motion.div>

        <div className="header-status">
          <div className={`network-status ${isOnline ? 'online' : 'offline'}`}>
            <FontAwesomeIcon icon={isOnline ? faWifi : faCloud} />
            {isOnline ? 'Online' : 'Offline'}
          </div>
          <div className={`sync-status ${syncStatus}`}>
            <FontAwesomeIcon icon={faSync} />
            {syncStatus.charAt(0).toUpperCase() + syncStatus.slice(1)}
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="dc-tabs">
        {["field", "media", "history", "reports"].map(tab => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === "field" && <FontAwesomeIcon icon={faMapMarkerAlt} />}
            {tab === "media" && <FontAwesomeIcon icon={faCamera} />}
            {tab === "history" && <FontAwesomeIcon icon={faDatabase} />}
            {tab === "reports" && <FontAwesomeIcon icon={faChartLine} />}
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="dc-content">
        <AnimatePresence mode="wait">
          {activeTab === "field" && (
            <motion.div
              key="field"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="tab-panel"
            >
              {/* Project Overview */}
              <div className="project-overview">
                <h3>Project Overview</h3>
                <div className="overview-grid">
                  <div className="overview-item">
                    <FontAwesomeIcon icon={faMapMarkerAlt} />
                    <div>
                      <label>Location</label>
                      <span>{formData.location}</span>
                    </div>
                  </div>
                  <div className="overview-item">
                    <FontAwesomeIcon icon={faCalendar} />
                    <div>
                      <label>Date</label>
                      <span>{formData.date}</span>
                    </div>
                  </div>
                  <div className="overview-item">
                    <FontAwesomeIcon icon={faUser} />
                    <div>
                      <label>Collector</label>
                      <span>{formData.collectorName}</span>
                    </div>
                  </div>
                  <div className="overview-item">
                    <FontAwesomeIcon icon={faUsers} />
                    <div>
                      <label>Beneficiaries</label>
                      <span>{formData.beneficiaryCount} families</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress Tracking */}
              <div className="progress-section">
                <h3>Progress Tracking</h3>
                <div className="progress-grid">
                  {[
                    { label: "Infrastructure", field: "infrastructureProgress", value: formData.infrastructureProgress },
                    { label: "Education", field: "educationProgress", value: formData.educationProgress },
                    { label: "Healthcare", field: "healthcareProgress", value: formData.healthcareProgress },
                    { label: "Employment", field: "employmentProgress", value: formData.employmentProgress }
                  ].map((item, index) => (
                    <div key={item.field} className="progress-item">
                      <label>{item.label}</label>
                      <div className="progress-with-value">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={item.value}
                          onChange={(e) => handleProgressChange(e, item.field)}
                          className="progress-slider"
                        />
                        <span className="progress-value">{item.value}%</span>
                      </div>
                      <div className="progress-bar">
                        <div 
                          className="progress-fill" 
                          style={{ width: `${item.value}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Overall Progress */}
                <div className="overall-progress">
                  <h4>Overall Progress: {overallProgress}%</h4>
                  <div className="progress-bar large">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${overallProgress}%` }}
                    ></div>
                  </div>
                  <div className="progress-status">
                    Status: <span className={`status ${status.toLowerCase().replace(' ', '-')}`}>{status}</span>
                  </div>
                </div>
              </div>

              {/* Remarks Section */}
              <div className="remarks-section">
                <h3>
                  <FontAwesomeIcon icon={faCommentDots} />
                  Field Remarks & Observations
                </h3>
                <textarea
                  name="remarks"
                  value={formData.remarks}
                  onChange={handleInputChange}
                  placeholder="Enter detailed observations, challenges faced, and recommendations..."
                  rows="4"
                />
              </div>

              {/* Quick Actions */}
              <div className="quick-actions">
                <h3>Quick Actions</h3>
                <div className="action-buttons">
                  <button onClick={handleLocationCapture} className="action-btn">
                    <FontAwesomeIcon icon={faLocationDot} />
                    Capture Location
                  </button>
                  <button onClick={handleAudioRecord} className="action-btn">
                    <FontAwesomeIcon icon={faMicrophone} />
                    Record Audio
                  </button>
                  <button onClick={() => setShowQR(true)} className="action-btn">
                    <FontAwesomeIcon icon={faQrcode} />
                    Scan QR Code
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "media" && (
            <motion.div
              key="media"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="tab-panel"
            >
              <h3>Media Documentation</h3>
              
              {/* Upload Sections */}
              <div className="upload-sections">
                <div className="upload-section">
                  <h4>
                    <FontAwesomeIcon icon={faCamera} />
                    Photos
                  </h4>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="file-input"
                    id="photo-upload"
                  />
                  <label htmlFor="photo-upload" className="upload-btn">
                    <FontAwesomeIcon icon={faCloudUploadAlt} />
                    Upload Photos
                  </label>
                </div>

                <div className="upload-section">
                  <h4>
                    <FontAwesomeIcon icon={faVideo} />
                    Videos
                  </h4>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="file-input"
                    id="video-upload"
                  />
                  <label htmlFor="video-upload" className="upload-btn">
                    <FontAwesomeIcon icon={faCloudUploadAlt} />
                    Upload Video
                  </label>
                </div>
              </div>

              {/* Media Gallery */}
              {mediaFiles.length > 0 && (
                <div className="media-gallery">
                  <h4>Uploaded Media ({mediaFiles.length})</h4>
                  <div className="gallery-grid">
                    {mediaFiles.map((media, index) => (
                      <div key={index} className="media-item">
                        {media.type === 'image' ? (
                          <img src={media.preview} alt={`Upload ${index}`} />
                        ) : (
                          <video controls>
                            <source src={media.preview} type="video/mp4" />
                          </video>
                        )}
                        <div className="media-info">
                          <span>{new Date(media.timestamp).toLocaleTimeString()}</span>
                          <button onClick={() => setMediaFiles(prev => prev.filter((_, i) => i !== index))}>
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "history" && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="tab-panel"
            >
              <h3>Submission History</h3>
              <div className="history-list">
                {previousSubmissions.map(submission => (
                  <div key={submission.id} className="history-item">
                    <div className="history-header">
                      <span className="date">{submission.date}</span>
                      {getStatusIcon(submission.status)}
                    </div>
                    <div className="history-details">
                      <span>Progress: {submission.progress}%</span>
                      <span>Images: {submission.images}</span>
                      <span className={`status ${submission.status.toLowerCase()}`}>
                        {submission.status}
                      </span>
                    </div>
                    <div className="history-actions">
                      <button className="btn-outline">View Details</button>
                      <button className="btn-outline">Edit</button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "reports" && (
            <motion.div
              key="reports"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="tab-panel"
            >
              <h3>Reports & Analytics</h3>
              <div className="reports-grid">
                <div className="report-card">
                  <FontAwesomeIcon icon={faFileExcel} />
                  <h4>Excel Export</h4>
                  <p>Download data in spreadsheet format</p>
                  <button onClick={() => handleExport('excel')} className="btn-primary">
                    <FontAwesomeIcon icon={faDownload} />
                    Export Excel
                  </button>
                </div>

                <div className="report-card">
                  <FontAwesomeIcon icon={faFilePdf} />
                  <h4>PDF Report</h4>
                  <p>Generate comprehensive PDF report</p>
                  <button onClick={() => handleExport('pdf')} className="btn-primary">
                    <FontAwesomeIcon icon={faDownload} />
                    Export PDF
                  </button>
                </div>

                <div className="report-card">
                  <FontAwesomeIcon icon={faPrint} />
                  <h4>Print Report</h4>
                  <p>Print field data collection report</p>
                  <button onClick={() => window.print()} className="btn-secondary">
                    <FontAwesomeIcon icon={faPrint} />
                    Print
                  </button>
                </div>

                <div className="report-card">
                  <FontAwesomeIcon icon={faShareAlt} />
                  <h4>Share Data</h4>
                  <p>Share collected data with team</p>
                  <button onClick={() => alert('Share functionality')} className="btn-outline">
                    <FontAwesomeIcon icon={faShareAlt} />
                    Share
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action Buttons */}
      <div className="action-bar">
        <button onClick={handleSaveDraft} className="btn-secondary">
          <FontAwesomeIcon icon={faSave} />
          Save Draft
        </button>
        <button onClick={handleSubmit} className="btn-primary" disabled={!isOnline}>
          <FontAwesomeIcon icon={faFileUpload} />
          {isOnline ? 'Submit Data' : 'Offline - Submit Later'}
        </button>
      </div>

      {/* QR Scanner Modal */}
      {showQR && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>QR Code Scanner</h3>
            <p>Point your camera at a QR code to scan</p>
            <div className="qr-scanner-placeholder">
              <FontAwesomeIcon icon={faQrcode} />
              <p>QR Scanner Interface</p>
            </div>
            <button onClick={() => setShowQR(false)} className="btn-secondary">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataCollectionPage;