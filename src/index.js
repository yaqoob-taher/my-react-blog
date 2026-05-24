import React from 'react';
// react-dom bridges between react code actual webpage
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
// the main entry point of the React application,
//  rendering the App component into the root DOM element.
//  It also imports necessary styles and performance reporting tools.
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();
