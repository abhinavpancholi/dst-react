/**
 * DST Dashboard Aggregations & Data Selectors
 * Ground truth transformation layer matching Step 4 verified specifications.
 */
import { CHART_FY_WINDOWS } from './constants'

/** Filter an array of items by the chart's configured FY window */
function filterWindow(items, windowKey) {
  const allowed = CHART_FY_WINDOWS[windowKey]
  if (!allowed || !Array.isArray(allowed)) return items
  return items.filter(item => allowed.includes(item.name || item.fy))
}

// -------------------------------------------------------------
// PAGE 1: OVERVIEW
// -------------------------------------------------------------

export function getCyberTrainingModules(rawSOF43) {
  if (!rawSOF43) return []
  const items = rawSOF43.map(r => ({
    name: r.fy,
    target: r.target_training_modules,
    actual: r.actual_training_modules,
  }))
  return filterWindow(items, 'cyber_modules')
}

// Sum of quarterly patents filed in SOF-30_2 (only Q4 populated in workbook)
export function getIPsFiled(rawSOF30_2) {
  if (!rawSOF30_2) return []
  const byFY = {}
  for (const r of rawSOF30_2) {
    const fy = r.fy
    if (!byFY[fy]) byFY[fy] = { target: null, actual: null }
    if (r.target_patents_filed !== null && r.target_patents_filed !== undefined) {
      byFY[fy].target = (byFY[fy].target || 0) + Number(r.target_patents_filed)
    }
    if (r.actual_patents_filed !== null && r.actual_patents_filed !== undefined) {
      byFY[fy].actual = (byFY[fy].actual || 0) + Number(r.actual_patents_filed)
    }
  }
  const items = Object.keys(byFY).sort().map(fy => ({
    name: fy,
    target: byFY[fy].target,
    actual: byFY[fy].actual,
  }))
  return filterWindow(items, 'ips_filed')
}

export function getCoEEstablished(rawSOF22_1) {
  if (!rawSOF22_1) return []
  const items = rawSOF22_1.map(r => ({
    name: r.fy,
    target: r.target_coe_established,
    actual: r.actual_coe_established,
  }))
  return filterWindow(items, 'coe_it_ites')
}

export function getBiotechTrained(rawSOF22_1) {
  if (!rawSOF22_1) return []
  const items = rawSOF22_1.map(r => ({
    name: r.fy,
    target: r.target_biotech_trained,
    actual: r.actual_biotech_trained,
  }))
  return filterWindow(items, 'biotech_trained')
}

export function getSemiconductorTrained(rawSOF22_1) {
  if (!rawSOF22_1) return []
  const items = rawSOF22_1.map(r => ({
    name: r.fy,
    target: r.target_semiconductor_trained,
    actual: r.actual_semiconductor_trained,
  }))
  return filterWindow(items, 'semiconductor_trained')
}

// -------------------------------------------------------------
// MILESTONE TRACKERS (PAGES 2 & 3)
// -------------------------------------------------------------

/**
 * Evaluates milestone steps based on first 'yes' quarter.
 * Step is done if its first 'yes' FY <= selectedFY (or if selectedFY is null, if completed in data).
 */
export function getMilestoneTracker(rawRows, stepDefinitions, selectedFY = null) {
  if (!rawRows || !stepDefinitions) return []

  // Sort rows chronologically by fy and quarter
  const sorted = [...rawRows].sort((a, b) => {
    const fyComp = (a.fy || '').localeCompare(b.fy || '')
    if (fyComp !== 0) return fyComp
    return (a.quarter || '').localeCompare(b.quarter || '')
  })

  return stepDefinitions.map(step => {
    // Find the first quarter where status = 'yes'
    let firstYes = null
    for (const r of sorted) {
      if (r[step.key] === 'yes') {
        firstYes = { fy: r.fy, quarter: r.quarter }
        break
      }
    }

    if (firstYes) {
      // If selectedFY is specified, compare firstYes.fy <= selectedFY
      const isDone = selectedFY ? (firstYes.fy <= selectedFY) : true
      return {
        label: step.label,
        status: isDone ? 'done' : 'pending',
        quarterLabel: isDone ? `${firstYes.fy} ${firstYes.quarter}` : null,
      }
    }

    return {
      label: step.label,
      status: 'pending',
      quarterLabel: null,
    }
  })
}

