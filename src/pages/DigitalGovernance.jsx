import React, { useMemo } from 'react'
import DashboardLayout from '../components/layout/DashboardLayout'
import MilestoneTracker from '../components/charts/MilestoneTracker'
import TargetActualBar from '../components/charts/TargetActualBar'
import TargetActualLine from '../components/charts/TargetActualLine'
import DivergingBar from '../components/charts/DivergingBar'
import useDstStore from '../context/DstStore'
import {
  getMilestoneTracker,
  getRoadshows,
  getEntitiesOnboarded,
  getDatabasesIntegrated,
  getSSOApplications,
  getGIGWWebsites,
  getAITranslation,
} from '../utils/aggregations'
import { CHART_FY_WINDOWS } from '../utils/constants'

export default function DigitalGovernance() {
  const {
    rawG02, rawG14, rawG18, rawSOF39, rawG18_2,
    rawG12, rawG13, rawG10, rawG11, selectedFY
  } = useDstStore()

  // Trackers for Policy & Framework
  const dataGovSteps = useMemo(() => [
    { key: 'policy_draft_prepared', label: 'Data Governance Policy Draft Prepared' },
    { key: 'stakeholder_consultation', label: 'Stakeholder Consultation' },
    { key: 'policy_approval', label: 'Data Governance Policy Approval' },
  ], [])
  const dataGovTracker = useMemo(() => getMilestoneTracker(rawG02, dataGovSteps, selectedFY), [rawG02, dataGovSteps, selectedFY])

  const cyberPolicySteps = useMemo(() => [
    { key: 'policy_draft_prepared', label: 'Cybersecurity Policy Draft Prepared' },
    { key: 'stakeholder_consultation', label: 'Stakeholder Consultation' },
    { key: 'policy_approval', label: 'Cybersecurity Policy Approval' },
  ], [])
  const cyberPolicyTracker = useMemo(() => getMilestoneTracker(rawG14, cyberPolicySteps, selectedFY), [rawG14, cyberPolicySteps, selectedFY])

  const dataSharingSteps = useMemo(() => [
    { key: 'data_sharing_draft_prepared', label: 'Data Sharing Guidelines Draft Prepared' },
    { key: 'data_sharing_consultation', label: 'Stakeholder Consultation' },
    { key: 'data_sharing_approval', label: 'Data Sharing Guidelines Approval' },
  ], [])
  const dataSharingTracker = useMemo(() => getMilestoneTracker(rawG18, dataSharingSteps, selectedFY), [rawG18, dataSharingSteps, selectedFY])

  // Centralized Dataset Platform Tracker
  // CONFLICT: workbook's own "Target of Centralized Dataset Platform" flag is in 2025-26 Q4 but the screenshot title says 2026-27. DEFAULT: use the screenshot text "2026-27"
  const datasetPlatformSteps = useMemo(() => [
    { key: 'dataset_platform_framework_design', label: 'Framework Design' },
    { key: 'dataset_platform_procurement_tools', label: 'Procurement of Tools and Services Required' },
    { key: 'dataset_platform_launch', label: 'Platform Launch' },
  ], [])
  const datasetPlatformTracker = useMemo(() => getMilestoneTracker(rawG18, datasetPlatformSteps, selectedFY), [rawG18, datasetPlatformSteps, selectedFY])

  // Other chart datasets
  const roadshowsData = useMemo(() => getRoadshows(rawSOF39), [rawSOF39])
  const entitiesData = useMemo(() => getEntitiesOnboarded(rawG18_2), [rawG18_2])
  const databasesData = useMemo(() => getDatabasesIntegrated(rawG12), [rawG12])
  const ssoData = useMemo(() => getSSOApplications(rawG13), [rawG13])
  const gigwData = useMemo(() => getGIGWWebsites(rawG10), [rawG10])
  const translationData = useMemo(() => getAITranslation(rawG11), [rawG11])

  return (
    <DashboardLayout>
      {/* Top Half: Policy & Framework (Left column) and Data Platforms (Right column) */}
      <div style={{ display: 'flex', gap: 10, flex: '1.45 1 0', minHeight: 0 }}>
        {/* Left Column: Policy & Framework (3 vertically stacked milestone trackers) */}
        <div className="dst-section-card" style={{ flex: '0 0 35%', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div className="dst-section-header">Policy &amp; Framework</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, justifyContent: 'space-between' }}>
            <MilestoneTracker
              title="Formulation of Data Governance Policy (Target FY: 2026-27)"
              steps={dataGovTracker}
              numCols={3}
            />
            <MilestoneTracker
              title="Formulation of Cybersecurity Policy (Target FY: 2026-27)"
              steps={cyberPolicyTracker}
              numCols={3}
            />
            <MilestoneTracker
              title="Develop Standardized Data Sharing Guidelines (Target FY: 2025-26)"
              steps={dataSharingTracker}
              numCols={3}
            />
          </div>
        </div>

        {/* Right Column: Data Platforms, Integration & Ecosystem Enablement */}
        <div className="dst-section-card" style={{ flex: '1 1 0', minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div className="dst-section-header">Data Platforms, Integration &amp; Ecosystem Enablement</div>

          {/* Row 1: Centralized Dataset Platform Tracker (Left) + Entities Onboarded (Right) */}
          <div style={{ display: 'flex', gap: 8, flex: '1 1 0', minHeight: 0 }}>
            <div style={{ flex: 1.25, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
              <MilestoneTracker
                title="Develop Centralized Dataset Platform (Target FY: 2026-27)"
                steps={datasetPlatformTracker}
                numCols={3}
              />
            </div>
            <div style={{ flex: 1, minWidth: 0, display: 'flex' }}>
              <TargetActualBar
                data={entitiesData}
                title="Govt/Private Entities Onboarded on Centralized Dataset Platform"
                showTargetOnly={true}
                windowFYs={CHART_FY_WINDOWS.entities_onboarded}
              />
            </div>
          </div>

          {/* Row 2: Roadshows Organized (Wide Left) + Databases Integrated (Right) */}
          <div style={{ display: 'flex', gap: 8, flex: '1.25 1 0', minHeight: 0 }}>
            <div style={{ flex: 1.5, minWidth: 0, display: 'flex' }}>
              <TargetActualBar
                data={roadshowsData}
                title="No of Roadshows/Roundtables Organized to Promote Gujarat IT/ITeS and GCC policy"
                isHalfYearly={true}
                windowFYs={CHART_FY_WINDOWS.roadshows}
              />
            </div>
            <div style={{ flex: 1, minWidth: 0, display: 'flex' }}>
              <TargetActualLine
                data={databasesData}
                title="No of Databases of Departments Integrated with Centralized Data Lake"
                windowFYs={CHART_FY_WINDOWS.databases_lake}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Half: Citizen Services, UX & Standardization (3 charts in a row) */}
      <div className="dst-section-card" style={{ flex: '1 1 0', minHeight: 0 }}>
        <div className="dst-section-header">Citizen Services, UX &amp; Standardization</div>
        <div style={{ display: 'flex', gap: 10, flex: 1, minHeight: 0 }}>
          <div style={{ flex: 1, minWidth: 0, display: 'flex' }}>
            <TargetActualBar
              data={ssoData}
              title="No of Applications Integrated with SSO Login"
              windowFYs={CHART_FY_WINDOWS.sso_apps}
            />
          </div>
          <div style={{ flex: 1, minWidth: 0, display: 'flex' }}>
            <TargetActualLine
              data={gigwData}
              title="No of Websites/Applications to be Standardized as per GIGW 3.0"
              isSmooth={true}
              windowFYs={CHART_FY_WINDOWS.gigw_apps}
            />
          </div>
          <div style={{ flex: 1.1, minWidth: 0, display: 'flex' }}>
            <DivergingBar
              data={translationData}
              title="No of Web Portals/Website/Applications Integrated with AI Based Translation Solution"
              windowFYs={CHART_FY_WINDOWS.ai_translation}
            />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
