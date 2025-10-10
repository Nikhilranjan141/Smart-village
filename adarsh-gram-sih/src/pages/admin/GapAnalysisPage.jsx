// import React from 'react';
// import { useTranslation } from 'react-i18next';
// // Based on image 'Screenshot 2025-10-07 183334.png'

// const GapCard = ({ priority, issueKey, suggestionKey, percentage, color }) => {
//     const { t } = useTranslation();
//     return (
//         <div className="gap-card" style={{ borderLeft: `5px solid ${color}` }}>
//             <div className="gap-header">
//                 <span className="gap-priority">{t('priority')}: {priority} ({percentage}%)</span>
//                 <span className="gap-percentage" style={{ backgroundColor: color }}>{percentage}%</span>
//             </div>
//             <p><strong>{t('issue')}:</strong> {t(issueKey)}</p>
//             <p><strong>{t('suggestion')}:</strong> {t(suggestionKey)}</p>
//         </div>
//     );
// };

// const GapAnalysisPage = () => {
//     const { t } = useTranslation();
    
//     // Dynamic Mock Data
//     const mockGaps = [
//         { priority: t('high'), issueKey: 'gap_issue_employment', suggestionKey: 'gap_suggestion_vocational', percentage: 72, color: '#E91E63' },
//         { priority: t('medium'), issueKey: 'gap_issue_education', suggestionKey: 'gap_suggestion_health_camp', percentage: 45, color: '#FF9800' },
//     ];

//     return (
//         <div className="gap-analysis-page">
//             <h2>{t('gap_analysis_title')}</h2>
            
//             <div className="overall-assessment">
//                 <p>{t('overall_assessment')}: MEDIUM</p>
//                 <span className="score">65/100</span>
//                 <p className="population">{t('population')}: 2450</p>
//             </div>

//             <section className="identified-gaps admin-section">
//                 <h3>{t('identified_gaps')}</h3>
//                 {mockGaps.map((gap, index) => (
//                     <GapCard key={index} {...gap} />
//                 ))}
//             </section>

//             <section className="predictive-analysis admin-section">
//                 <h3>{t('predictive_analysis')}</h3>
//                 <ul>
//                     <li>{t('predictive_progress')}</li>
//                     <li>{t('predictive_critical')}</li>
//                 </ul>
//             </section>
//         </div>
//     );
// };

// export default GapAnalysisPage;








// import React from 'react';
// import { useTranslation } from 'react-i18next';
// import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

// const GapAnalysisPage = () => {
//   const { t } = useTranslation();

//   const gapData = [
//     { sector: 'Education', score: 70 },
//     { sector: 'Health', score: 60 },
//     { sector: 'Employment', score: 45 },
//     { sector: 'Infrastructure', score: 80 },
//     { sector: 'Water/Sanitation', score: 65 },
//   ];

//   const criticalGap = gapData.reduce((min, s) => s.score < min.score ? s : min);
//   const suggestion = `Priority improvement needed in ${criticalGap.sector} sector`;

//   return (
//     <div className="gap-page">
//       <h2>📉 {t('Gap Analysis Overview')}</h2>

//       <ResponsiveContainer width="100%" height={300}>
//         <RadarChart data={gapData}>
//           <PolarGrid />
//           <PolarAngleAxis dataKey="sector" />
//           <PolarRadiusAxis angle={30} domain={[0, 100]} />
//           <Radar dataKey="score" stroke="#ec4899" fill="#ec4899" fillOpacity={0.4} />
//         </RadarChart>
//       </ResponsiveContainer>

//       <div className="ai-suggestion">
//         <h3>🤖 {t('AI Recommendation')}</h3>
//         <p>{suggestion}</p>
//       </div>
//     </div>
//   );
// };

// export default GapAnalysisPage;










// import React, { useState } from "react";
// import { useTranslation } from "react-i18next";
// import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
// import { motion } from "framer-motion";
// import "../../assets/styles/GapAnalysisPage.css";