// -------------------------------------------------------------
// PAGE 2: DIGITAL GOVERNANCE & SERVICES
// -------------------------------------------------------------

export function getRoadshows(rawSOF39) {
  if (!rawSOF39) return []
  // SOF-39 is charted per half-year (H1, H2), not summed
  const items = rawSOF39.map(r => ({
    name: `${r.fy} ${r.half_year}`,
    fy: r.fy,
    halfYear: r.half_year,
    target: r.target_roadshows,
    actual: r.actual_roadshows,
  }))
  const allowed = CHART_FY_WINDOWS.roadshows
  return items.filter(i => allowed.includes(i.fy))
}

export function getEntitiesOnboarded(rawG18_2) {
  if (!rawG18_2) return []
  const items = rawG18_2.map(r => ({
    name: r.fy,
    target: r.target_entities_onboarded,
    actual: r.actual_entities_onboarded,
  }))
  return filterWindow(items, 'entities_onboarded')
}

export function getDatabasesIntegrated(rawG12) {
  if (!rawG12) return []
  const items = rawG12.map(r => ({
    name: r.fy,
    target: r.target_databases_integrated,
    actual: r.actual_databases_integrated,
  }))
  return filterWindow(items, 'databases_lake')
}

export function getSSOApplications(rawG13) {
  if (!rawG13) return []
  const items = rawG13.map(r => ({
    name: r.fy,
    target: r.target_sso_integrated,
    actual: r.actual_sso_integrated,
  }))
  return filterWindow(items, 'sso_apps')
}

export function getGIGWWebsites(rawG10) {
  if (!rawG10) return []
  const items = rawG10.map(r => ({
    name: r.fy,
    target: r.target_gigw_standardized,
    actual: r.actual_gigw_standardized,
  }))
  return filterWindow(items, 'gigw_apps')
}

export function getAITranslation(rawG11) {
  if (!rawG11) return []
  const items = rawG11.map(r => ({
    name: r.fy,
    target: r.target_translation_solution,
    actual: r.actual_translation_solution,
  }))
  return filterWindow(items, 'ai_translation')
}

// -------------------------------------------------------------
// PAGE 3: INFRASTRUCTURE
// -------------------------------------------------------------

export function getDataCenters(rawSOF14) {
  if (!rawSOF14) return []
  const items = rawSOF14.map(r => ({
    name: r.fy,
    target: r.target_datacenters,
    actual: r.actual_datacenters,
  }))
  return filterWindow(items, 'data_centers')
}

export function getParksCommercialized(rawSOF14) {
  if (!rawSOF14) return []
  const items = rawSOF14.map(r => ({
    name: r.fy,
    target: r.target_parks_commercialized,
    actual: r.actual_parks_commercialized,
  }))
  return filterWindow(items, 'parks_commercialized')
}

export function getCableLandingStations(rawSOF14) {
  if (!rawSOF14) return []
  const items = rawSOF14.map(r => ({
    name: r.fy,
    target: r.target_cable_landing_stations,
    actual: r.actual_cable_landing_stations,
  }))
  return filterWindow(items, 'cable_landing')
}

// -------------------------------------------------------------
// PAGE 4: CONNECTIVITY & CYBERSECURITY
// -------------------------------------------------------------

// Rollup SOF-14_2: Connected GP = SUM across districts
export function getBharatnetGP(rawSOF14_2) {
  if (!rawSOF14_2) return []
  const byFY = {}
  for (const r of rawSOF14_2) {
    const fy = r.fy
    if (!byFY[fy]) byFY[fy] = { target: null, actual: null }
    if (r.target_connected_gp !== null && r.target_connected_gp !== undefined) {
      byFY[fy].target = (byFY[fy].target || 0) + Number(r.target_connected_gp)
    }
    if (r.actual_connected_gp !== null && r.actual_connected_gp !== undefined) {
      byFY[fy].actual = (byFY[fy].actual || 0) + Number(r.actual_connected_gp)
    }
  }
  const items = Object.keys(byFY).sort().map(fy => ({
    name: fy,
    target: byFY[fy].target,
    actual: byFY[fy].actual,
  }))
  return filterWindow(items, 'bharatnet_gp')
}

