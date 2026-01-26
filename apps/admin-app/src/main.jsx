import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { SocketProvider } from '@mechconnect/shared/context/SocketContext'
import AdminRoutes from './admin.routes'
import './index.css'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <div className="dark bg-dark min-h-screen text-slate-200">
            <BrowserRouter basename="/admin">
                <SocketProvider>
                    <AdminRoutes />
                </SocketProvider>
            </BrowserRouter>
        </div>
    </StrictMode>,
)
