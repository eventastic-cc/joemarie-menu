import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App.jsx'
import { SavedProvider } from './SavedContext.jsx'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter>
      <SavedProvider>
        <App />
      </SavedProvider>
    </HashRouter>
  </React.StrictMode>
)
