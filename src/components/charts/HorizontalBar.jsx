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
      <div style={{ fontWeight: 700, marginBottom: 4 }}>FY {label}</div>
      {payload.map((p, i) => (
        <div key={i} style={{ color: p.color, fontSize: '0.72rem', marginTop: 2 }}>
          {p.name}: <strong>{p.value !== null && p.value !== undefined ? formatIndian(p.value) : '—'}</strong>
        </div>
      ))}
    </div>
  )
}

export default function HorizontalBar({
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

  const handleBarClick = (entry) => {
    if (entry?.name || entry?.fy) setFY(entry.name || entry.fy)
  }

  const hasActuals = data.some(d => d[actualKey] !== null && d[actualKey] !== undefined)

  return (
    <div className="labor-chart-panel">
      <div className="labor-chart-panel__title"><span>{title}</span></div>

      {/* Legend */}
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
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 10, right: 36, bottom: 4, left: 16 }}
          >
            <XAxis
              type="number"
              hide
              domain={[0, (dataMax) => (dataMax > 0 ? Math.ceil(dataMax * 1.25) : 10)]}
            />
            <YAxis
              dataKey="name"
              type="category"
              tick={(props) => {
                const { x, y, payload } = props
                const val = payload.value
                const isSelected = selectedFY && val === selectedFY
                return (
                  <g transform={`translate(${x},${y})`}>
                    <text
                      x={-6}
                      y={3}
                      textAnchor="end"
                      fill={isSelected ? '#0f172a' : '#475569'}
                      fontSize={8.5}
                      fontWeight={isSelected ? 800 : 600}
                    >
                      {val}
                    </text>
                  </g>
                )
              }}
              axisLine={false}
              tickLine={false}
              width={54}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f1f5f9' }} />

            <Bar
              dataKey={targetKey}
              name="Target"
              fill={targetColor}
              radius={[0, 3, 3, 0]}
              maxBarSize={hasActuals ? 14 : 20}
              onClick={handleBarClick}
            >
              {data.map((entry, index) => {
                const isSelected = selectedFY && (entry.name || entry.fy) === selectedFY
                const isDimmed = isSelectedFYInWindow && !isSelected
                return (
                  <Cell
                    key={`hcell-t-${index}`}
                    fill={targetColor}
                    opacity={isDimmed ? 0.35 : 1}
                    cursor="pointer"
                  />
                )
              })}
              <LabelList
                dataKey={targetKey}
                position="right"
                offset={6}
                fill="#334155"
                fontSize={8}
                fontWeight={700}
                formatter={v => (v !== null && v !== undefined ? formatIndian(v) : '')}
              />
            </Bar>

            {hasActuals && (
              <Bar
                dataKey={actualKey}
                name="Actual"
                fill={actualColor}
                radius={[0, 3, 3, 0]}
                maxBarSize={14}
                onClick={handleBarClick}
              >
                {data.map((entry, index) => {
                  const isSelected = selectedFY && (entry.name || entry.fy) === selectedFY
                  const isDimmed = isSelectedFYInWindow && !isSelected
                  return (
                    <Cell
                      key={`hcell-a-${index}`}
                      fill={actualColor}
                      opacity={isDimmed ? 0.35 : 1}
                      cursor="pointer"
                    />
                  )
                })}
                <LabelList
                  dataKey={actualKey}
                  position="right"
                  offset={6}
                  fill="#005e54"
                  fontSize={8}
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
