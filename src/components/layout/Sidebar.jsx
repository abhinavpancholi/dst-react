import React from 'react'
import { NavLink } from 'react-router-dom'
import { Target, ListChecks, BarChart3, X } from 'lucide-react'
import useDstStore from '../../context/DstStore'
import { FY_BUTTONS } from '../../utils/constants'

const NAV_ITEMS = [
  // { to: '/summary', label: 'Summary' },
  { to: '/overview', label: 'Overview' },
  { to: '/digital-governance', label: 'Digital Governance, Platforms & Citizen Services' },
  { to: '/infrastructure', label: 'Core Digital & Physical Infrastructure' },
  { to: '/connectivity-cybersecurity', label: 'Connectivity & Cybersecurity Capacity' },
  { to: '/centers-of-excellence', label: 'Centers of Excellence & Upskilling Outcomes' },
  { to: '/innovation-ip-deeptech', label: 'Innovation Output, IP & Deep-Tech Ecosystem' },
]

function FyGrid() {
  const { selectedFY, setFY } = useDstStore()

  return (
    <div className="labor-fy-grid">
      {FY_BUTTONS.map((fy) => (
        <button
          key={fy}
          className={`labor-fy-btn ${selectedFY === fy ? 'labor-fy-btn--active' : ''}`}
          onClick={() => setFY(fy)}
        >
          {fy}
        </button>
      ))}
    </div>
  )
}

function StatCards() {
  return (
    <div className="labor-stat-cards">
      <div className="labor-stat-card labor-stat-card--teal">
        <div className="labor-stat-card__icon labor-stat-card__icon--teal">
          <Target size={16} />
        </div>
        <div>
          <div className="labor-stat-card__label">Interventions</div>
          <div className="labor-stat-card__value">19</div>
        </div>
      </div>

      <div className="labor-stat-card labor-stat-card--blue">
        <div className="labor-stat-card__icon labor-stat-card__icon--blue">
          <ListChecks size={16} />
        </div>
        <div>
          <div className="labor-stat-card__label">Actionable Steps</div>
          <div className="labor-stat-card__value">37</div>
        </div>
      </div>

      <div className="labor-stat-card labor-stat-card--purple">
        <div className="labor-stat-card__icon labor-stat-card__icon--purple">
          <BarChart3 size={16} />
        </div>
        <div>
          <div className="labor-stat-card__label">KPIs</div>
          <div className="labor-stat-card__value">42</div>
        </div>
      </div>
    </div>
  )
}

export default function Sidebar() {
  const { selectedFY, setFY } = useDstStore()

  return (
    <aside className="labor-sidebar">
      <div className="labor-sidebar__top">
        <FyGrid />
        <StatCards />
      </div>

      <nav className="labor-sidebar__nav">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `labor-nav-item ${isActive ? 'labor-nav-item--active' : ''}`
            }
          >
            <span>{item.label}</span>
          </NavLink>
        ))}

        {/* Active Filter Tag shifted below Innovation Output */}
        {selectedFY && (
          <div style={{ marginTop: 8, padding: '0 2px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'rgba(37, 99, 235, 0.25)',
                border: '1px solid rgba(59, 130, 246, 0.45)',
                borderRadius: 'var(--labor-radius-sm)',
                padding: '5px 8px',
                fontSize: '0.64rem',
                color: '#bfdbfe',
                fontWeight: 600,
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
              }}
            >
              <span>Active Filter: <strong style={{ color: '#ffffff' }}>{selectedFY}</strong></span>
              <button
                onClick={() => setFY(selectedFY)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#94a3b8',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  padding: 1,
                }}
                title="Clear filter"
              >
                <X size={12} />
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Bottom — Footer info */}
      <div className="labor-sidebar__bottom tdd-sidebar__bottom">
        <div className="labor-sidebar-footer tdd-sidebar-footer">
          <div className="labor-sidebar-footer__text tdd-sidebar-footer__text">
            The data and references shown are dummy and representative in nature, intended solely for demonstration purposes.
          </div>
        </div>
      </div>
    </aside>
  )
}
