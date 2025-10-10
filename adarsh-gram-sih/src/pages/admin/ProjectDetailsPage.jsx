// import React from 'react';
// import { useTranslation } from 'react-i18next';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faCheck, faBolt, faCalendarAlt, faExclamationTriangle } from '@fortawesome/free-solid-svg-icons';
// // Based on image 'Screenshot 2025-10-07 183317.png' and 'Screenshot 2025-10-07 183326.png'

// const MilestoneItem = ({ titleKey, status, date }) => (
//     <div className="milestone-item">
//         <FontAwesomeIcon icon={status === 'Completed' ? faCheck : faCalendarAlt} style={{ color: status === 'Completed' ? '#4CAF50' : '#FF9800' }} />
//         <span className="milestone-title">{titleKey}</span>
//         <span className="milestone-status">({status} - {date})</span>
//     </div>
// );

// const ProjectDetailsPage = () => {
//     const { t } = useTranslation();

//     // Dynamic Mock Data
//     const mockProject = {
//         name: t('project_name_school'),
//         progress: 65,
//         spent: '₹16.3 Lakhs',
//         budget: '₹25 Lakhs',
//         milestones: [
//             { titleKey: t('milestone_foundation'), status: 'Completed', date: 'Jan 15, 2024' },
//             { titleKey: t('milestone_roof'), status: 'In Progress (70%)', date: 'Planned: May 2024' },
//             { titleKey: t('milestone_electrical'), status: 'Planned', date: 'Planned: Jun 2024' },
//         ],
//         issues: [
//             { desc: t('issue_material_delay'), status: 'Under Review', resolved: false },
//         ]
//     };

//     return (
//         <div className="project-details-page">
//             <div className="project-summary-box">
//                 <h2>{t('project_summary_title')}: {mockProject.name}</h2>
//                 <p><strong>{t('status')}:</strong> {t('in_progress')} ({mockProject.progress}%)</p>
//                 <p><strong>{t('budget')}:</strong> {mockProject.spent} / {mockProject.budget}</p>
//             </div>

//             <section className="milestones-section admin-section">
//                 <h3>{t('project_milestones')}</h3>
//                 {mockProject.milestones.map((m, index) => (
//                     <MilestoneItem key={index} titleKey={m.titleKey} status={m.status} date={m.date} />
//                 ))}
//             </section>

//             <section className="issues-section admin-section">
//                 <h3>{t('project_issues')}</h3>
//                 {mockProject.issues.map((issue, index) => (
//                     <div key={index} className="issue-item">
//                         <FontAwesomeIcon icon={faExclamationTriangle} style={{ color: '#E91E63' }} />
//                         <span className="issue-desc">{issue.desc}</span>
//                         {issue.resolved && <FontAwesomeIcon icon={faCheck} style={{ color: '#4CAF50' }} />}
//                     </div>
//                 ))}
//             </section>
//         </div>
//     );
// };

// export default ProjectDetailsPage;











// import React from 'react';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faCheck, faExclamationTriangle, faCalendarAlt } from '@fortawesome/free-solid-svg-icons';
// import { useTranslation } from 'react-i18next';

// const ProjectDetailsPage = () => {
//   const { t } = useTranslation();

//   const project = {
//     name: "Village School Construction",
//     progress: 75,
//     budgetUsed: "₹16.3L / ₹25L",
//     milestones: [
//       { title: "Foundation", status: "Completed", date: "Jan 2024" },
//       { title: "Roofing", status: "In Progress", date: "May 2024" },
//       { title: "Electrical Work", status: "Planned", date: "Jul 2024" },
//     ],
//     issues: [{ text: "Material delivery delayed due to weather", type: "warning" }],
//   };

//   return (
//     <div className="project-details-page">
//       <h2>🎯 {project.name}</h2>
//       <p><strong>Progress:</strong> {project.progress}%</p>
//       <p><strong>Budget:</strong> {project.budgetUsed}</p>

//       <section>
//         <h3>Milestones</h3>
//         {project.milestones.map((m, i) => (
//           <div key={i} className="milestone">
//             <FontAwesomeIcon icon={m.status === 'Completed' ? faCheck : faCalendarAlt} />
//             {m.title} — {m.status} ({m.date})
//           </div>
//         ))}
//       </section>

