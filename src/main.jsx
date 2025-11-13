import { createRoot } from 'react-dom/client'
import React from 'react'
import './index.css'
import App from './App'
import { AuthProvider } from './context/AuthContext.jsx';


createRoot(document.getElementById('root')).render(
    <AuthProvider>
        <App />
    </AuthProvider>
)
