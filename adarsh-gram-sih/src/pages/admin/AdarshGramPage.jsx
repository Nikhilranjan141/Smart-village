// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import './AdarshGramPage.css'; // ✅ CSS import

// const AdarshGramPage = () => {
//   const [score, setScore] = useState(86);
//   const [declared, setDeclared] = useState(false);

//   const handleDeclare = () => {
//     if (score >= 80) setDeclared(true);
//     else alert("Village not yet ready for Adarsh Gram declaration!");
//   };

//   return (
//     <div className="adarsh-gram-page">
//       <h2>🏆 Adarsh Gram Declaration</h2>
//       <p>AI Readiness Score: <strong>{score}%</strong></p>

//       <motion.button 
//         whileHover={{ scale: 1.05 }}
//         whileTap={{ scale: 0.9 }}
//         className="declare-btn"
//         onClick={handleDeclare}
//       >
//         Declare Adarsh Gram
//       </motion.button>

//       {declared && (
//         <motion.div className="certificate" initial={{ scale: 0 }} animate={{ scale: 1 }}>
//           <h3>🎖️ Certificate of Declaration</h3>
//           <p>This village is officially recognized as an <strong>Adarsh Gram</strong>.</p>
//         </motion.div>
//       )}
//     </div>
//   );
// };

// export default AdarshGramPage;








import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCheckCircle, faTimesCircle, faChartLine, 
  faUsers, faHome, faSchool, faHospital, 
  faWater, faRoad, faWifi, faTree,
  faMapMarkerAlt, faCalendar, faDownload,
  faShare, faPrint, faSearch, faFilter
} from '@fortawesome/free-solid-svg-icons';
import { motion, AnimatePresence } from 'framer-motion';
import './AdarshGramPage.css';

