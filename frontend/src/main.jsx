import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from './pages/hooks/AuthContext.jsx';
import { SocketManager } from './services/socket_manager.jsx';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <SocketManager />
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)
