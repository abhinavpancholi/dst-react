import React, { useMemo } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import TargetActualBar from '../components/charts/TargetActualBar'
import TargetActualLine from '../components/charts/TargetActualLine'
import useDstStore from '../context/DstStore'
import {
  getAIProjects,
  getUpskilledProfessionals,
  getIndustriesAI,
  getStartupsAI,
  getFrontEndSemiconductor,
  getWhatsAppServices,
} from '../utils/aggregations'
import { CHART_FY_WINDOWS } from '../utils/constants'

export default function CentersOfExcellence() {
  const { rawSOF22_1, rawSOF22_2, rawG19, selectedFY } = useDstStore()

  // Section 1 Data
  const aiProjectsData = useMemo(() => getAIProjects(rawSOF22_1), [rawSOF22_1])
  const upskilledData = useMemo(() => getUpskilledProfessionals(rawSOF22_2), [rawSOF22_2])

  // Section 2 Data
  const industriesAIData = useMemo(() => getIndustriesAI(rawSOF22_1), [rawSOF22_1])
  const startupsAIData = useMemo(() => getStartupsAI(rawSOF22_1), [rawSOF22_1])
  const semiTraineesData = useMemo(() => getFrontEndSemiconductor(rawSOF22_1), [rawSOF22_1])
  const whatsappData = useMemo(() => getWhatsAppServices(rawG19), [rawG19])

  return (
    <DashboardLayout>
      {/* Section 1: Centers of Excellence - Establishment & Scale */}
      <div className="dst-section-card" style={{ flex: '1 1 0', minHeight: 0 }}>
        <div className="dst-section-header">Centers of Excellence - Establishment &amp; Scale</div>
        <div style={{ display: 'flex', gap: 10, flex: 1, minHeight: 0 }}>
          <div style={{ flex: 1, minWidth: 0, display: 'flex' }}>
            <TargetActualLine
              data={aiProjectsData}
              title="No of AI Based Projects to be Deployed"
              windowFYs={CHART_FY_WINDOWS.ai_projects}
            />
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex' }}>
            <TargetActualLine
              data={upskilledData}
              title="No of Working Professionals and Students Upskilled as part of IT/ITeS Policy"
              windowFYs={CHART_FY_WINDOWS.upskilled_professionals}
            />
          </div>
        </div>
      </div>

      {/* Section 2: Upskilling, Industry Linkages & Deployment */}
      <div className="dst-section-card" style={{ flex: '1.2 1 0', minHeight: 0 }}>
        <div className="dst-section-header">Upskilling, Industry Linkages &amp; Deployment</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, flex: 1, minHeight: 0 }}>
          <div style={{ display: 'flex', minWidth: 0 }}>
            <TargetActualBar
              data={industriesAIData}
              title="No of Industries Connected with AI-CoE (with 90% SME)"
              windowFYs={CHART_FY_WINDOWS.industries_connected}
            />
          </div>
          <div style={{ display: 'flex', minWidth: 0 }}>
            <TargetActualBar
              data={startupsAIData}
              title="No of Startups enrolled in AI-COE"
              windowFYs={CHART_FY_WINDOWS.startups_enrolled}
            />
          </div>
          <div style={{ display: 'flex', minWidth: 0 }}>
            <TargetActualLine
              data={semiTraineesData}
              title="No of Trainees Trained for Front-End Semiconductor Processes (IITGN-Tata-MeitY)"
              windowFYs={CHART_FY_WINDOWS.frontend_semiconductor}
            />
          </div>
          <div style={{ display: 'flex', minWidth: 0 }}>
            <TargetActualLine
              data={whatsappData}
              title="No of Government Provided Citizen Centric Services where Certificates are Delivered via WhatsApp"
              isSmooth={true}
              windowFYs={CHART_FY_WINDOWS.whatsapp_delivered}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