// const GapCard = ({ priority, issueKey, suggestionKey, percentage, color, t }) => (
//   <motion.div 
//     className="gap-card" 
//     style={{ borderLeft: `6px solid ${color}` }}
//     initial={{ opacity: 0, y: 20 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.4 }}
//   >
//     <div className="gap-header">
//       <span className="gap-priority">{t('priority')}: {priority} ({percentage}%)</span>
//       <span className="gap-percentage" style={{ backgroundColor: color }}>{percentage}%</span>
//     </div>
//     <p><strong>{t('issue')}:</strong> {t(issueKey)}</p>
//     <p><strong>{t('suggestion')}:</strong> {t(suggestionKey)}</p>
//   </motion.div>
// );

// const GapAnalysisPage = () => {
//   const { t } = useTranslation();

//   const mockGaps = [
//     { priority: t('high'), issueKey: 'gap_issue_employment', suggestionKey: 'gap_suggestion_vocational', percentage: 72, color: '#E91E63' },
//     { priority: t('medium'), issueKey: 'gap_issue_education', suggestionKey: 'gap_suggestion_health_camp', percentage: 45, color: '#FF9800' },
//   ];

//   const chartData = [
//     { subject: 'Employment', A: 72, fullMark: 100 },
//     { subject: 'Education', A: 45, fullMark: 100 },
//     { subject: 'Healthcare', A: 60, fullMark: 100 },
//     { subject: 'Infrastructure', A: 50, fullMark: 100 },
//   ];

//   return (
//     <div className="gap-analysis-page" style={{ background: "#f4f6f8", padding: "20px" }}>
//       <h2>{t('gap_analysis_title')}</h2>
      
//       <motion.div className="overall-assessment" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
//         <p>{t('overall_assessment')}: <strong>MEDIUM</strong></p>
//         <span className="score">65/100</span>
//         <p className="population">{t('population')}: 2450</p>
//       </motion.div>

//       <section className="chart-section">
//         <h3>{t('gap_chart')}</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <RadarChart data={chartData}>
//             <PolarGrid />
//             <PolarAngleAxis dataKey="subject" />
//             <PolarRadiusAxis angle={30} domain={[0, 100]} />
//             <Radar name="Gap Analysis" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
//           </RadarChart>
//         </ResponsiveContainer>
//       </section>

//       <section className="identified-gaps admin-section">
//         <h3>{t('identified_gaps')}</h3>
//         {mockGaps.map((gap, index) => (
//           <GapCard key={index} {...gap} t={t} />
//         ))}
//       </section>
//     </div>
//   );
// };

// export default GapAnalysisPage;















// import React from "react";
// import { useTranslation } from "react-i18next";
// import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
// import "../../assets/styles/GapAnalysisPage.css";

// const GapAnalysisPage = () => {
//   const { t } = useTranslation();

//   const gaps = [
//     { priority: "High", issue: "Employment shortage", suggestion: "Vocational training", percentage: 72, color: "#E91E63" },
//     { priority: "Medium", issue: "School building delay", suggestion: "Health awareness camps", percentage: 45, color: "#FF9800" },
//   ];

//   const chartData = [
//     { subject: "Employment", A: 72, fullMark: 100 },
//     { subject: "Education", A: 45, fullMark: 100 },
//     { subject: "Healthcare", A: 60, fullMark: 100 },
//     { subject: "Infrastructure", A: 50, fullMark: 100 },
//   ];

//   return (
//     <div className="gap-analysis-page">
//       <h2>{t("Gap Analysis")}</h2>

//       <div className="gap-overview card">
//         <p>Overall Assessment: <strong>MEDIUM</strong></p>
//         <p>Population: 2450</p>
//       </div>

//       <div className="gap-chart card">
//         <h3>{t("Gap Radar")}</h3>
//         <ResponsiveContainer width="100%" height={300}>
//           <RadarChart data={chartData}>
//             <PolarGrid />
//             <PolarAngleAxis dataKey="subject" />
//             <PolarRadiusAxis angle={30} domain={[0, 100]} />
//             <Radar name="Gap" dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
//           </RadarChart>
//         </ResponsiveContainer>
//       </div>

