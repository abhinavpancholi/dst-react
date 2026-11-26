import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import useDstStore from './context/DstStore'
import Summary from './pages/Summary'
import Overview from './pages/Overview'
import DigitalGovernance from './pages/DigitalGovernance'
import CoreInfrastructure from './pages/CoreInfrastructure'
import ConnectivityCybersecurity from './pages/ConnectivityCybersecurity'
import CentersOfExcellence from './pages/CentersOfExcellence'
import InnovationDeepTech from './pages/InnovationDeepTech'

/**
 * DST Dashboard — App Root
 * Initializes the Zustand store and sets up routing.
 */
function App() {
  const { initData, loading, error } = useDstStore()

  useEffect(() => {
    initData()
  }, [initData])

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--labor-bg-page)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
      }}>
        <div style={{
          width: 56,
          height: 56,
          borderRadius: 'var(--labor-radius-lg)',
          background: 'linear-gradient(135deg, var(--labor-teal-500), var(--labor-blue-500))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'var(--labor-font-display)',
          fontWeight: 800,
          fontSize: '0.65rem',
          color: 'white',
          letterSpacing: '0.05em',
          animation: 'labor-pulse 1.5s ease-in-out infinite',
        }}>
          DST
        </div>
        <div style={{
          fontFamily: 'var(--labor-font-display)',
          fontSize: '1rem',
          fontWeight: 700,
          color: 'var(--labor-text-primary)',
        }}>
          Department of Science and Technology
        </div>
        <div style={{
          fontSize: '0.8rem',
          color: 'var(--labor-text-muted)',
          animation: 'labor-pulse 1.5s ease-in-out infinite',
        }}>
          Loading dashboard data...
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'var(--labor-bg-page)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          background: 'var(--labor-bg-card)',
          border: '1px solid var(--labor-coral-400)',
          borderRadius: 'var(--labor-radius-lg)',
          padding: 32,
          maxWidth: 400,
          textAlign: 'center',
        }}>
          <div style={{
            fontSize: '1.2rem',
            fontWeight: 700,
            color: 'var(--labor-coral-400)',
            marginBottom: 8,
          }}>
            Failed to Load Dashboard
          </div>
          <div style={{
            fontSize: '0.8rem',
            color: 'var(--labor-text-muted)',
            marginBottom: 16,
          }}>
            {error}
          </div>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '8px 20px',
              background: 'var(--labor-teal-500)',
              color: 'white',
              border: 'none',
              borderRadius: 'var(--labor-radius-sm)',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/overview" element={<Overview />} />
        <Route path="/summary" element={<Summary />} />
        <Route path="/digital-governance" element={<DigitalGovernance />} />
        <Route path="/infrastructure" element={<CoreInfrastructure />} />
        <Route path="/connectivity-cybersecurity" element={<ConnectivityCybersecurity />} />
        <Route path="/centers-of-excellence" element={<CentersOfExcellence />} />
        <Route path="/innovation-ip-deeptech" element={<InnovationDeepTech />} />
        <Route path="*" element={<Navigate to="/overview" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
