import React from 'react'
import useDstStore from '../../context/DstStore'
import { CHART_COLORS } from '../../utils/constants'
import { formatIndian } from '../../utils/formatters'

/**
 * Horizontal Lollipop Bar Chart
 * Thin horizontal line ending in a dot, with data labels.
 * Used on Page 3 for: "No of IT/ITeS Park Commercialized/Operationalized"
 */
export default function LollipopBar({
  data,
  title,
  targetKey = 'target',
  targetColor = CHART_COLORS.target,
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

  const maxVal = Math.max(...data.map(d => Number(d[targetKey]) || 0), 10)

  return (
    <div className="labor-chart-panel">
      <div className="labor-chart-panel__title"><span>{title}</span></div>

      {/* Legend */}
      <div className="labor-chart-panel__legend">
        <span>
          <span className="labor-chart-panel__legend-dot" style={{ background: targetColor }}></span>
          Target
        </span>
      </div>

      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 24, padding: '0 20px' }}>
        {data.map((row) => {
          const isSelected = selectedFY && row.name === selectedFY
          const isDimmed = isSelectedFYInWindow && !isSelected
          const val = row[targetKey]
          const pct = val !== null && val !== undefined ? (val / maxVal) * 100 : 0

          return (
            <div
              key={row.name}
              onClick={() => setFY(row.name)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                cursor: 'pointer',
                opacity: isDimmed ? 0.35 : 1,
                transition: 'opacity 0.15s ease',
              }}
            >
              <div style={{ width: 55, fontSize: '0.68rem', fontWeight: isSelected ? 800 : 600, color: isSelected ? '#0f172a' : '#475569' }}>
                {row.name}
              </div>

              {/* Lollipop track */}
              <div style={{ flex: 1, position: 'relative', height: 16, display: 'flex', alignItems: 'center' }}>
                {/* Thin Line */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    height: 3,
                    width: `${pct}%`,
                    background: targetColor,
                    borderRadius: 2,
                  }}
                />

                {/* Circle Head at end */}
                <div
                  style={{
                    position: 'absolute',
                    left: `calc(${pct}% - 6px)`,
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: '#6366f1',
                    border: '2px solid #ffffff',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  }}
                />

                {/* Value label */}
                <div
                  style={{
                    position: 'absolute',
                    left: `calc(${pct}% + 10px)`,
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: '#1e293b',
                  }}
                >
                  {formatIndian(val)}
                </div>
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
