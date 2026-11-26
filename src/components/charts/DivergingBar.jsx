import React from 'react'
import useDstStore from '../../context/DstStore'
import { CHART_COLORS } from '../../utils/constants'
import { formatIndian } from '../../utils/formatters'

/**
 * Diverging Horizontal Bar Chart
 * Target extends left from center, Actual extends right.
 * As seen in DST Screenshots:
 * - Overview: "No of Persons Trained through Biotech Sector Collaborations"
 * - Page 2: "No of Web Portals/Website/Applications Integrated with AI Based Translation Solution"
 */
export default function DivergingBar({
  data,
  title,
  targetKey = 'target',
  actualKey = 'actual',
  targetColor = CHART_COLORS.target,
  actualColor = CHART_COLORS.actual,
  windowFYs = null,
}) {
  const { selectedFY, setFY } = useDstStore()

  if (!data || data.length === 0) {
    return (
      <div className="labor-chart-panel">
        <div className="labor-chart-panel__title"><span>{title}</span></div>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '0.8rem' }}>
          No data available
        </div>
      </div>
    )
  }

  const isSelectedFYInWindow = selectedFY && (!windowFYs || windowFYs.includes(selectedFY))
  const isSelectedFYOutsideWindow = selectedFY && windowFYs && !windowFYs.includes(selectedFY)

  // Find max value across target and actual to scale bars
  const maxVal = Math.max(
    ...data.map(d => Math.max(Number(d[targetKey]) || 0, Number(d[actualKey]) || 0)),
    10
  )

  return (
    <div className="labor-chart-panel">
      <div className="labor-chart-panel__title"><span>{title}</span></div>

      {/* Legend */}
      <div className="labor-chart-panel__legend">
        <span>
          <span className="labor-chart-panel__legend-dot" style={{ background: targetColor }}></span>
          Target
        </span>
        <span>
          <span className="labor-chart-panel__legend-dot" style={{ background: actualColor }}></span>
          Actual
        </span>
      </div>

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-around', padding: '4px 8px' }}>
        {data.map((row) => {
          const isSelected = selectedFY && row.name === selectedFY
          const isDimmed = isSelectedFYInWindow && !isSelected
          const targetVal = row[targetKey]
          const actualVal = row[actualKey]

          const targetPct = targetVal !== null && targetVal !== undefined ? (targetVal / maxVal) * 100 : 0
          const actualPct = actualVal !== null && actualVal !== undefined ? (actualVal / maxVal) * 100 : 0

          return (
            <div
              key={row.name}
              onClick={() => setFY(row.name)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                cursor: 'pointer',
                opacity: isDimmed ? 0.35 : 1,
                padding: '2px 0',
                transition: 'opacity 0.15s ease',
              }}
            >
              {/* Left Side: FY Label + Target Bar (extends left from center) */}
              <div style={{ width: '48px', textAlign: 'right', fontSize: '0.64rem', fontWeight: isSelected ? 800 : 600, color: isSelected ? '#0f172a' : '#64748b' }}>
                {row.name}
              </div>

              {/* Target Bar (Right-aligned inside its container) */}
              <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
                {targetVal !== null && targetVal !== undefined && (
                  <div
                    style={{
                      height: 14,
                      width: `${Math.max(targetPct, 2)}%`,
                      background: targetColor,
                      borderRadius: '2px 0 0 2px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.62rem',
                      fontWeight: 700,
                      color: '#1e293b',
                      minWidth: 26,
                    }}
                  >
                    {formatIndian(targetVal)}
                  </div>
                )}
              </div>

              {/* Center Divider Axis */}
              <div style={{ width: 1.5, height: 16, background: '#cbd5e1' }}></div>

              {/* Right Side: Actual Bar (extends right from center) */}
              <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start', alignItems: 'center' }}>
                {actualVal !== null && actualVal !== undefined && (
                  <div
                    style={{
                      height: 14,
                      width: `${Math.max(actualPct, 2)}%`,
                      background: actualColor,
                      borderRadius: '0 2px 2px 0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.62rem',
                      fontWeight: 700,
                      color: '#ffffff',
                      minWidth: 26,
                    }}
                  >
                    {formatIndian(actualVal)}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {isSelectedFYOutsideWindow && (
        <div className="labor-chart-panel__muted-caption">
          Not tracked for {selectedFY}
        </div>
      )}
    </div>
  )
}