//       <section>
//         <h3>Issues</h3>
//         {project.issues.map((i, index) => (
//           <div key={index} className="issue">
//             <FontAwesomeIcon icon={faExclamationTriangle} /> {i.text}
//           </div>
//         ))}
//       </section>
//     </div>
//   );
// };

// export default ProjectDetailsPage;













// import React from "react";
// import { useTranslation } from "react-i18next";
// import { motion } from "framer-motion";
// import "../../assets/styles/ProjectDetailsPage.css";

// const MilestoneItem = ({ title, status, date, t }) => (
//   <motion.div className="milestone-item" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//     <span className={`milestone-status ${status.toLowerCase().replace(/\s/g, '-')}`}>
//       {status}
//     </span>
//     <span className="milestone-title">{title}</span>
//     <span className="milestone-date">{date}</span>
//   </motion.div>
// );

// const ProjectDetailsPage = () => {
//   const { t } = useTranslation();

//   const mockProject = {
//     name: t("project_name_school"),
//     progress: 65,
//     spent: "₹16.3 Lakhs",
//     budget: "₹25 Lakhs",
//     milestones: [
//       { title: t("milestone_foundation"), status: "Completed", date: "Jan 15, 2024" },
//       { title: t("milestone_roof"), status: "In Progress", date: "May 2024" },
//       { title: t("milestone_electrical"), status: "Planned", date: "Jun 2024" },
//     ],
//     issues: [
//       { desc: t("issue_material_delay"), status: "Under Review" },
//     ]
//   };

//   return (
//     <div className="project-details-page" style={{ background: "#f4f6f8", padding: "20px" }}>
//       <motion.div className="project-summary-box">
//         <h2>{t("project_summary_title")}: {mockProject.name}</h2>
//         <p><strong>{t("status")}:</strong> {t("in_progress")} ({mockProject.progress}%)</p>
//         <div className="progress-bar">
//           <div className="progress-fill" style={{ width: `${mockProject.progress}%`, background: "#4CAF50" }}></div>
//         </div>
//         <p><strong>{t("budget")}:</strong> {mockProject.spent} / {mockProject.budget}</p>
//       </motion.div>

//       <section className="milestones-section">
//         <h3>{t("project_milestones")}</h3>
//         {mockProject.milestones.map((m, idx) => (
//           <MilestoneItem key={idx} {...m} t={t} />
//         ))}
//       </section>
//     </div>
//   );
// };

// export default ProjectDetailsPage;









// import React from "react";
// import { useTranslation } from "react-i18next";
// import "../../assets/styles/ProjectDetailsPage.css";

// const ProjectDetailsPage = () => {
//   const { t } = useTranslation();

//   const project = {
//     name: "School Building Project",
//     progress: 65,
//     spent: "₹16.3 Lakhs",
//     budget: "₹25 Lakhs",
//     milestones: [
//       { title: "Foundation Laid", status: "Completed", date: "Jan 15, 2024" },
//       { title: "Roof Construction", status: "In Progress", date: "May 2024" },
//       { title: "Electrical Wiring", status: "Planned", date: "Jun 2024" },
//     ],
//     issues: [
//       { desc: "Material delay", status: "Under Review" },
//     ],
//   };

//   return (
//     <div className="project-details-page">
//       <h2>Project Summary: {project.name}</h2>
//       <p>Status: In Progress ({project.progress}%)</p>
//       <div className="progress-bar">
//         <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
//       </div>
//       <p>Budget: {project.spent} / {project.budget}</p>

//       <h3>Milestones</h3>
//       {project.milestones.map((m, idx) => (
//         <div key={idx} className="milestone-item">
//           <span>{m.status}</span>
//           <span>{m.title}</span>
//           <span>{m.date}</span>
//         </div>
//       ))}

//       <h3>Issues</h3>
//       {project.issues.map((issue, idx) => (
//         <div key={idx} className="issue-item">
//           {issue.desc} - <strong>{issue.status}</strong>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default ProjectDetailsPage;













import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCalendar, faRupeeSign, faUsers, 
  faCheckCircle, faClock, faExclamationTriangle,
  faChartLine, faMapMarkerAlt, faStar,
  faHome, faHeart, faGraduationCap, faBolt
} from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';
import "../../assets/styles/ProjectDetailsPage.css";

