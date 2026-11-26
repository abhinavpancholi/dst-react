import React from 'react'
import {
  BarChart, Bar, XAxis, YAxis, Cell,
  Tooltip, ResponsiveContainer, LabelList
} from 'recharts'
import useDstStore from '../../context/DstStore'
import { CHART_COLORS } from '../../utils/constants'
import { formatIndian } from '../../utils/formatters'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="labor-tooltip">
      <div style={{ fontWeight: 700, marginBottom: 4 }}>{label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, fontSize: '0.72rem', marginTop: 2 }}>
          {p.name}: <strong>{p.value !== null && p.value !== undefined ? formatIndian(p.value) : '—'}</strong>
        </div>
      ))}
    </div>
  )
}

export default function TargetActualBar({
  data,
  title,
  targetKey = 'target',
  actualKey = 'actual',
  targetColor = CHART_COLORS.target,
  actualColor = CHART_COLORS.actual,
  showTargetOnly = false,
  isHalfYearly = false,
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

  // Check if selectedFY is within this chart's window
  const isSelectedFYInWindow = selectedFY && (!windowFYs || windowFYs.includes(selectedFY))
  const isSelectedFYOutsideWindow = selectedFY && windowFYs && !windowFYs.includes(selectedFY)

  const handleBarClick = (entry) => {
    const fyToSet = entry?.fy || (entry?.name ? entry.name.split(' ')[0] : null)
    if (fyToSet) setFY(fyToSet)
  }

  const hasActuals = !showTargetOnly && data.some(d => d[actualKey] !== null && d[actualKey] !== undefined)

  return (
    <div className="labor-chart-panel">
      <div className="labor-chart-panel__title"><span>{title}</span></div>

      {/* Legend under chart title */}
      <div className="labor-chart-panel__legend">
        <span>
          <span className="labor-chart-panel__legend-dot" style={{ background: targetColor }}></span>
          Target
        </span>
        {hasActuals && (
          <span>
            <span className="labor-chart-panel__legend-dot" style={{ background: actualColor }}></span>
            Actual
          </span>
        )}
      </div>

      <div style={{ flex: 1, minHeight: 0 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 16, right: 10, bottom: isHalfYearly ? 8 : 4, left: 10 }}>
            <XAxis
              dataKey="name"
              tick={(props) => {
                const { x, y, payload } = props
                const val = payload.value

                if (isHalfYearly) {
                  const parts = val.split(' ') // e.g. ['2024-25', 'H1']
                  const fy = parts[0]
                  const hy = parts[1]
                  const isSelected = selectedFY && selectedFY === fy
                  return (
                    <g transform={`translate(${x},${y})`}>
                      {/* Top line: H1 / H2 */}
                      <text
                        x={0}
                        y={0}
                        dy={8}
                        textAnchor="middle"
                        fill={isSelected ? '#0f172a' : '#64748b'}
                        fontSize={7.5}
                        fontWeight={isSelected ? 800 : 600}
                      >
                        {hy}
                      </text>
                      {/* Bottom line: FY label centered across H1 & H2 */}
                      {hy === 'H1' && (
                        <text
                          x={15}
                          y={0}
                          dy={19}
                          textAnchor="middle"
                          fill={isSelected ? '#0f172a' : '#334155'}
                          fontSize={7.5}
                          fontWeight={isSelected ? 800 : 700}
                        >
                          {fy}
                        </text>
                      )}
                    </g>
                  )
                }

                const isSelected = selectedFY && (val.includes(selectedFY) || val === selectedFY)
                return (
                  <g transform={`translate(${x},${y})`}>
                    <text
                      x={0}
                      y={0}
                      dy={12}
                      textAnchor="middle"
                      fill={isSelected ? '#0f172a' : '#64748b'}
                      fontSize={8.5}
                      fontWeight={isSelected ? 800 : 600}
                    >
                      {val}
                    </text>
                  </g>
                )
              }}
              axisLine={{ stroke: '#cbd5e1' }}
              tickLine={false}
              interval={0}
              height={isHalfYearly ? 26 : 22}
            />
            <YAxis hide domain={[0, (dataMax) => (dataMax > 0 ? Math.ceil(dataMax * 1.18) : 10)]} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f1f5f9' }} />

            {/* Target Series */}
            <Bar
              dataKey={targetKey}
              name="Target"
              fill={targetColor}
              radius={[3, 3, 0, 0]}
              maxBarSize={isHalfYearly ? 14 : (hasActuals ? 20 : 30)}
              onClick={handleBarClick}
            >
              {data.map((entry, index) => {
                const fyMatch = selectedFY && (entry.fy === selectedFY || (entry.name && entry.name.startsWith(selectedFY)))
                const isDimmed = isSelectedFYInWindow && !fyMatch
                return (
                  <Cell
                    key={`cell-tgt-${index}`}
                    fill={targetColor}
                    opacity={isDimmed ? 0.35 : 1}
                    cursor="pointer"
                  />
                )
              })}
              <LabelList
                dataKey={targetKey}
                position="top"
                offset={4}
                fill="#334155"
                fontSize={isHalfYearly ? 7.5 : 8}
                fontWeight={700}
                formatter={v => (v !== null && v !== undefined ? formatIndian(v) : '')}
              />
            </Bar>

            {/* Actual Series */}
            {hasActuals && (
              <Bar
                dataKey={actualKey}
                name="Actual"
                fill={actualColor}
                radius={[3, 3, 0, 0]}
                maxBarSize={isHalfYearly ? 14 : 20}
                onClick={handleBarClick}
              >
                {data.map((entry, index) => {
                  const fyMatch = selectedFY && (entry.fy === selectedFY || (entry.name && entry.name.startsWith(selectedFY)))
                  const isDimmed = isSelectedFYInWindow && !fyMatch
                  return (
                    <Cell
                      key={`cell-act-${index}`}
                      fill={actualColor}
                      opacity={isDimmed ? 0.35 : 1}
                      cursor="pointer"
                    />
                  )
                })}
                <LabelList
                  dataKey={actualKey}
                  position="top"
                  offset={4}
                  fill="#005e54"
                  fontSize={isHalfYearly ? 7.5 : 8}
                  fontWeight={800}
                  formatter={v => (v !== null && v !== undefined ? formatIndian(v) : '')}
                />
              </Bar>
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {isSelectedFYOutsideWindow && (
        <div className="labor-chart-panel__muted-caption">
          Not tracked for {selectedFY}
        </div>
      )}
    </div>
  )
}
