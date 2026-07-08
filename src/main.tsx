import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { NavbarProvider } from "./state/NavbarContext"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NavbarProvider>
			<App />
		</NavbarProvider>
  </StrictMode>,
)