// ASSUMPTION: speed = district mean
export function getNetworkSpeed(rawSOF14_2) {
  if (!rawSOF14_2) return []
  const byFY = {}
  for (const r of rawSOF14_2) {
    const fy = r.fy
    if (!byFY[fy]) byFY[fy] = { targetVals: [], actualVals: [] }
    if (r.target_network_speed_mbps !== null && r.target_network_speed_mbps !== undefined) {
      byFY[fy].targetVals.push(Number(r.target_network_speed_mbps))
    }
    if (r.actual_network_speed_mbps !== null && r.actual_network_speed_mbps !== undefined) {
      byFY[fy].actualVals.push(Number(r.actual_network_speed_mbps))
    }
  }
  const items = Object.keys(byFY).sort().map(fy => {
    const tList = byFY[fy].targetVals
    const aList = byFY[fy].actualVals
    return {
      name: fy,
      target: tList.length ? Math.round(tList.reduce((s, v) => s + v, 0) / tList.length) : null,
      actual: aList.length ? Math.round(aList.reduce((s, v) => s + v, 0) / aList.length) : null,
    }
  })
  return filterWindow(items, 'network_speed')
}

// Rollup SOF-14_3: Rural public institutions = SUM across districts
export function getRuralInstitutions(rawSOF14_3) {
  if (!rawSOF14_3) return []
  const byFY = {}
  for (const r of rawSOF14_3) {
    const fy = r.fy
    if (!byFY[fy]) byFY[fy] = { target: null, actual: null }
    if (r.target_rural_institutions_connectivity !== null && r.target_rural_institutions_connectivity !== undefined) {
      byFY[fy].target = (byFY[fy].target || 0) + Number(r.target_rural_institutions_connectivity)
    }
    if (r.actual_rural_institutions_connectivity !== null && r.actual_rural_institutions_connectivity !== undefined) {
      byFY[fy].actual = (byFY[fy].actual || 0) + Number(r.actual_rural_institutions_connectivity)
    }
  }
  const items = Object.keys(byFY).sort().map(fy => ({
    name: fy,
    target: byFY[fy].target,
    actual: byFY[fy].actual,
  }))
  return filterWindow(items, 'rural_institutions')
}

export function getOfficialsTrainedCyber(rawSOF43) {
  if (!rawSOF43) return []
  const items = rawSOF43.map(r => ({
    name: r.fy,
    target: r.target_officials_trained,
    actual: r.actual_officials_trained,
  }))
  return filterWindow(items, 'officials_trained')
}

export function getAdvanceCyberWorkshops(rawSOF43) {
  if (!rawSOF43) return []
  const items = rawSOF43.map(r => ({
    name: r.fy,
    target: r.target_advance_workshops,
    actual: r.actual_advance_workshops,
  }))
  return filterWindow(items, 'advance_workshops')
}

export function getOfficersConferences(rawSOF44) {
  if (!rawSOF44) return []
  const items = rawSOF44.map(r => ({
    name: r.fy,
    target: r.target_officers_participated,
    actual: r.actual_officers_participated,
  }))
  return filterWindow(items, 'officers_conferences')
}

// -------------------------------------------------------------
// PAGE 5: CENTERS OF EXCELLENCE & UPSKILLING
// -------------------------------------------------------------

export function getAIProjects(rawSOF22_1) {
  if (!rawSOF22_1) return []
  const items = rawSOF22_1.map(r => ({
    name: r.fy,
    target: r.target_ai_projects_deployed,
    actual: r.actual_ai_projects_deployed,
  }))
  return filterWindow(items, 'ai_projects')
}

