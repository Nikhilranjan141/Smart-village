// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import App from './App.jsx';
// import './index.css';

// // Multi-language सेटअप लोड
// import './i18n';

// // Leaflet को मैप के लिए इंपोर्ट करें 
// import L from 'leaflet';
// import 'leaflet/dist/leaflet.css';

// // React Router DOM से BrowserRouter import करें
// import { BrowserRouter } from 'react-router-dom';

// // Leaflet default icons को सही करें ताकि वे Vite के साथ काम करें
// delete L.Icon.Default.prototype._getIconUrl;

// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
//   iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
//   shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
// });

// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <BrowserRouter> {/* यहां BrowserRouter सिर्फ एक बार wrap होता है */}
//       <App />
//     </BrowserRouter>
//   </React.StrictMode>
// );








import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';


// i18n multi-language support
import './i18n.js';

// React Router
import { BrowserRouter } from 'react-router-dom';

// Leaflet setup for maps (if used anywhere)
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
