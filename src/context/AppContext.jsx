import { createContext, useContext, useMemo, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [mode, setMode] = useState('dark')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const toggleMode = () => setMode((prev) => (prev === 'dark' ? 'light' : 'dark'))
  const toggleSidebar = () => setSidebarOpen((prev) => !prev)

  const value = useMemo(
    () => ({ mode, sidebarOpen, toggleMode, toggleSidebar }),
    [mode, sidebarOpen],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used inside AppProvider')
  }
  return context
}
