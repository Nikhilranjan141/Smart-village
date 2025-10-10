// import i18n from 'i18next';
// import { initReactI18next } from 'react-i18next';
// import LanguageDetector from 'i18next-browser-languagedetector';

// // ----------------------------------------------------
// // 🎯 Translation Resources (Hindi and English)
// // ----------------------------------------------------
// const resources = {
//   en: {
//     translation: {
//       // Header and Navigation
//       project_title: 'SC Village Development Monitoring System',
//       home: 'Home',
//       about: 'About Us',
//       reports: 'Reports',
//       gallery: 'Gallery',
//       downloads: 'Downloads',
//       contact: 'Contact Us',
//       login: 'Login',
      
//       // Dashboard - Key Metrics
//       key_metrics_title: 'Key Metrics towards Adarsh Gram Declaration',
//       total_villages: 'Total SC Majority Villages',
//       beneficiaries_covered: 'Beneficiaries Covered',
//       works_completed: 'Works Completed',
//       adarsh_gram_declared: 'Adarsh Gram Declared',
//       view_detailed_report: 'View Detailed Report',

//       // Dashboard - Map & List
//       state: 'State',
//       search_village: 'Search Village...',
//       village_mapping: 'SC Village Mapping',
//       sc_villages: 'SC Majority Villages List',
//       view_details: 'View Details',
//       no_critical_gaps: 'No Critical Gaps',
//       gap: 'Gap'
//     }
//   },
//   hi: {
//     translation: {
//       // Header and Navigation
//       project_title: 'अनुसूचित जाति ग्राम विकास निगरानी प्रणाली',
//       home: 'होम',
//       about: 'हमारे बारे में',
//       reports: 'रिपोर्ट्स',
//       gallery: 'गैलरी',
//       downloads: 'डाउनलोड्स',
//       contact: 'संपर्क करें',
//       login: 'लॉगिन',
      
//       // Dashboard - Key Metrics
//       key_metrics_title: 'आदर्श ग्राम घोषणा की ओर प्रमुख मेट्रिक्स',
//       total_villages: 'कुल अनुसूचित जाति बाहुल्य ग्राम',
//       beneficiaries_covered: 'लाभार्थियों को कवर किया गया',
//       works_completed: 'कार्य पूरे हुए',
//       adarsh_gram_declared: 'आदर्श ग्राम घोषित',
//       view_detailed_report: 'विस्तृत रिपोर्ट देखें',
      
//       // Dashboard - Map & List
//       state: 'राज्य',
//       search_village: 'ग्राम खोजें...',
//       village_mapping: 'अनुसूचित जाति ग्राम मानचित्रण',
//       sc_villages: 'अनुसूचित जाति बाहुल्य ग्रामों की सूची',
//       view_details: 'विवरण देखें',
//       no_critical_gaps: 'कोई गंभीर अंतराल नहीं',
//       gap: 'अंतराल'
//     }
//   }
// };

// i18n
//   // i18next-browser-languagedetector को जोड़ें
//   .use(LanguageDetector)
//   // react-i18next को जोड़ें
//   .use(initReactI18next) 
//   // कॉन्फ़िगरेशन
//   .init({
//     resources,
//     // default भाषा 'en' सेट करें
//     fallbackLng: 'en',
//     // यदि कोई ट्रांसलेशन key न मिले तो 'key' ही दिखाएं
//     interpolation: {
//       escapeValue: false 
//     },
//     // ब्राउज़र की भाषा को ऑटो-डिटेक्ट करें
//     detection: {
//       order: ['localStorage', 'navigator'],
//       caches: ['localStorage'],
//     }
//   });

// export default i18n;













