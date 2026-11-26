import React, { useMemo } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import TargetActualBar from '../components/charts/TargetActualBar'
import TargetActualLine from '../components/charts/TargetActualLine'
import HorizontalBar from '../components/charts/HorizontalBar'
import useDstStore from '../context/DstStore'
import {
  getSubdomainsAI,
  getModelsBioAI,
  getPublicationsBioAI,
  getDeepTechCapexOpex,
  getDeepTechRD,
  getIPCells,
  getDistrictsIPLabs,
} from '../utils/aggregations'
import { CHART_FY_WINDOWS } from '../utils/constants'

export default function InnovationDeepTech() {
  const { rawSOF14, rawSOF42, rawSOF30, selectedFY } = useDstStore()

  // Section 1: COE Linked Innovation Outputs
  const subdomainsData = useMemo(() => getSubdomainsAI(rawSOF14), [rawSOF14])
  const bioaiModelsData = useMemo(() => getModelsBioAI(rawSOF14), [rawSOF14])
  const publicationsData = useMemo(() => getPublicationsBioAI(rawSOF14), [rawSOF14])

  // Section 2: Deep-Tech Ecosystem - Cybersecurity
  const deepTechCapexData = useMemo(() => getDeepTechCapexOpex(rawSOF42), [rawSOF42])
  const deepTechRDData = useMemo(() => getDeepTechRD(rawSOF42), [rawSOF42])

  // Section 3: IP Cells
  const ipCellsData = useMemo(() => getIPCells(rawSOF30), [rawSOF30])
  const districtsIPLabsData = useMemo(() => getDistrictsIPLabs(rawSOF30), [rawSOF30])

  return (
    <DashboardLayout>
      {/* Section 1: COE Linked Innovation Outputs */}
      <div className="dst-section-card" style={{ flex: '1 1 0', minHeight: 0 }}>
        <div className="dst-section-header">COE Linked Innovation Outputs</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, flex: 1, minHeight: 0 }}>
          <div style={{ display: 'flex', minWidth: 0 }}>
            <HorizontalBar
              data={subdomainsData}
              title="No of Sub-Domains Shortlisted for AI-Driven R&D"
              windowFYs={CHART_FY_WINDOWS.subdomains_ai}
            />
          </div>
          <div style={{ display: 'flex', minWidth: 0 }}>
            <TargetActualBar
              data={bioaiModelsData}
              title="No of Models Developed Under BioAI CoE"
              showTargetOnly={true}
              windowFYs={CHART_FY_WINDOWS.models_bioai}
            />
          </div>
          <div style={{ display: 'flex', minWidth: 0 }}>
            <TargetActualBar
              data={publicationsData}
              title="No of Annual Publications of Research Papers Related to AI-Driven Biotech Research"
              showTargetOnly={true}
              windowFYs={CHART_FY_WINDOWS.publications_biotech}
            />
          </div>
        </div>
      </div>

      {/* Section 2: Deep-Tech Ecosystem - Cybersecurity */}
      <div className="dst-section-card" style={{ flex: '1 1 0', minHeight: 0 }}>
        <div className="dst-section-header">Deep-Tech Ecosystem - Cybersecurity</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, flex: 1, minHeight: 0 }}>
          <div style={{ display: 'flex', minWidth: 0 }}>
            <TargetActualBar
              data={deepTechCapexData}
              title="No of Deep Tech Companies Working in the Field of Cybersecurity to be Supported Under IT/ITeS Policy 2022-27 Through CAPEX and OPEX Support"
              showTargetOnly={true}
              windowFYs={CHART_FY_WINDOWS.deeptech_capex_opex}
            />
          </div>
          <div style={{ display: 'flex', minWidth: 0 }}>
            <HorizontalBar
              data={deepTechRDData}
              title="No of Deep Tech Companies Working in the Field of Cybersecurity to be Supported Through R & D Funding"
              showTargetOnly={true}
              windowFYs={CHART_FY_WINDOWS.deeptech_rd}
            />
          </div>
        </div>
      </div>

      {/* Section 3: IP Cells */}
      <div className="dst-section-card" style={{ flex: '1 1 0', minHeight: 0 }}>
        <div className="dst-section-header">IP Cells</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, flex: 1, minHeight: 0 }}>
          <div style={{ display: 'flex', minWidth: 0 }}>
            <TargetActualLine
              data={ipCellsData}
              title="No. of IP Cells to be Established in Various Institutions, Universities"
              windowFYs={CHART_FY_WINDOWS.ip_cells}
            />
          </div>
          <div style={{ display: 'flex', minWidth: 0 }}>
            <TargetActualBar
              data={districtsIPLabsData}
              title="No of Districts in which IP and Innovation Labs Established"
              windowFYs={CHART_FY_WINDOWS.districts_ip_labs}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
