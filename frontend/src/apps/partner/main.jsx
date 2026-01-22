import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { SocketProvider } from '../../shared/context/SocketContext'
import PartnerRoutes from './partner.routes'
import '../../index.css'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <div className="dark bg-dark min-h-screen text-slate-200">
            <BrowserRouter basename="/partner">
                <SocketProvider>
                    <PartnerRoutes />
                </SocketProvider>
            </BrowserRouter>
        </div>
    </StrictMode>,
)