//       <div className="gap-list">
//         {gaps.map((gap, index) => (
//           <div key={index} className="gap-card" style={{ borderLeft: `6px solid ${gap.color}` }}>
//             <p><strong>Priority:</strong> {gap.priority}</p>
//             <p><strong>Issue:</strong> {gap.issue}</p>
//             <p><strong>Suggestion:</strong> {gap.suggestion}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default GapAnalysisPage;

















import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from "recharts";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faFire, faTriangleExclamation, faClock, 
  faCheckCircle, faArrowTrendUp, faArrowTrendDown,
  faLightbulb, faUsers, faRupeeSign, faCalendar,
  faMapMarkerAlt, faGaugeHigh, faRankingStar,
  faChartLine, faChartBar, faChartPie,
  faExclamationCircle, faSignal, faProjectDiagram
} from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';
import "../../assets/styles/GapAnalysisPage.css";

const GapAnalysisPage = () => {
  const { t } = useTranslation();
  const [timeFrame, setTimeFrame] = useState("last_quarter");
  const [selectedSector, setSelectedSector] = useState("all");
  const [gapInsights, setGapInsights] = useState({});

  // Advanced gap analysis data
  const gapAnalysisData = {
    criticalMetrics: {
      overallGapIndex: 68,
      trend: "improving",
      change: -12,
      lastUpdated: "2024-01-15"
    },
    
    heatMapData: [
      { sector: "Employment", severity: 85, impact: 95, urgency: 90, trend: "worsening", color: "#DC2626" },
      { sector: "Education", severity: 65, impact: 80, urgency: 70, trend: "stable", color: "#F59E0B" },
      { sector: "Healthcare", severity: 75, impact: 90, urgency: 85, trend: "improving", color: "#EF4444" },
      { sector: "Infrastructure", severity: 55, impact: 70, urgency: 60, trend: "improving", color: "#10B981" },
      { sector: "Digital Access", severity: 80, impact: 75, urgency: 80, trend: "worsening", color: "#8B5CF6" },
      { sector: "Social Welfare", severity: 45, impact: 60, urgency: 50, trend: "stable", color: "#06B6D4" }
    ],

    sectorComparison: [
      { name: "Rampur", employment: 85, education: 65, healthcare: 75, infrastructure: 55 },
      { name: "Shyamnagar", employment: 70, education: 75, healthcare: 60, infrastructure: 65 },
      { name: "Sitarampur", employment: 90, education: 55, healthcare: 80, infrastructure: 45 }
    ],

    trendAnalysis: [
      { month: "Aug", employment: 90, education: 70, healthcare: 80 },
      { month: "Sep", employment: 88, education: 68, healthcare: 78 },
      { month: "Oct", employment: 85, education: 65, healthcare: 76 },
      { month: "Nov", employment: 82, education: 63, healthcare: 74 },
      { month: "Dec", employment: 80, education: 62, healthcare: 72 },
      { month: "Jan", employment: 78, education: 60, healthcare: 70 }
    ],

    interventionImpact: [
      { intervention: "Skill Development", cost: 25, impact: 85, roi: 340, timeline: 6 },
      { intervention: "Digital Literacy", cost: 15, impact: 75, roi: 280, timeline: 4 },
      { intervention: "Health Camps", cost: 20, impact: 80, roi: 300, timeline: 3 },
      { intervention: "Road Construction", cost: 40, impact: 65, roi: 180, timeline: 8 }
    ],

    riskAssessment: [
      { risk: "Youth Migration", probability: 75, impact: 90, severity: "High" },
      { risk: "Funding Delay", probability: 60, impact: 70, severity: "Medium" },
      { risk: "Skill Mismatch", probability: 55, impact: 65, severity: "Medium" },
      { risk: "Infrastructure Damage", probability: 30, impact: 85, severity: "High" }
    ]
  };

  useEffect(() => {
    setGapInsights(gapAnalysisData);
  }, []);

  const getSeverityIcon = (severity) => {
    if (severity >= 80) return <FontAwesomeIcon icon={faFire} className="critical" />;
    if (severity >= 60) return <FontAwesomeIcon icon={faTriangleExclamation} className="high" />;
    return <FontAwesomeIcon icon={faClock} className="medium" />;
  };

  const getTrendIcon = (trend) => {
    return trend === "improving" ? 
      <FontAwesomeIcon icon={faArrowTrendUp} className="improving" /> : 
      <FontAwesomeIcon icon={faArrowTrendDown} className="worsening" />;
  };

  const RiskMatrix = ({ risks }) => (
    <div className="risk-matrix">
      <div className="matrix-grid">
        <div className="quadrant high-impact">
          <div className="quadrant-label">High Impact</div>
          {risks.filter(r => r.impact >= 80).map((risk, idx) => (
            <div key={idx} className="risk-item critical">
              <span>{risk.risk}</span>
              <small>P: {risk.probability}%</small>
            </div>
          ))}
        </div>
        <div className="quadrant medium-impact">
          <div className="quadrant-label">Medium Impact</div>
          {risks.filter(r => r.impact >= 60 && r.impact < 80).map((risk, idx) => (
            <div key={idx} className="risk-item high">
              <span>{risk.risk}</span>
              <small>P: {risk.probability}%</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="gap-analysis-dashboard">
      {/* Header with Key Metrics */}
      <div className="dashboard-header">
        <motion.div 
          className="header-main"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>
            <FontAwesomeIcon icon={faChartLine} />
            Gap Intelligence Dashboard
          </h1>
          <p>Real-time analysis of development gaps across SC majority villages</p>
        </motion.div>

        <div className="key-indicators">
          <motion.div 
            className="indicator primary"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="indicator-value">{gapInsights.criticalMetrics?.overallGapIndex}%</div>
            <div className="indicator-label">Overall Gap Index</div>
            <div className="indicator-trend improving">
              {getTrendIcon("improving")}
              <span>{gapInsights.criticalMetrics?.change}%</span>
            </div>
          </motion.div>

          <motion.div 
            className="indicator warning"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="indicator-value">
              {gapInsights.heatMapData?.filter(item => item.severity >= 70).length}
            </div>
            <div className="indicator-label">Critical Gaps</div>
            <div className="indicator-status">Require Immediate Action</div>
          </motion.div>

          <motion.div 
            className="indicator info"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div className="indicator-value">₹{gapInsights.interventionImpact?.reduce((sum, item) => sum + item.cost, 0)}L</div>
            <div className="indicator-label">Total Investment Needed</div>
            <div className="indicator-desc">For Gap Closure</div>
          </motion.div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="dashboard-grid">
        {/* Gap Heat Map */}
        <motion.div 
          className="dashboard-card heatmap-section"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="card-header">
            <h3>
              <FontAwesomeIcon icon={faExclamationCircle} />
              Gap Severity Heat Map
            </h3>
            <div className="card-actions">
              <select 
                value={selectedSector} 
                onChange={(e) => setSelectedSector(e.target.value)}
                className="filter-select"
              >
                <option value="all">All Sectors</option>
                <option value="employment">Employment</option>
                <option value="education">Education</option>
                <option value="healthcare">Healthcare</option>
              </select>
            </div>
          </div>

          <div className="heatmap-grid">
            {gapInsights.heatMapData?.map((sector, index) => (
              <motion.div 
                key={sector.sector}
                className={`heatmap-item severity-${Math.floor(sector.severity / 20)}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="sector-header">
                  <span className="sector-name">{sector.sector}</span>
                  {getSeverityIcon(sector.severity)}
                </div>
                <div className="sector-metrics">
                  <div className="metric">
                    <span className="metric-label">Severity</span>
                    <span className="metric-value">{sector.severity}%</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Impact</span>
                    <span className="metric-value">{sector.impact}%</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Urgency</span>
                    <span className="metric-value">{sector.urgency}%</span>
                  </div>
                </div>
                <div className="sector-trend">
                  {getTrendIcon(sector.trend)}
                  <span className={`trend-text ${sector.trend}`}>{sector.trend}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Sector Comparison */}
        <motion.div 
          className="dashboard-card comparison-section"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="card-header">
            <h3>
              <FontAwesomeIcon icon={faRankingStar} />
              Cross-Village Gap Comparison
            </h3>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={gapInsights.sectorComparison}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="employment" fill="#DC2626" name="Employment Gap" />
              <Bar dataKey="education" fill="#F59E0B" name="Education Gap" />
              <Bar dataKey="healthcare" fill="#EF4444" name="Healthcare Gap" />
              <Bar dataKey="infrastructure" fill="#10B981" name="Infrastructure Gap" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Trend Analysis */}
        <motion.div 
          className="dashboard-card trend-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="card-header">
            <h3>
              <FontAwesomeIcon icon={faChartBar} />
              Gap Trend Analysis (6 Months)
            </h3>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={gapInsights.trendAnalysis}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="employment" stackId="1" stroke="#DC2626" fill="#DC2626" fillOpacity={0.6} />
              <Area type="monotone" dataKey="education" stackId="1" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.6} />
              <Area type="monotone" dataKey="healthcare" stackId="1" stroke="#EF4444" fill="#EF4444" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Intervention Impact Analysis */}
        <motion.div 
          className="dashboard-card intervention-section"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="card-header">
            <h3>
              <FontAwesomeIcon icon={faLightbulb} />
              Intervention Impact vs Cost
            </h3>
          </div>
          <div className="intervention-grid">
            {gapInsights.interventionImpact?.map((intervention, index) => (
              <div key={intervention.intervention} className="intervention-card">
                <div className="intervention-header">
                  <h4>{intervention.intervention}</h4>
                  <div className="roi-badge">
                    ROI: {intervention.roi}%
                  </div>
                </div>
                <div className="intervention-metrics">
                  <div className="metric-row">
                    <span>Cost:</span>
                    <strong>₹{intervention.cost}L</strong>
                  </div>
                  <div className="metric-row">
                    <span>Impact:</span>
                    <strong>{intervention.impact}%</strong>
                  </div>
                  <div className="metric-row">
                    <span>Timeline:</span>
                    <strong>{intervention.timeline} months</strong>
                  </div>
                </div>
                <div className="efficiency-bar">
                  <div 
                    className="efficiency-fill" 
                    style={{ width: `${(intervention.impact / intervention.cost) * 10}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Risk Assessment Matrix */}
        <motion.div 
          className="dashboard-card risk-section"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="card-header">
            <h3>
              <FontAwesomeIcon icon={faTriangleExclamation} />
              Risk Assessment Matrix
            </h3>
          </div>
          <RiskMatrix risks={gapInsights.riskAssessment || []} />
        </motion.div>

        {/* Actionable Insights */}
        <motion.div 
          className="dashboard-card insights-section"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="card-header">
            <h3>
              <FontAwesomeIcon icon={faGaugeHigh} />
              AI-Powered Insights
            </h3>
          </div>
          <div className="insights-list">
            <div className="insight critical">
              <FontAwesomeIcon icon={faFire} />
              <div className="insight-content">
                <h4>Employment Crisis Alert</h4>
                <p>72% youth unemployment requires immediate skill development programs</p>
                <div className="insight-actions">
                  <button className="btn-primary">Launch Emergency Program</button>
                </div>
              </div>
            </div>
            
            <div className="insight warning">
              <FontAwesomeIcon icon={faTriangleExclamation} />
              <div className="insight-content">
                <h4>Healthcare Access Gap</h4>
                <p>60% population lacks basic healthcare facilities within 5km radius</p>
                <div className="insight-actions">
                  <button className="btn-secondary">Setup Mobile Clinics</button>
                </div>
              </div>
            </div>

            <div className="insight info">
              <FontAwesomeIcon icon={faLightbulb} />
              <div className="insight-content">
                <h4>Digital Literacy Opportunity</h4>
                <p>80% gap indicates high potential for digital transformation impact</p>
                <div className="insight-actions">
                  <button className="btn-outline">Start Digital Drive</button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default GapAnalysisPage;