// Sum of H1 and H2 for SOF-22_2
export function getUpskilledProfessionals(rawSOF22_2) {
  if (!rawSOF22_2) return []
  const byFY = {}
  for (const r of rawSOF22_2) {
    const fy = r.fy
    if (!byFY[fy]) byFY[fy] = { target: null, actual: null }
    if (r.target_professionals_upskilled !== null && r.target_professionals_upskilled !== undefined) {
      byFY[fy].target = (byFY[fy].target || 0) + Number(r.target_professionals_upskilled)
    }
    if (r.actual_professionals_upskilled !== null && r.actual_professionals_upskilled !== undefined) {
      byFY[fy].actual = (byFY[fy].actual || 0) + Number(r.actual_professionals_upskilled)
    }
  }
  const items = Object.keys(byFY).sort().map(fy => ({
    name: fy,
    target: byFY[fy].target,
    actual: byFY[fy].actual,
  }))
  return filterWindow(items, 'upskilled_professionals')
}

export function getIndustriesAI(rawSOF22_1) {
  if (!rawSOF22_1) return []
  const items = rawSOF22_1.map(r => ({
    name: r.fy,
    target: r.target_industries_connected_ai_coe,
    actual: r.actual_industries_connected_ai_coe,
  }))
  return filterWindow(items, 'industries_connected')
}

export function getStartupsAI(rawSOF22_1) {
  if (!rawSOF22_1) return []
  const items = rawSOF22_1.map(r => ({
    name: r.fy,
    target: r.target_startups_enrolled_ai_coe,
    actual: r.actual_startups_enrolled_ai_coe,
  }))
  return filterWindow(items, 'startups_enrolled')
}

export function getFrontEndSemiconductor(rawSOF22_1) {
  if (!rawSOF22_1) return []
  const items = rawSOF22_1.map(r => ({
    name: r.fy,
    target: r.target_front_end_semiconductor_trainees,
    actual: r.actual_front_end_semiconductor_trainees,
  }))
  return filterWindow(items, 'frontend_semiconductor')
}

export function getWhatsAppServices(rawG19) {
  if (!rawG19) return []
  const items = rawG19.map(r => ({
    name: r.fy,
    target: r.target_services_whatsapp,
    actual: r.actual_services_whatsapp,
  }))
  return filterWindow(items, 'whatsapp_delivered')
}

// -------------------------------------------------------------
// PAGE 6: INNOVATION OUTPUT, IP & DEEP-TECH
// -------------------------------------------------------------

export function getSubdomainsAI(rawSOF14) {
  if (!rawSOF14) return []
  const items = rawSOF14.map(r => ({
    name: r.fy,
    target: r.target_subdomains_ai_rd,
    actual: r.actual_subdomains_ai_rd,
  }))
  return filterWindow(items, 'subdomains_ai')
}

export function getModelsBioAI(rawSOF14) {
  if (!rawSOF14) return []
  const items = rawSOF14.map(r => ({
    name: r.fy,
    target: r.target_bioai_models,
    actual: r.actual_bioai_models,
  }))
  return filterWindow(items, 'models_bioai')
}

export function getPublicationsBioAI(rawSOF14) {
  if (!rawSOF14) return []
  const items = rawSOF14.map(r => ({
    name: r.fy,
    target: r.target_biotech_publications,
    actual: r.actual_biotech_publications,
  }))
  return filterWindow(items, 'publications_biotech')
}

export function getDeepTechCapexOpex(rawSOF42) {
  if (!rawSOF42) return []
  const items = rawSOF42.map(r => ({
    name: r.fy,
    target: r.target_deeptech_capex_opex,
    actual: r.actual_deeptech_capex_opex,
  }))
  return filterWindow(items, 'deeptech_capex_opex')
}

export function getDeepTechRD(rawSOF42) {
  if (!rawSOF42) return []
  const items = rawSOF42.map(r => ({
    name: r.fy,
    target: r.target_deeptech_rd_funding,
    actual: r.actual_deeptech_rd_funding,
  }))
  return filterWindow(items, 'deeptech_rd')
}

export function getIPCells(rawSOF30) {
  if (!rawSOF30) return []
  const items = rawSOF30.map(r => ({
    name: r.fy,
    target: r.target_ip_cells,
    actual: r.actual_ip_cells,
  }))
  return filterWindow(items, 'ip_cells')
}

export function getDistrictsIPLabs(rawSOF30) {
  if (!rawSOF30) return []
  const items = rawSOF30.map(r => ({
    name: r.fy,
    target: r.target_districts_ip_labs,
    actual: r.actual_districts_ip_labs,
  }))
  return filterWindow(items, 'districts_ip_labs')
}
