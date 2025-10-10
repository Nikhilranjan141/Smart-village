// import React from 'react';
// import { useTranslation } from 'react-i18next';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faHouseChimney, faUsers, faHandsHelping, faTrophy, faArrowRight } from '@fortawesome/free-solid-svg-icons';
// import '../../assets/styles/Dashboard.css';

// const metrics = [
//     { count: "47,511", labelKey: "total_villages", icon: faHouseChimney, color: "#4CAF50" },
//     { count: "45,87,553", labelKey: "beneficiaries_covered", icon: faUsers, color: "#2196F3" },
//     { count: "11,497", labelKey: "works_completed", icon: faHandsHelping, color: "#FFC107" },
//     { count: "12,563", labelKey: "adarsh_gram_declared", icon: faTrophy, color: "#E91E63" }
// ];

// const KeyMetrics = () => {
//     const { t } = useTranslation();

//     return (
//         <section className="key-metrics-section card">
//             <h2>{t('key_metrics_title')}</h2>
//             <div className="metrics-grid">
//                 {metrics.map((metric, index) => (
//                     <div key={index} className="metric-item" style={{ '--icon-color': metric.color }}>
//                         <FontAwesomeIcon icon={metric.icon} className="metric-icon" />
//                         <div className="metric-content">
//                             <div className="count">{metric.count}</div>
//                             <div className="label">{t(metric.labelKey)}</div>
//                         </div>
//                     </div>
//                 ))}
//             </div>
//             <p className="view-details-link">
//                 <a href="/reports">
//                     {t('view_detailed_report')} <FontAwesomeIcon icon={faArrowRight} />
//                 </a>
//             </p>
//         </section>
//     );
// };

// export default KeyMetrics;








// src/components/Dashboard/KeyMetrics.jsx
import React from "react";
import villages from "../../data/villageData";

const KeyMetrics = () => {
  const total = villages.length;
  const completed = villages.filter(v => v.progress === 100).length;
  const atRisk = villages.filter(v => v.progress < 80 && v.progress >= 50).length;
  const delayed = villages.filter(v => v.progress < 50).length;
  const avgScore = Math.round(villages.reduce((s, v) => s + v.developmentScore, 0) / total);

  return (
    <section className="key-metrics-section">
      <h2>Key Metrics</h2>
      <div className="metrics-grid">
        <div className="metric-item" style={{"--icon-color":"#0c7cd5"}}>
          <div className="metric-icon">🏘️</div>
          <div className="metric-content">
            <span className="count">{total}</span>
            <span className="label">Total Villages</span>
          </div>
        </div>

        <div className="metric-item" style={{"--icon-color":"#10b981"}}>
          <div className="metric-icon">✅</div>
          <div className="metric-content">
            <span className="count">{completed}</span>
            <span className="label">Completed</span>
          </div>
        </div>

        <div className="metric-item" style={{"--icon-color":"#f59e0b"}}>
          <div className="metric-icon">⚠️</div>
          <div className="metric-content">
            <span className="count">{atRisk}</span>
            <span className="label">At Risk</span>
          </div>
        </div>

        <div className="metric-item" style={{"--icon-color":"#ef4444"}}>
          <div className="metric-icon">❌</div>
          <div className="metric-content">
            <span className="count">{delayed}</span>
            <span className="label">Delayed</span>
          </div>
        </div>

        <div className="metric-item" style={{"--icon-color":"#3b82f6"}}>
          <div className="metric-icon">📊</div>
          <div className="metric-content">
            <span className="count">{avgScore}</span>
            <span className="label">Avg Dev Score</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyMetrics;
