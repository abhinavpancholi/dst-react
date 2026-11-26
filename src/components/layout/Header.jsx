import React from 'react'

/**
 * DST Dashboard Header
 * Exact same structure and CSS as labor-react Header.
 */
export default function Header() {
  return (
    <header className="tdd-header labor-header">
      {/* Left — Map icon & GRIT Badge */}
      <div className="tdd-header__left labor-header__left">
        <img
          src="/indiamap.png"
          alt="Gujarat Map"
          style={{ height: 50, width: 'auto', borderRadius: 4, objectFit: 'contain' }}
        />
      </div>

      {/* Center — Titles */}
      <div className="tdd-header__title-block labor-header__title-block">
        <div className="tdd-header__title labor-header__title">
          Viksit Rajya Institution For Transformation
        </div>
        <div className="tdd-header__subtitle labor-header__subtitle">
          Department of Science and Technology
        </div>
        {/* <div className="tdd-header__page-subtitle labor-header__page-subtitle">
          Viksit Gujarat Vision @2047
        </div> */}
      </div>

      {/* Right — Profile badge */}
      <div className="tdd-header__profile labor-header__profile">
        <img
          src="/vikistrajyalogo.png"
          alt="Profile"
          style={{ height: 50, width: 'auto', borderRadius: 4, objectFit: 'contain' }}
        />
      </div>
    </header>
  )
}
