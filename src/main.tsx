import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { ConfigError } from './components/ConfigError.tsx'
import { AuthProvider } from './contexts/AuthProvider.tsx'
import { ToastProvider } from './contexts/ToastProvider.tsx'
import { supabaseConfigError } from './services/supabase.ts'
import './index.css'

const root = createRoot(document.getElementById('root')!)

if (supabaseConfigError) {
  console.error(`Configuração do Supabase inválida: ${supabaseConfigError}`)
  root.render(<ConfigError detail={supabaseConfigError} />)
} else {
  root.render(
    <StrictMode>
      <ToastProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </ToastProvider>
    </StrictMode>,
  )
}
