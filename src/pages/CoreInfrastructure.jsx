import React, { useMemo } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import MilestoneTracker from '../components/charts/MilestoneTracker'
import TargetActualBar from '../components/charts/TargetActualBar'
import HorizontalBar from '../components/charts/HorizontalBar'
import LollipopBar from '../components/charts/LollipopBar'
import useDstStore from '../context/DstStore'
import {
  getMilestoneTracker,
  getDataCenters,
  getParksCommercialized,
  getCableLandingStations,
} from '../utils/aggregations'
import { CHART_FY_WINDOWS } from '../utils/constants'

export default function CoreInfrastructure() {
  const { rawG01, rawSOF14, selectedFY } = useDstStore()

  // Full-width tracker: 6 steps
  const datacenterSteps = useMemo(() => [
    { key: 'land_acquisition', label: 'Land Acquisition for Greenfield Data Center' },
    { key: 'hiring_pmc', label: 'Hiring PMC for Project and DPR Finalization' },
    { key: 'si_onboarding_civil', label: 'SI Onboarding for CIVIL and Non IT' },
    { key: 'civil_construction_70pct', label: 'Civil Construction Initiated and 70 % Completion of Civil work' },
    { key: 'si_onbarding_it', label: 'SI Onbarding for IT Part' },
    { key: 'project_go_live', label: 'Project GO Live' },
  ], [])
  const datacenterTracker = useMemo(() => getMilestoneTracker(rawG01, datacenterSteps, selectedFY), [rawG01, datacenterSteps, selectedFY])

  const datacentersData = useMemo(() => getDataCenters(rawSOF14), [rawSOF14])
  const parksData = useMemo(() => getParksCommercialized(rawSOF14), [rawSOF14])
  const cableLandingData = useMemo(() => getCableLandingStations(rawSOF14), [rawSOF14])

  return (
    <DashboardLayout>
      {/* Full-width Milestone Tracker atop */}
      <div style={{ flexShrink: 0 }}>
        <MilestoneTracker
          title="Construction of Tier IV Greenfield Datacenter (Target FY: 2029-30)"
          steps={datacenterTracker}
          numCols={6}
        />
      </div>

      {/* Main Grid: Left Big Card (Data Centers), Right 2 Cards (Parks Lollipop + Cable Landing Horizontal) */}
      <div style={{ display: 'flex', gap: 10, flex: 1, minHeight: 0 }}>
        {/* Left: No of Data Centers Created */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex' }}>
          <TargetActualBar
            data={datacentersData}
            title="No of Data Centers Created Under IT/ITeS Policy 2022-27"
            showTargetOnly={true}
            windowFYs={CHART_FY_WINDOWS.data_centers}
          />
        </div>

        {/* Right: Stacked Parks & Cable Landing */}
        <div style={{ flex: 1.1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
            <LollipopBar
              data={parksData}
              title="No of IT/ITeS Park Commercialized/Operationalized"
              windowFYs={CHART_FY_WINDOWS.parks_commercialized}
            />
          </div>
          <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
            <HorizontalBar
              data={cableLandingData}
              title="No of Cable Landing Stations Developed Under IT/ITeS Policy 2022-27"
              showTargetOnly={true}
              windowFYs={CHART_FY_WINDOWS.cable_landing}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
