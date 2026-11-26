import React from 'react'
import Header from './Header'
import Sidebar from './Sidebar'

/**
 * DST Dashboard Layout
 * Wraps Sidebar (fixed left) + Header (sticky top) + page content.
 */
export default function DashboardLayout({ children }) {
  return (
    <div className="labor-layout">
      <Sidebar />
      <div className="labor-main">
        <Header />
        <div className="labor-content">
          {children}
        </div>
      </div>
    </div>
  )
}