const ProjectDetailsPage = () => {
  const { t } = useTranslation();
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample dynamic data for SC Majority Village Adarsh Gram
  const sampleProjects = [
    {
      id: 1,
      name: "SC Majority Village - Rampur Adarsh Gram",
      progress: 85,
      spent: "₹18.5 Lakhs",
      budget: "₹22 Lakhs",
      category: "infrastructure",
      priority: "high",
      village: "Rampur",
      scPopulation: 72,
      startDate: "2024-01-15",
      endDate: "2024-08-30",
      teamSize: 12,
      impactScore: 92,
      description: "Comprehensive development of SC majority village to achieve Adarsh Gram status",
      focusAreas: ["Education", "Healthcare", "Infrastructure", "Employment"],
      milestones: [
        { title: "Village Infrastructure Survey", status: "completed", date: "2024-02-10", completion: 100 },
        { title: "Education Facilities Upgrade", status: "completed", date: "2024-03-20", completion: 100 },
        { title: "Healthcare Center Setup", status: "in-progress", date: "2024-06-15", completion: 75 },
        { title: "Skill Development Programs", status: "in-progress", date: "2024-07-20", completion: 60 },
        { title: "Adarsh Gram Certification", status: "planned", date: "2024-08-15", completion: 0 }
      ],
      issues: [
        { desc: "Delay in healthcare equipment delivery", status: "resolved", priority: "medium" },
        { desc: "Skill training center construction delay", status: "under-review", priority: "high" }
      ],
      kpis: [
        { name: "Education Access", current: 85, target: 100 },
        { name: "Healthcare Coverage", current: 70, target: 95 },
        { name: "Employment Rate", current: 45, target: 80 },
        { name: "Infrastructure Score", current: 78, target: 90 }
      ],
      scBenefits: {
        studentsBenefited: 120,
        familiesCovered: 85,
        jobsCreated: 45,
        housesBuilt: 30
      }
    },
    {
      id: 2,
      name: "SC Community - Shyamnagar Development",
      progress: 60,
      spent: "₹32.7 Lakhs",
      budget: "₹45 Lakhs",
      category: "education",
      priority: "high",
      village: "Shyamnagar",
      scPopulation: 68,
      startDate: "2024-02-01",
      endDate: "2024-09-30",
      teamSize: 8,
      impactScore: 88,
      description: "Educational and economic empowerment of SC community in Shyamnagar village",
      focusAreas: ["Education", "Economic Development", "Social Welfare"],
      milestones: [
        { title: "School Infrastructure Upgrade", status: "completed", date: "2024-03-01", completion: 100 },
        { title: "Scholarship Distribution", status: "in-progress", date: "2024-05-30", completion: 60 },
        { title: "Vocational Training Center", status: "planned", date: "2024-07-15", completion: 0 },
        { title: "Market Linkage Setup", status: "planned", date: "2024-08-20", completion: 0 }
      ],
      issues: [
        { desc: "Scholarship fund disbursement delay", status: "under-review", priority: "high" }
      ],
      kpis: [
        { name: "Student Enrollment", current: 95, target: 120 },
        { name: "Vocational Training", current: 35, target: 80 },
        { name: "Family Income Increase", current: 25, target: 60 }
      ],
      scBenefits: {
        studentsBenefited: 95,
        familiesCovered: 62,
        jobsCreated: 28,
        housesBuilt: 18
      }
    },
    {
      id: 3,
      name: "SC Empowerment - Sitarampur Gram",
      progress: 45,
      spent: "₹28.9 Lakhs",
      budget: "₹65 Lakhs",
      category: "employment",
      priority: "medium",
      village: "Sitarampur",
      scPopulation: 75,
      startDate: "2024-03-10",
      endDate: "2024-11-15",
      teamSize: 15,
      impactScore: 95,
      description: "Comprehensive employment and skill development for SC community",
      focusAreas: ["Employment", "Skill Development", "Entrepreneurship"],
      milestones: [
        { title: "Skill Gap Analysis", status: "completed", date: "2024-04-05", completion: 100 },
        { title: "Training Program Setup", status: "in-progress", date: "2024-06-20", completion: 45 },
        { title: "Job Fair Organization", status: "planned", date: "2024-09-10", completion: 0 },
        { title: "Entrepreneurship Support", status: "planned", date: "2024-10-30", completion: 0 }
      ],
      issues: [
        { desc: "Industry partnership finalization pending", status: "monitoring", priority: "low" }
      ],
      kpis: [
        { name: "Youth Employed", current: 45, target: 150 },
        { name: "Skills Trained", current: 85, target: 200 },
        { name: "Enterprises Started", current: 8, target: 25 }
      ],
      scBenefits: {
        studentsBenefited: 65,
        familiesCovered: 45,
        jobsCreated: 45,
        housesBuilt: 22
      }
    },
    {
      id: 4,
      name: "SC Community Health Initiative",
      progress: 30,
      spent: "₹12.3 Lakhs",
      budget: "₹35 Lakhs",
      category: "healthcare",
      priority: "medium",
      village: "Krishnapur",
      scPopulation: 65,
      startDate: "2024-04-01",
      endDate: "2024-12-31",
      teamSize: 10,
      impactScore: 76,
      description: "Healthcare access improvement for SC majority village",
      focusAreas: ["Healthcare", "Sanitation", "Nutrition"],
      milestones: [
        { title: "Health Camp Organization", status: "in-progress", date: "2024-05-15", completion: 30 },
        { title: "Medical Facility Setup", status: "planned", date: "2024-07-10", completion: 0 },
        { title: "Sanitation Drive", status: "planned", date: "2024-10-20", completion: 0 }
      ],
      issues: [
        { desc: "Medical equipment procurement delay", status: "under-review", priority: "medium" }
      ],
      kpis: [
        { name: "Health Checkups", current: 120, target: 400 },
        { name: "Malnutrition Reduction", current: 15, target: 40 },
        { name: "Sanitation Coverage", current: 35, target: 90 }
      ],
      scBenefits: {
        studentsBenefited: 85,
        familiesCovered: 55,
        jobsCreated: 12,
        housesBuilt: 15
      }
    }
  ];

  useEffect(() => {
    // Simulate API call
    setProjects(sampleProjects);
    setSelectedProject(sampleProjects[0]);
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === "all" || project.category === filter;
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.village.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <FontAwesomeIcon icon={faCheckCircle} className="completed" />;
      case 'in-progress': return <FontAwesomeIcon icon={faClock} className="in-progress" />;
      default: return <FontAwesomeIcon icon={faClock} className="planned" />;
    }
  };

  const getPriorityBadge = (priority) => {
    const priorityClasses = {
      high: "priority-high",
      medium: "priority-medium",
      low: "priority-low"
    };
    return <span className={`priority-badge ${priorityClasses[priority]}`}>{priority}</span>;
  };

  const ProgressBar = ({ progress, height = 12 }) => (
    <div className="progress-bar-container" style={{ height: `${height}px` }}>
      <div 
        className="progress-fill" 
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );

  if (!selectedProject) return <div>Loading...</div>;

  return (
    <div className="project-details-container">
      {/* Project List Sidebar */}
      <div className="project-sidebar">
        <div className="sidebar-header">
          <h3>Adarsh Gram Projects</h3>
          <div className="search-filter">
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              <option value="infrastructure">Infrastructure</option>
              <option value="education">Education</option>
              <option value="employment">Employment</option>
              <option value="healthcare">Healthcare</option>
            </select>
          </div>
        </div>

        <div className="project-list">
          {filteredProjects.map(project => (
            <motion.div
              key={project.id}
              className={`project-card ${selectedProject.id === project.id ? 'active' : ''}`}
              onClick={() => setSelectedProject(project)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="project-card-header">
                <h4>{project.name}</h4>
                <div className="sc-badge">
                  SC: {project.scPopulation}%
                </div>
              </div>
              <p className="village-name">
                <FontAwesomeIcon icon={faMapMarkerAlt} /> {project.village}
              </p>
              <ProgressBar progress={project.progress} />
              <div className="project-meta">
                <span className="category-tag">{project.category}</span>
                {getPriorityBadge(project.priority)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Details Main Content */}
      <div className="project-details-main">
        <motion.div 
          className="project-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="header-top">
            <h1>{selectedProject.name}</h1>
            <div className="sc-population-badge">
              <FontAwesomeIcon icon={faUsers} />
              SC Population: {selectedProject.scPopulation}%
            </div>
          </div>
          
          <p className="project-description">{selectedProject.description}</p>
          
          <div className="focus-areas">
            <h4>Focus Areas:</h4>
            <div className="focus-tags">
              {selectedProject.focusAreas.map((area, index) => (
                <span key={index} className="focus-tag">{area}</span>
              ))}
            </div>
          </div>

          <div className="project-stats">
            <div className="stat-item">
              <FontAwesomeIcon icon={faChartLine} />
              <span>Progress: {selectedProject.progress}%</span>
            </div>
            <div className="stat-item">
              <FontAwesomeIcon icon={faRupeeSign} />
              <span>{selectedProject.spent} / {selectedProject.budget}</span>
            </div>
            <div className="stat-item">
              <FontAwesomeIcon icon={faUsers} />
              <span>Team: {selectedProject.teamSize} members</span>
            </div>
            <div className="stat-item">
              <FontAwesomeIcon icon={faStar} />
              <span>Impact Score: {selectedProject.impactScore}/100</span>
            </div>
          </div>

          <ProgressBar progress={selectedProject.progress} height={16} />
        </motion.div>

        <div className="project-content-grid">
          {/* SC Community Benefits */}
          <motion.div 
            className="content-card sc-benefits-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3>👥 SC Community Benefits</h3>
            <div className="benefits-grid">
              <div className="benefit-item">
                <FontAwesomeIcon icon={faGraduationCap} />
                <div className="benefit-info">
                  <span className="benefit-value">{selectedProject.scBenefits.studentsBenefited}</span>
                  <span className="benefit-label">Students Benefited</span>
                </div>
              </div>
              <div className="benefit-item">
                <FontAwesomeIcon icon={faHome} />
                <div className="benefit-info">
                  <span className="benefit-value">{selectedProject.scBenefits.familiesCovered}</span>
                  <span className="benefit-label">Families Covered</span>
                </div>
              </div>
              <div className="benefit-item">
                <FontAwesomeIcon icon={faBolt} />
                <div className="benefit-info">
                  <span className="benefit-value">{selectedProject.scBenefits.jobsCreated}</span>
                  <span className="benefit-label">Jobs Created</span>
                </div>
              </div>
              <div className="benefit-item">
                <FontAwesomeIcon icon={faHeart} />
                <div className="benefit-info">
                  <span className="benefit-value">{selectedProject.scBenefits.housesBuilt}</span>
                  <span className="benefit-label">Houses Built</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Milestones Section */}
          <motion.div 
            className="content-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3>📋 Project Milestones</h3>
            <div className="milestones-list">
              {selectedProject.milestones.map((milestone, index) => (
                <div key={index} className="milestone-item">
                  <div className="milestone-header">
                    {getStatusIcon(milestone.status)}
                    <span className="milestone-title">{milestone.title}</span>
                    <span className="milestone-date">
                      <FontAwesomeIcon icon={faCalendar} /> {milestone.date}
                    </span>
                  </div>
                  <ProgressBar progress={milestone.completion} />
                  <span className={`status-badge status-${milestone.status}`}>
                    {milestone.status}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Issues Section */}
          <motion.div 
            className="content-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3>⚠️ Current Issues</h3>
            {selectedProject.issues.map((issue, index) => (
              <div key={index} className="issue-item">
                <FontAwesomeIcon icon={faExclamationTriangle} />
                <div className="issue-content">
                  <p>{issue.desc}</p>
                  <div className="issue-meta">
                    <span className={`status-${issue.status}`}>{issue.status}</span>
                    {getPriorityBadge(issue.priority)}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* KPIs Section */}
          <motion.div 
            className="content-card kpi-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3>🎯 Key Performance Indicators</h3>
            <div className="kpi-grid">
              {selectedProject.kpis.map((kpi, index) => (
                <div key={index} className="kpi-item">
                  <div className="kpi-header">
                    <span className="kpi-name">{kpi.name}</span>
                    <span className="kpi-value">{kpi.current} / {kpi.target}</span>
                  </div>
                  <ProgressBar progress={(kpi.current / kpi.target) * 100} />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;