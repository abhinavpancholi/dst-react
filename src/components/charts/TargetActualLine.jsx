import React from 'react'
import {
  ComposedChart, Area, Line, XAxis, YAxis,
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

export default function TargetActualLine({
  data,
  title,
  targetKey = 'target',
  actualKey = 'actual',
  targetColor = CHART_COLORS.target,
  actualColor = CHART_COLORS.actual,
  isSmooth = false,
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

  const handleChartClick = (e) => {
    if (e?.activePayload?.[0]?.payload) {
      const p = e.activePayload[0].payload
      if (p.name || p.fy) setFY(p.name || p.fy)
    }
  }

  const hasActuals = data.some(d => d[actualKey] !== null && d[actualKey] !== undefined)
  const gradId = `grad_${(title || 'line').replace(/[^a-zA-Z0-9]/g, '_')}`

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

      <div style={{ flex: 1, minHeight: 0, cursor: 'pointer' }}>
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 16, right: 16, bottom: 4, left: 16 }}
            onClick={handleChartClick}
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={targetColor} stopOpacity={0.25} />
                <stop offset="95%" stopColor={targetColor} stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="name"
              tick={(props) => {
                const { x, y, payload } = props
                const val = payload.value
                const isSelected = selectedFY && val === selectedFY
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
              height={22}
            />
            <YAxis hide domain={[0, (dataMax) => (dataMax > 0 ? Math.ceil(dataMax * 1.18) : 10)]} />
            <Tooltip content={<CustomTooltip />} />

            {/* Target Area + Line */}
            <Area
              type={isSmooth ? 'monotone' : 'linear'}
              dataKey={targetKey}
              name="Target"
              stroke={targetColor}
              strokeWidth={2}
              fill={`url(#${gradId})`}
              dot={(props) => {
                if (props.value === null || props.value === undefined) return null
                const isSelected = selectedFY && (props.payload?.name || props.payload?.fy) === selectedFY
                const isDimmed = isSelectedFYInWindow && !isSelected
                return (
                  <circle
                    key={`tdot-${props.index}`}
                    cx={props.cx}
                    cy={props.cy}
                    r={isSelected ? 5 : 3.5}
                    fill={isSelected ? '#2563eb' : targetColor}
                    stroke={isSelected ? '#ffffff' : 'none'}
                    strokeWidth={isSelected ? 2 : 0}
                    opacity={isDimmed ? 0.35 : 1}
                  />
                )
              }}
              activeDot={{ r: 5 }}
              connectNulls={false}
            >
              <LabelList
                dataKey={targetKey}
                position="top"
                offset={6}
                fill="#475569"
                fontSize={8}
                fontWeight={700}
                formatter={v => (v !== null && v !== undefined ? formatIndian(v) : '')}
              />
            </Area>

            {/* Actual Line (solid markers) */}
            {hasActuals && (
              <Line
                type={isSmooth ? 'monotone' : 'linear'}
                dataKey={actualKey}
                name="Actual"
                stroke={actualColor}
                strokeWidth={2}
                dot={(props) => {
                  if (props.value === null || props.value === undefined) return null
                  const isSelected = selectedFY && (props.payload?.name || props.payload?.fy) === selectedFY
                  const isDimmed = isSelectedFYInWindow && !isSelected
                  return (
                    <circle
                      key={`adot-${props.index}`}
                      cx={props.cx}
                      cy={props.cy}
                      r={isSelected ? 5.5 : 4}
                      fill={actualColor}
                      stroke="#ffffff"
                      strokeWidth={1.5}
                      opacity={isDimmed ? 0.35 : 1}
                    />
                  )
                }}
                activeDot={{ r: 5.5 }}
                connectNulls={false}
              >
                <LabelList
                  dataKey={actualKey}
                  position="bottom"
                  offset={6}
                  fill="#005e54"
                  fontSize={8}
                  fontWeight={800}
                  formatter={v => (v !== null && v !== undefined ? formatIndian(v) : '')}
                />
              </Line>
            )}
          </ComposedChart>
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
