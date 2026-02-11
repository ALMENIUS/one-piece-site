import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ThemeProvider } from './Theme.jsx'
import { AuthProvider } from "./AuthContext";

createRoot(document.getElementById('root')).render(

    <ThemeProvider>
        <AuthProvider>
            <App />
        </AuthProvider>

    </ThemeProvider>
);
