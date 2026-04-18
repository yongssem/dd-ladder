import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-center"
      toastOptions={{
        style: {
          fontFamily: 'Galmuri11, monospace',
          border: '3px solid #1A2A4A',
          boxShadow: '4px 4px 0 #000',
          borderRadius: 0,
          background: '#fff',
          color: '#1A2A4A',
        },
      }}
    />
  </React.StrictMode>,
);
