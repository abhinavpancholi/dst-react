import React, { useMemo } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import TargetActualBar from '../components/charts/TargetActualBar'
import TargetActualLine from '../components/charts/TargetActualLine'
import useDstStore from '../context/DstStore'
import {
  getBharatnetGP,
  getNetworkSpeed,
  getRuralInstitutions,
  getOfficialsTrainedCyber,
  getAdvanceCyberWorkshops,
  getOfficersConferences,
} from '../utils/aggregations'
import { CHART_FY_WINDOWS } from '../utils/constants'

export default function ConnectivityCybersecurity() {
  const { rawSOF14_2, rawSOF14_3, rawSOF43, rawSOF44, selectedFY } = useDstStore()

  // Left Section Data (Connectivity)
  const bharatnetData = useMemo(() => getBharatnetGP(rawSOF14_2), [rawSOF14_2])
  const networkSpeedData = useMemo(() => getNetworkSpeed(rawSOF14_2), [rawSOF14_2])
  const ruralInstData = useMemo(() => getRuralInstitutions(rawSOF14_3), [rawSOF14_3])

  // Right Section Data (Cybersecurity)
  const officialsTrainedData = useMemo(() => getOfficialsTrainedCyber(rawSOF43), [rawSOF43])
  const advanceWorkshopsData = useMemo(() => getAdvanceCyberWorkshops(rawSOF43), [rawSOF43])
  const officersConfData = useMemo(() => getOfficersConferences(rawSOF44), [rawSOF44])

  return (
    <DashboardLayout>
      {/* Split layout: Left Section vs Right Section */}
      <div style={{ display: 'flex', gap: 10, flex: 1, minHeight: 0 }}>
        {/* Left Section: Connectivity & Digital Reach */}
        <div className="dst-section-card" style={{ flex: 1, minWidth: 0 }}>
          <div className="dst-section-header">Connectivity &amp; Digital Reach</div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
            <TargetActualLine
              data={bharatnetData}
              title="No of Connected Gram Panchayat via Amended Bharatnet Program Phase 3"
              isSmooth={true}
              windowFYs={CHART_FY_WINDOWS.bharatnet_gp}
            />
          </div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
            <TargetActualBar
              data={networkSpeedData}
              title="Network Speed per Gram Panchayat (Mbps)"
              windowFYs={CHART_FY_WINDOWS.network_speed}
            />
          </div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
            <TargetActualBar
              data={ruralInstData}
              title="No of Rural Public Institutions Where Connectivity to be Set Up"
              windowFYs={CHART_FY_WINDOWS.rural_institutions}
            />
          </div>
        </div>

        {/* Right Section: Cybersecurity Capacity Building */}
        <div className="dst-section-card" style={{ flex: 1, minWidth: 0 }}>
          <div className="dst-section-header">Cybersecurity Capacity Building</div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
            <TargetActualLine
              data={officialsTrainedData}
              title="No of Officials Trained in Cyber Security Through Awareness Workshops"
              windowFYs={CHART_FY_WINDOWS.officials_trained}
            />
          </div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
            <TargetActualLine
              data={advanceWorkshopsData}
              title="No of Advance Cyber security Workshops conducted"
              windowFYs={CHART_FY_WINDOWS.advance_workshops}
            />
          </div>

          <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
            <TargetActualBar
              data={officersConfData}
              title="No of Officers Participated in Domestic/International Cybersecurity Conferences & Workshops"
              windowFYs={CHART_FY_WINDOWS.officers_conferences}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
