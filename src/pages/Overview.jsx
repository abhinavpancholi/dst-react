import React, { useMemo } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import TargetActualBar from '../components/charts/TargetActualBar'
import DivergingBar from '../components/charts/DivergingBar'
import useDstStore from '../context/DstStore'
import {
  getCyberTrainingModules,
  getIPsFiled,
  getCoEEstablished,
  getBiotechTrained,
  getSemiconductorTrained,
} from '../utils/aggregations'
import { CHART_FY_WINDOWS } from '../utils/constants'

export default function Overview() {
  const { rawSOF43, rawSOF30_2, rawSOF22_1, rawG19 } = useDstStore()

  // Calculate dynamic count for Top Card 3 from G-19:
  // Actual of the latest FY that has a non-null actual (2025-26 = 7)
  const latestWhatsAppActual = useMemo(() => {
    if (!rawG19) return 7
    const sorted = [...rawG19].sort((a, b) => (a.fy || '').localeCompare(b.fy || ''))
    let lastVal = 7
    for (const r of sorted) {
      if (r.actual_services_whatsapp !== null && r.actual_services_whatsapp !== undefined) {
        lastVal = r.actual_services_whatsapp
      }
    }
    return lastVal
  }, [rawG19])

  // Chart datasets
  const cyberModulesData = useMemo(() => getCyberTrainingModules(rawSOF43), [rawSOF43])
  const ipsFiledData = useMemo(() => getIPsFiled(rawSOF30_2), [rawSOF30_2])
  const coeData = useMemo(() => getCoEEstablished(rawSOF22_1), [rawSOF22_1])
  const biotechData = useMemo(() => getBiotechTrained(rawSOF22_1), [rawSOF22_1])
  const semiTrainedData = useMemo(() => getSemiconductorTrained(rawSOF22_1), [rawSOF22_1])

  return (
    <DashboardLayout>
      {/* Three Highlight Cards Across Top */}
      <div className="dst-highlight-cards">
        <div className="dst-highlight-card">
          <span>
            Over <strong>3.8K</strong> Government Officials, Professionals and Students Trained in Cybersecurity, Semiconductors, Biotech, and Emerging Technologies
          </span>
        </div>

        <div className="dst-highlight-card">
          <span>
            <strong>10</strong> Strategic Digital Infrastructure Assets Initiated, Including Data Centers, IT/ITeS Parks, and Cable Landing Stations
          </span>
        </div>

        <div className="dst-highlight-card">
          <span>
            <strong>{latestWhatsAppActual}</strong> Government Provided Citizen Centric Services Where Certificates are being Delivered via WhatsApp
          </span>
        </div>
      </div>

      {/* Main Section Card: "On-Track KPIs" holding five charts */}
      <div className="dst-section-card" style={{ flex: 1, minHeight: 0 }}>
        <div className="dst-section-header">On-Track KPIs</div>

        {/* Row 1: 3 charts */}
        <div style={{ flex: '1 1 0', display: 'flex', gap: 10, minHeight: 0 }}>
          <div style={{ flex: 1, minWidth: 0, display: 'flex' }}>
            <TargetActualBar
              data={cyberModulesData}
              title="No of Cyber Security Training Modules Developed"
              windowFYs={CHART_FY_WINDOWS.cyber_modules}
            />
          </div>
          <div style={{ flex: 1.4, minWidth: 0, display: 'flex' }}>
            <TargetActualBar
              data={ipsFiledData}
              title="No of IPs Filed"
              windowFYs={CHART_FY_WINDOWS.ips_filed}
            />
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex' }}>
            <TargetActualBar
              data={coeData}
              title="No of Center of Excellence (CoE) Established under IT/ITeS Policy"
              windowFYs={CHART_FY_WINDOWS.coe_it_ites}
            />
          </div>
        </div>

        {/* Row 2: 2 charts */}
        <div style={{ flex: '1 1 0', display: 'flex', gap: 10, minHeight: 0 }}>
          <div style={{ flex: 1.1, minWidth: 0, display: 'flex' }}>
            <DivergingBar
              data={biotechData}
              title="No of Persons Trained through Biotech Sector Collaborations"
              windowFYs={CHART_FY_WINDOWS.biotech_trained}
            />
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex' }}>
            <TargetActualBar
              data={semiTrainedData}
              title="No of Persons Trained in Semiconductors, Displays & Electronics Manufacturing"
              windowFYs={CHART_FY_WINDOWS.semiconductor_trained}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
