import { useState } from 'react'
import './App.css'

function App() {
  const [activeWindow, setActiveWindow] = useState(null)

  const applications = [
    { name: 'My Computer', icon: '💻' },
    { name: 'Documents', icon: '📁' },
    { name: 'Messages', icon: '✉️' },
    { name: 'Browser', icon: '🌐' },
  ]

  return (
    <main className="desktop">
      <header className="topbar">
        <div className="system-name">ECHO<span> OS</span></div>
        <div className="system-status">SYSTEM ONLINE</div>
      </header>

      <section className="desktop-icons">
        {applications.map((app) => (
          <button
            className="desktop-icon"
            key={app.name}
            onClick={() => setActiveWindow(app.name)}
          >
            <span className="app-icon">{app.icon}</span>
            <span>{app.name}</span>
          </button>
        ))}
      </section>

      {activeWindow && (
        <section className="app-window">
          <header className="window-header">
            <span>{activeWindow}</span>
            <button onClick={() => setActiveWindow(null)}>×</button>
          </header>
          <div className="window-content">
            <h2>{activeWindow}</h2>
            <p>Welcome to ECHO OS.</p>
            <p className="window-message">
              This application is currently under development.
            </p>
          </div>
        </section>
      )}

      <footer className="taskbar">
        <button
          className="start-button"
          onClick={() => setActiveWindow('Start Menu')}
        >
          ECHO
        </button>

        <div className="taskbar-label">Personal Computer</div>

        <div className="taskbar-clock">SYSTEM READY</div>
      </footer>
    </main>
  )
}

export default App