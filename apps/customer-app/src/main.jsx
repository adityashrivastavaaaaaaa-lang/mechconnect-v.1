import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { SocketProvider } from '@mechconnect/shared/context/SocketContext'
import CustomerRoutes from './customer.routes'
import './index.css'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter basename="/customer-app">
            <SocketProvider>
                <CustomerRoutes />
            </SocketProvider>
        </BrowserRouter>
    </StrictMode>,
)
