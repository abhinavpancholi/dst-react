import React from 'react'
import { CheckCircle2, AlertCircle } from 'lucide-react'

/**
 * Milestone Tracker Card
 * Renders a tracker with title, step columns, and status row:
 * - Done: Green check icon + "FY Qn"
 * - Pending: Amber exclamation mark icon
 */
export default function MilestoneTracker({
  title,
  steps = [],
  numCols = 3,
}) {
  return (
    <div className="dst-tracker-container">
      <div className="dst-tracker-header">
        <span>{title}</span>
      </div>

      <div
        className="dst-tracker-steps-grid"
        style={{
          gridTemplateColumns: `repeat(${numCols || steps.length || 3}, 1fr)`,
        }}
      >
        {steps.map((step, idx) => {
          const isDone = step.status === 'done'
          return (
            <div key={idx} className="dst-tracker-step">
              <div className="dst-tracker-step__title">
                {step.label}
              </div>
              <div className="dst-tracker-step__status-row">
                {isDone ? (
                  <div className="dst-tracker-status--done" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <CheckCircle2 size={13} color="#059669" />
                    <span>{step.quarterLabel || 'Done'}</span>
                  </div>
                ) : (
                  <div className="dst-tracker-status--pending" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <AlertCircle size={14} color="#d97706" />
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