const AdarshGramPage = () => {
  const [selectedVillage, setSelectedVillage] = useState('');
  const [status, setStatus] = useState('');
  const [progress, setProgress] = useState(65);
  const [activeTab, setActiveTab] = useState('evaluation');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample villages data
  const villagesData = [
    {
      id: 1,
      name: "Rampur",
      population: 2450,
      scPopulation: 72,
      district: "Lucknow",
      state: "Uttar Pradesh",
      progress: 75,
      status: "Developing",
      lastEvaluation: "2024-01-15"
    },
    {
      id: 2,
      name: "Shyamnagar",
      population: 1800,
      scPopulation: 68,
      district: "Barabanki",
      state: "Uttar Pradesh",
      progress: 45,
      status: "Needs Improvement",
      lastEvaluation: "2024-01-10"
    },
    {
      id: 3,
      name: "Sitarampur",
      population: 3200,
      scPopulation: 65,
      district: "Sitapur",
      state: "Uttar Pradesh",
      progress: 85,
      status: "Adarsh Gram Ready",
      lastEvaluation: "2024-01-08"
    }
  ];

  // Comprehensive criteria for Adarsh Gram
  const criteriaData = {
    basicInfrastructure: {
      title: "Basic Infrastructure",
      criteria: [
        { key: "roadConnectivity", label: "All-Weather Road Connectivity", weight: 10 },
        { key: "electricity", label: "24x7 Electricity Supply", weight: 8 },
        { key: "waterSupply", label: "Safe Drinking Water Supply", weight: 9 },
        { key: "sanitation", label: "100% Sanitation Coverage", weight: 10 },
        { key: "digitalConnectivity", label: "Digital Connectivity", weight: 7 }
      ]
    },
    socialInfrastructure: {
      title: "Social Infrastructure",
      criteria: [
        { key: "school", label: "Functional School", weight: 9 },
        { key: "healthCenter", label: "Health & Wellness Center", weight: 9 },
        { key: "anganwadi", label: "Anganwadi Center", weight: 7 },
        { key: "communityHall", label: "Community Hall", weight: 6 },
        { key: "playground", label: "Playground/Sports Facility", weight: 5 }
      ]
    },
    economicDevelopment: {
      title: "Economic Development",
      criteria: [
        { key: "employment", label: "Local Employment Opportunities", weight: 8 },
        { key: "skillDevelopment", label: "Skill Development Center", weight: 7 },
        { key: "marketLinkage", label: "Market Linkage", weight: 6 },
        { key: "banking", label: "Banking Services", weight: 6 },
        { key: "selfHelpGroups", label: "Active Self Help Groups", weight: 7 }
      ]
    },
    environmentSustainability: {
      title: "Environment & Sustainability",
      criteria: [
        { key: "wasteManagement", label: "Solid Waste Management", weight: 8 },
        { key: "waterConservation", label: "Water Conservation", weight: 7 },
        { key: "afforestation", label: "Afforestation", weight: 6 },
        { key: "organicFarming", label: "Organic Farming Promotion", weight: 5 },
        { key: "renewableEnergy", label: "Renewable Energy Usage", weight: 6 }
      ]
    }
  };

  const [criteria, setCriteria] = useState(() => {
    const initialCriteria = {};
    Object.values(criteriaData).forEach(category => {
      category.criteria.forEach(item => {
        initialCriteria[item.key] = false;
      });
    });
    return initialCriteria;
  });

  const [evaluationHistory, setEvaluationHistory] = useState([
    {
      id: 1,
      village: "Rampur",
      date: "2024-01-15",
      score: 75,
      evaluator: "Rajesh Kumar",
      status: "Approved"
    },
    {
      id: 2,
      village: "Shyamnagar", 
      date: "2024-01-10",
      score: 45,
      evaluator: "Priya Singh",
      status: "Pending"
    }
  ]);

  // Calculate overall score based on criteria
  const calculateScore = () => {
    let totalWeight = 0;
    let achievedWeight = 0;

    Object.values(criteriaData).forEach(category => {
      category.criteria.forEach(item => {
        totalWeight += item.weight;
        if (criteria[item.key]) {
          achievedWeight += item.weight;
        }
      });
    });

    return Math.round((achievedWeight / totalWeight) * 100);
  };

  useEffect(() => {
    setProgress(calculateScore());
  }, [criteria]);

  const handleToggle = (key) => {
    setCriteria(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedVillage) {
      setStatus('❌ Please select a village first!');
      return;
    }

    const score = calculateScore();
    const newEvaluation = {
      id: Date.now(),
      village: selectedVillage,
      date: new Date().toISOString().split('T')[0],
      score: score,
      evaluator: "Current User",
      status: score >= 80 ? "Approved" : score >= 60 ? "Under Review" : "Rejected"
    };

    setEvaluationHistory(prev => [newEvaluation, ...prev]);
    setStatus(`✅ Evaluation submitted for ${selectedVillage}! Score: ${score}% - ${newEvaluation.status}`);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Approved": return <FontAwesomeIcon icon={faCheckCircle} className="approved" />;
      case "Under Review": return <FontAwesomeIcon icon={faChartLine} className="review" />;
      default: return <FontAwesomeIcon icon={faTimesCircle} className="rejected" />;
    }
  };

  const getStatusClass = (score) => {
    if (score >= 80) return 'adarsh-ready';
    if (score >= 60) return 'developing';
    return 'needs-improvement';
  };

  const filteredVillages = villagesData.filter(village =>
    village.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    village.district.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const overallScore = calculateScore();

  return (
    <div className="adarshgram-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <motion.div 
          className="header-content"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>
            <FontAwesomeIcon icon={faHome} />
            Adarsh Gram Declaration Portal
          </h1>
          <p>Comprehensive evaluation system for SC Majority Village development</p>
        </motion.div>
      </div>

      {/* Navigation Tabs */}
      <div className="navigation-tabs">
        {['evaluation', 'villages', 'history', 'reports'].map(tab => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'evaluation' && <FontAwesomeIcon icon={faCheckCircle} />}
            {tab === 'villages' && <FontAwesomeIcon icon={faMapMarkerAlt} />}
            {tab === 'history' && <FontAwesomeIcon icon={faCalendar} />}
            {tab === 'reports' && <FontAwesomeIcon icon={faChartLine} />}
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="main-content">
        <AnimatePresence mode="wait">
          {activeTab === 'evaluation' && (
            <motion.div
              key="evaluation"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="tab-content"
            >
              <div className="evaluation-container">
                <div className="evaluation-header">
                  <h2>Village Evaluation</h2>
                  <div className="score-display">
                    <div className={`score-circle ${getStatusClass(overallScore)}`}>
                      <span className="score-value">{overallScore}%</span>
                      <div className="score-label">Overall Score</div>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="evaluation-form">
                  <div className="form-section">
                    <label className="section-label">
                      <FontAwesomeIcon icon={faMapMarkerAlt} />
                      Select Village
                    </label>
                    <select
                      value={selectedVillage}
                      onChange={(e) => setSelectedVillage(e.target.value)}
                      className="village-select"
                      required
                    >
                      <option value="">Choose a village...</option>
                      {villagesData.map(village => (
                        <option key={village.id} value={village.name}>
                          {village.name} ({village.district}) - SC: {village.scPopulation}%
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Criteria Sections */}
                  {Object.entries(criteriaData).map(([categoryKey, category]) => (
                    <div key={categoryKey} className="criteria-section">
                      <h3 className="criteria-title">
                        {category.title}
                      </h3>
                      <div className="criteria-grid">
                        {category.criteria.map(item => (
                          <motion.div
                            key={item.key}
                            className={`criteria-item ${criteria[item.key] ? 'active' : ''}`}
                            onClick={() => handleToggle(item.key)}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            <div className="criteria-content">
                              <span className="criteria-label">{item.label}</span>
                              <span className="criteria-weight">Weight: {item.weight}</span>
                            </div>
                            <div className="checkbox-container">
                              <input 
                                type="checkbox" 
                                checked={criteria[item.key]} 
                                readOnly 
                              />
                              <span className="checkmark"></span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Progress Visualization */}
                  <div className="progress-visualization">
                    <h3>Development Progress</h3>
                    <div className="progress-bar-container">
                      <div 
                        className={`progress-fill ${getStatusClass(overallScore)}`}
                        style={{ width: `${overallScore}%` }}
                      ></div>
                    </div>
                    <div className="progress-labels">
                      <span>0%</span>
                      <span className="current-progress">Current: {overallScore}%</span>
                      <span>100%</span>
                    </div>
                    <div className="progress-status">
                      Status: <span className={`status ${getStatusClass(overallScore)}`}>
                        {overallScore >= 80 ? 'Adarsh Gram Ready' : 
                         overallScore >= 60 ? 'Developing' : 'Needs Improvement'}
                      </span>
                    </div>
                  </div>

                  <motion.button 
                    type="submit" 
                    className="submit-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FontAwesomeIcon icon={faCheckCircle} />
                    Submit Evaluation
                  </motion.button>
                </form>

                {status && (
                  <motion.div 
                    className="status-message"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {status}
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'villages' && (
            <motion.div
              key="villages"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="tab-content"
            >
              <div className="villages-container">
                <div className="section-header">
                  <h2>Villages Database</h2>
                  <div className="search-box">
                    <FontAwesomeIcon icon={faSearch} />
                    <input
                      type="text"
                      placeholder="Search villages..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>

                <div className="villages-grid">
                  {filteredVillages.map(village => (
                    <motion.div
                      key={village.id}
                      className="village-card"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="village-header">
                        <h3>{village.name}</h3>
                        <span className={`status-badge ${getStatusClass(village.progress)}`}>
                          {village.status}
                        </span>
                      </div>
                      <div className="village-details">
                        <div className="detail-item">
                          <FontAwesomeIcon icon={faUsers} />
                          <span>Population: {village.population}</span>
                        </div>
                        <div className="detail-item">
                          <FontAwesomeIcon icon={faChartLine} />
                          <span>SC Population: {village.scPopulation}%</span>
                        </div>
                        <div className="detail-item">
                          <FontAwesomeIcon icon={faMapMarkerAlt} />
                          <span>{village.district}, {village.state}</span>
                        </div>
                        <div className="detail-item">
                          <FontAwesomeIcon icon={faCalendar} />
                          <span>Last eval: {village.lastEvaluation}</span>
                        </div>
                      </div>
                      <div className="progress-section">
                        <div className="progress-bar">
                          <div 
                            className={`progress-fill ${getStatusClass(village.progress)}`}
                            style={{ width: `${village.progress}%` }}
                          ></div>
                        </div>
                        <span className="progress-text">{village.progress}%</span>
                      </div>
                      <button 
                        className="select-btn"
                        onClick={() => {
                          setSelectedVillage(village.name);
                          setActiveTab('evaluation');
                        }}
                      >
                        Select for Evaluation
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="tab-content"
            >
              <div className="history-container">
                <h2>Evaluation History</h2>
                <div className="history-table">
                  <div className="table-header">
                    <span>Village</span>
                    <span>Date</span>
                    <span>Score</span>
                    <span>Evaluator</span>
                    <span>Status</span>
                  </div>
                  {evaluationHistory.map(record => (
                    <div key={record.id} className="table-row">
                      <span className="village-name">{record.village}</span>
                      <span className="evaluation-date">{record.date}</span>
                      <span className={`score ${getStatusClass(record.score)}`}>
                        {record.score}%
                      </span>
                      <span className="evaluator">{record.evaluator}</span>
                      <span className={`status ${record.status.toLowerCase().replace(' ', '-')}`}>
                        {getStatusIcon(record.status)}
                        {record.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'reports' && (
            <motion.div
              key="reports"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="tab-content"
            >
              <div className="reports-container">
                <h2>Reports & Analytics</h2>
                <div className="reports-grid">
                  <div className="report-card">
                    <FontAwesomeIcon icon={faDownload} />
                    <h3>Export Evaluation Data</h3>
                    <p>Download comprehensive evaluation reports in Excel format</p>
                    <button className="report-btn">Download Excel</button>
                  </div>
                  <div className="report-card">
                    <FontAwesomeIcon icon={faPrint} />
                    <h3>Print Certificate</h3>
                    <p>Generate Adarsh Gram declaration certificates</p>
                    <button className="report-btn">Print Certificate</button>
                  </div>
                  <div className="report-card">
                    <FontAwesomeIcon icon={faShare} />
                    <h3>Share Report</h3>
                    <p>Share evaluation results with stakeholders</p>
                    <button className="report-btn">Share Report</button>
                  </div>
                  <div className="report-card">
                    <FontAwesomeIcon icon={faChartLine} />
                    <h3>Analytics Dashboard</h3>
                    <p>View detailed analytics and trends</p>
                    <button className="report-btn">View Analytics</button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AdarshGramPage;