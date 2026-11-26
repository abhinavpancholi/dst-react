import React from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import { FileText } from 'lucide-react'

/**
 * Summary Page
 * Placeholder page as requested in Step 1: "Summary - content pending"
 */
export default function Summary() {
  return (
    <DashboardLayout>
      <div className="labor-placeholder">
        <FileText className="labor-placeholder__icon" size={64} />
        <div className="labor-placeholder__text">Summary - content pending</div>
        <div className="labor-placeholder__sub">
          Executive summary and strategic highlights will be integrated here.
        </div>
      </div>
    </DashboardLayout>
  )
}
