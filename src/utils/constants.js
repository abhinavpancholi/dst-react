/**
 * DST Dashboard Constants
 */

// ASSUMPTION: highlight mode keeps the full trajectory visible, dimming other FYs to ~35%; toggle to 'filter' for strict filtering
export const FY_MODE = 'highlight' // 'highlight' | 'filter'

// Standard six Financial Years for Pages 2 to 6
export const FY_BUTTONS = [
  '2024-25', '2025-26',
  '2026-27', '2027-28',
  '2028-29', '2029-30',
]

// Visual colors matching DST Power BI screenshots
export const CHART_COLORS = {
  target: '#9faee5', // Screenshot lavender
  actual: '#00a896', // Screenshot teal
  single: '#9faee5',
}

// Exact FY Windows per chart as specified in Step 4
export const CHART_FY_WINDOWS = {
  // Page 1 - Overview
  cyber_modules: ['2024-25', '2025-26', '2026-27'],
  ips_filed: ['2022-23', '2023-24', '2024-25', '2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  coe_it_ites: ['2025-26', '2026-27', '2027-28'],
  biotech_trained: ['2022-23', '2023-24', '2024-25', '2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  semiconductor_trained: ['2024-25', '2025-26', '2026-27', '2027-28', '2028-29'],

  // Page 2 - Digital Governance
  roadshows: ['2024-25', '2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  entities_onboarded: ['2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  databases_lake: ['2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  sso_apps: ['2025-26', '2026-27', '2027-28', '2028-29'],
  gigw_apps: ['2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  ai_translation: ['2024-25', '2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],

  // Page 3 - Infrastructure
  data_centers: ['2028-29', '2029-30'],
  parks_commercialized: ['2028-29', '2029-30'],
  cable_landing: ['2028-29', '2029-30'],

  // Page 4 - Connectivity & Cybersecurity
  bharatnet_gp: ['2026-27', '2027-28', '2028-29', '2029-30'],
  network_speed: ['2024-25', '2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  rural_institutions: ['2024-25', '2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  officials_trained: ['2024-25', '2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  advance_workshops: ['2024-25', '2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  officers_conferences: ['2024-25', '2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],

  // Page 5 - Centers of Excellence
  ai_projects: ['2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  upskilled_professionals: ['2024-25', '2025-26', '2026-27'],
  industries_connected: ['2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  startups_enrolled: ['2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  frontend_semiconductor: ['2026-27', '2027-28', '2028-29', '2029-30'],
  whatsapp_delivered: ['2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],

  // Page 6 - Innovation Output
  subdomains_ai: ['2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  models_bioai: ['2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  publications_biotech: ['2025-26', '2026-27', '2027-28'],
  deeptech_capex_opex: ['2025-26', '2026-27', '2027-28', '2028-29'],
  deeptech_rd: ['2025-26', '2026-27'],
  ip_cells: ['2024-25', '2025-26', '2026-27', '2027-28', '2028-29', '2029-30'],
  districts_ip_labs: ['2024-25', '2025-26'],
}