import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      // Header and Navigation
      project_title: 'SC Village Development Monitoring System',
      home: 'Home',
      about: 'About Us',
      reports: 'Reports',
      gallery: 'Gallery',
      downloads: 'Downloads',
      contact: 'Contact Us',
      login: 'Login',
      logout: 'Logout',
      logged_in_as: 'Logged in as',
      
      // Login Page
      login_failed: 'Invalid username or password',
      logging_in: 'Logging in...',
      logout_confirm: 'Are you sure you want to logout?',
      
      // Dashboard - Key Metrics
      key_metrics_title: 'Key Metrics towards Adarsh Gram Declaration',
      total_villages: 'Total SC Majority Villages',
      beneficiaries_covered: 'Beneficiaries Covered',
      works_completed: 'Works Completed',
      adarsh_gram_declared: 'Adarsh Gram Declared',
      view_detailed_report: 'View Detailed Report',

      // Dashboard - Map & List
      state: 'State',
      search_village: 'Search Village...',
      village_mapping: 'SC Village Mapping',
      sc_villages: 'SC Majority Villages List',
      view_details: 'View Details',
      no_critical_gaps: 'No Critical Gaps',
      gap: 'Gap',
      
      // Admin Panel
      admin_panel_title: 'Admin Panel',
      admin_nav_dashboard: 'Dashboard',
      admin_nav_projects: 'Project Details',
      admin_nav_gap_analysis: 'Gap Analysis',
      admin_nav_data_collection: 'Data Collection',
      
      // Admin Dashboard
      admin_dashboard_summary: 'Dashboard Summary',
      admin_metric_projects: 'SC Development Projects',
      admin_metric_completed: 'Completed Projects',
      admin_metric_villages: 'Villages Covered',
      admin_metric_reports: 'Reports Generated',
      project_status_summary: 'Project Status Summary',
      dynamic_data_placeholder: 'Dynamic data will be loaded here from the backend.',
      
      // Project Details
      project_summary_title: 'Project Summary',
      project_name_school: 'School Building - Ramapur',
      status: 'Status',
      in_progress: 'In Progress',
      budget: 'Budget',
      project_milestones: 'Project Milestones (3/3)',
      milestone_foundation: 'Foundation Complete',
      milestone_roof: 'Roof Work',
      milestone_electrical: 'Electrical & Finishing',
      project_issues: 'Issues (1)',
      issue_material_delay: 'Material Delivery Delay',
      
      // Gap Analysis
      gap_analysis_title: 'AI Gap Analysis',
      overall_assessment: 'Overall Assessment',
      population: 'Population',
      identified_gaps: 'Identified Gaps (2)',
      priority: 'Priority',
      high: 'HIGH',
      medium: 'MEDIUM',
      issue: 'Issue',
      suggestion: 'Suggestion',
      gap_issue_employment: 'High youth unemployment (25%+) with no employment access',
      gap_suggestion_vocational: 'Issue: Youth unemployment. Suggestion: Establish vocational training center',
      gap_issue_education: 'Medium Priority: Education Loan Gap',
      gap_suggestion_health_camp: 'Suggestion: Monthly health camps',
      predictive_analysis: 'Predictive Analysis',
      predictive_progress: 'Next 6 months: 85% progress achievable',
      predictive_critical: 'Critical area: road for community services',
      
      // Data Collection
      data_collection_title: 'Gram Sewak Data Collection',
      progress_update: 'Progress Update',
      set_new_progress: 'Set New Progress',
      site_photos: 'Site Photos',
      issue_comment_title: 'Issue / Comment',
      issue_youth_unemployment: 'Youth unemployment',
      suggestion_vocational_center: 'Establish vocational center',
      enter_comments_placeholder: 'Enter your comments or observations here...',
      tags_meta_title: 'Tags & Meta',
      tag_on_track: 'On Track',
      meta_info: 'Meta',
      sync_offline_data: 'Sync Offline Data',
      submit_update: 'Submit Update'
    }
  },
  hi: {
    translation: {
      // Header and Navigation
      project_title: 'अनुसूचित जाति ग्राम विकास निगरानी प्रणाली',
      home: 'होम',
      about: 'हमारे बारे में',
      reports: 'रिपोर्ट्स',
      gallery: 'गैलरी',
      downloads: 'डाउनलोड्स',
      contact: 'संपर्क करें',
      login: 'लॉगिन',
      logout: 'लॉगआउट',
      logged_in_as: 'लॉग इन हैं',
      
      // Login Page
      login_failed: 'गलत यूज़रनेम या पासवर्ड',
      logging_in: 'लॉगिन हो रहा है...',
      logout_confirm: 'क्या आप वाकई लॉगआउट करना चाहते हैं?',
      
      // Dashboard - Key Metrics
      key_metrics_title: 'आदर्श ग्राम घोषणा की ओर प्रमुख मेट्रिक्स',
      total_villages: 'कुल अनुसूचित जाति बाहुल्य ग्राम',
      beneficiaries_covered: 'लाभार्थियों को कवर किया गया',
      works_completed: 'कार्य पूरे हुए',
      adarsh_gram_declared: 'आदर्श ग्राम घोषित',
      view_detailed_report: 'विस्तृत रिपोर्ट देखें',
      
      // Dashboard - Map & List
      state: 'राज्य',
      search_village: 'ग्राम खोजें...',
      village_mapping: 'अनुसूचित जाति ग्राम मानचित्रण',
      sc_villages: 'अनुसूचित जाति बाहुल्य ग्रामों की सूची',
      view_details: 'विवरण देखें',
      no_critical_gaps: 'कोई गंभीर अंतराल नहीं',
      gap: 'अंतराल',
      
      // Admin Panel
      admin_panel_title: 'एडमिन पैनल',
      admin_nav_dashboard: 'डैशबोर्ड',
      admin_nav_projects: 'प्रोजेक्ट विवरण',
      admin_nav_gap_analysis: 'गैप विश्लेषण',
      admin_nav_data_collection: 'डेटा संग्रह',
      
      // Admin Dashboard
      admin_dashboard_summary: 'डैशबोर्ड सारांश',
      admin_metric_projects: 'अनुसूचित जाति विकास परियोजनाएं',
      admin_metric_completed: 'पूर्ण परियोजनाएं',
      admin_metric_villages: 'गांव कवर किए गए',
      admin_metric_reports: 'रिपोर्ट तैयार की गईं',
      project_status_summary: 'प्रोजेक्ट स्थिति सारांश',
      dynamic_data_placeholder: 'डायनामिक डेटा बैकएंड से लोड किया जाएगा।',
      
      // Project Details
      project_summary_title: 'प्रोजेक्ट सारांश',
      project_name_school: 'स्कूल भवन - रामापुर',
      status: 'स्थिति',
      in_progress: 'प्रगति में',
      budget: 'बजट',
      project_milestones: 'प्रोजेक्ट माइलस्टोन (3/3)',
      milestone_foundation: 'नींव पूर्ण',
      milestone_roof: 'छत का काम',
      milestone_electrical: 'बिजली और फिनिशिंग',
      project_issues: 'समस्याएं (1)',
      issue_material_delay: 'सामग्री वितरण में देरी',
      
      // Gap Analysis
      gap_analysis_title: 'AI गैप विश्लेषण',
      overall_assessment: 'समग्र मूल्यांकन',
      population: 'जनसंख्या',
      identified_gaps: 'पहचाने गए अंतराल (2)',
      priority: 'प्राथमिकता',
      high: 'उच्च',
      medium: 'मध्यम',
      issue: 'मुद्दा',
      suggestion: 'सुझाव',
      gap_issue_employment: 'उच्च युवा बेरोजगारी (25%+) रोजगार पहुंच के बिना',
      gap_suggestion_vocational: 'मुद्दा: युवा बेरोजगारी। सुझाव: व्यावसायिक प्रशिक्षण केंद्र स्थापित करें',
      gap_issue_education: 'मध्यम प्राथमिकता: शिक्षा ऋण अंतर',
      gap_suggestion_health_camp: 'सुझाव: मासिक स्वास्थ्य शिविर',
      predictive_analysis: 'भविष्यवाणी विश्लेषण',
      predictive_progress: 'अगले 6 महीने: 85% प्रगति प्राप्त की जा सकती है',
      predictive_critical: 'महत्वपूर्ण क्षेत्र: सामुदायिक सेवाओं के लिए सड़क',
      
      // Data Collection
      data_collection_title: 'ग्राम सेवक डेटा संग्रह',
      progress_update: 'प्रगति अपडेट',
      set_new_progress: 'नई प्रगति सेट करें',
      site_photos: 'साइट फोटो',
      issue_comment_title: 'मुद्दा / टिप्पणी',
      issue_youth_unemployment: 'युवा बेरोजगारी',
      suggestion_vocational_center: 'व्यावसायिक केंद्र स्थापित करें',
      enter_comments_placeholder: 'यहां अपनी टिप्पणी या अवलोकन दर्ज करें...',
      tags_meta_title: 'टैग और मेटा',
      tag_on_track: 'ट्रैक पर',
      meta_info: 'मेटा',
      sync_offline_data: 'ऑफलाइन डेटा सिंक करें',
      submit_update: 'अपडेट सबमिट करें'
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    }
  });

export default i18n;