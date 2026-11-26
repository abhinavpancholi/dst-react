"""
Department of Science and Technology (DST) — ETL Script
Reads DST updated Data.xlsx -> 23 canonical per-sheet JSON files + dstConfig.json
"""
import json
import re
import sys
from pathlib import Path
from collections import defaultdict

if sys.stdout.encoding and sys.stdout.encoding.lower() != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

import openpyxl

# --- Paths ---
SCRIPT_DIR = Path(__file__).resolve().parent
ROOT_DIR = SCRIPT_DIR.parent
XLSX_PATH = ROOT_DIR / "DST updated Data.xlsx"
OUT_DIR = ROOT_DIR / "public" / "data"
OUT_DIR.mkdir(parents=True, exist_ok=True)

# FY Regex: 4 digits, hyphen, 2 digits
FY_REGEX = re.compile(r"^\d{4}-\d{2}$")

def write_json(filename, data):
    with open(OUT_DIR / filename, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)

def normalize_status(val):
    if val is None:
        return None
    s = str(val).strip().lower()
    if s == "yes":
        return "yes"
    if s == "no":
        return "no"
    if s in ("", "-", "na", "nil"):
        return None
    return s

def normalize_null_or_number(val):
    if val is None:
        return None
    if isinstance(val, (int, float)):
        return val
    s = str(val).strip().replace("\xa0", "")
    if s in ("", "-", "na", "NA", "Na", "nil", "NIL", "Nil", "None"):
        return None
    try:
        # Check if float or int
        if "." in s:
            f = float(s)
            return int(f) if f.is_integer() else f
        return int(s)
    except ValueError:
        return s

# --- Canonical Sheet Code Mapping ---
# Tab Name in Workbook -> Canonical Code
TAB_TO_CANONICAL = {
    'SOF - 43': 'SOF-43',
    'SOF - 42': 'SOF-42',
    'SOF - 39': 'SOF-39',
    'SOF - 22_1': 'SOF-22_1',
    'SOF - 22_2': 'SOF-22_2',
    'G - 20': 'G-20',
    'G - 19': 'G-19',
    'G - 01': 'G-01',
    'G - 02': 'G-02',
    'G - 11': 'G-11',
    'G - 12': 'G-12',
    'G - 13': 'G-13',
    'G - 10': 'G-10',
    'G - 14': 'G-14',
    'G - 18': 'G-18',
    'G-18_2': 'G-18_2',
    'SOF - 30': 'SOF-30',
    'SOF - 30_2': 'SOF-30_2',
    'SOF- 14': 'SOF-14',
    'SOF- 14 _2': 'SOF-14_2',
    'SOF-14_3': 'SOF-14_3',
    'SOF-44': 'SOF-44',
    'G-16': 'G-16',
}

# --- Position Mappings for Each Sheet ---
# Tuples of (col_index_0_based, field_name, parser_func)
SHEET_COLUMN_SPECS = {
    'SOF - 43': [
        (3, 'fy', str),
        (4, 'target_training_modules', normalize_null_or_number),
        (5, 'actual_training_modules', normalize_null_or_number),
        (6, 'target_officials_trained', normalize_null_or_number),
        (7, 'actual_officials_trained', normalize_null_or_number),
        (8, 'target_advance_workshops', normalize_null_or_number),
        (9, 'actual_advance_workshops', normalize_null_or_number),
    ],
    'SOF - 42': [
        (3, 'fy', str),
        (4, 'target_deeptech_capex_opex', normalize_null_or_number),
        (5, 'actual_deeptech_capex_opex', normalize_null_or_number),
        (6, 'target_deeptech_rd_funding', normalize_null_or_number),
        (7, 'actual_deeptech_rd_funding', normalize_null_or_number),
    ],
    'SOF - 39': [
        (3, 'fy', str),
        (4, 'half_year', str),
        (5, 'target_roadshows', normalize_null_or_number),
        (6, 'actual_roadshows', normalize_null_or_number),
    ],
    'SOF - 22_1': [
        (3, 'fy', str),
        (4, 'target_front_end_semiconductor_trainees', normalize_null_or_number),
        (5, 'actual_front_end_semiconductor_trainees', normalize_null_or_number),
        (6, 'target_semiconductor_trained', normalize_null_or_number),
        (7, 'actual_semiconductor_trained', normalize_null_or_number),
        (8, 'target_biotech_trained', normalize_null_or_number),
        (9, 'actual_biotech_trained', normalize_null_or_number),
        (10, 'target_coe_established', normalize_null_or_number),
        (11, 'actual_coe_established', normalize_null_or_number),
        (12, 'target_industries_connected_ai_coe', normalize_null_or_number),
        (13, 'actual_industries_connected_ai_coe', normalize_null_or_number),
        (14, 'target_ai_projects_deployed', normalize_null_or_number),
        (15, 'actual_ai_projects_deployed', normalize_null_or_number),
        (16, 'target_startups_enrolled_ai_coe', normalize_null_or_number),
        (17, 'actual_startups_enrolled_ai_coe', normalize_null_or_number),
    ],
    'SOF - 22_2': [
        (3, 'fy', str),
        (4, 'half_year', str),
        (5, 'target_professionals_upskilled', normalize_null_or_number),
        (6, 'actual_professionals_upskilled', normalize_null_or_number),
    ],
    'G - 20': [
        (3, 'fy', str),
        (4, 'quarter', str),
        (5, 'target_analytical_platform', normalize_null_or_number),
        (6, 'actual_policy_approval', normalize_status),
        (7, 'actual_scope_infra', normalize_status),
        (8, 'actual_infra_procurement', normalize_status),
        (9, 'actual_commissioning_uat_golive', normalize_status),
    ],
    'G - 19': [
        (3, 'fy', str),
        (4, 'target_services_whatsapp', normalize_null_or_number),
        (5, 'actual_services_whatsapp', normalize_null_or_number),
    ],
    'G - 01': [
        (3, 'fy', str),
        (4, 'quarter', str),
        (5, 'land_acquisition', normalize_status),
        (6, 'hiring_pmc', normalize_status),
        (7, 'si_onboarding_civil', normalize_status),
        (8, 'civil_construction_70pct', normalize_status),
        (9, 'si_onbarding_it', normalize_status),
        (10, 'project_go_live', normalize_status),
    ],
    'G - 02': [
        (3, 'fy', str),
        (4, 'quarter', str),
        (5, 'policy_draft_prepared', normalize_status),
        (6, 'stakeholder_consultation', normalize_status),
        (7, 'policy_approval', normalize_status),
    ],
    'G - 11': [
        (3, 'fy', str),
        (4, 'target_translation_solution', normalize_null_or_number),
        (5, 'actual_translation_solution', normalize_null_or_number),
    ],
    'G - 12': [
        (3, 'fy', str),
        (4, 'target_databases_integrated', normalize_null_or_number),
        (5, 'actual_databases_integrated', normalize_null_or_number),
    ],
    'G - 13': [
        (3, 'fy', str),
        (4, 'target_sso_integrated', normalize_null_or_number),
        (5, 'actual_sso_integrated', normalize_null_or_number),
    ],
    'G - 10': [
        (3, 'fy', str),
        (4, 'target_gigw_standardized', normalize_null_or_number),
        (5, 'actual_gigw_standardized', normalize_null_or_number),
    ],
    'G - 14': [
        (3, 'fy', str),
        (4, 'quarter', str),
        (5, 'policy_draft_prepared', normalize_status),
        (6, 'stakeholder_consultation', normalize_status),
        (7, 'policy_approval', normalize_status),
    ],
    'G - 18': [
        (3, 'fy', str),
        (4, 'quarter', str),
        (5, 'target_data_sharing_guidelines', normalize_null_or_number),
        (6, 'data_sharing_draft_prepared', normalize_status),
        (7, 'data_sharing_consultation', normalize_status),
        (8, 'data_sharing_approval', normalize_status),
        (9, 'target_centralized_dataset_platform', normalize_null_or_number),
        (10, 'dataset_platform_framework_design', normalize_status),
        (11, 'dataset_platform_procurement_tools', normalize_status),
        (12, 'dataset_platform_launch', normalize_status),
    ],
    'G-18_2': [
        (3, 'fy', str),
        (4, 'target_entities_onboarded', normalize_null_or_number),
        (5, 'actual_entities_onboarded', normalize_null_or_number),
    ],
    'SOF - 30': [
        (3, 'fy', str),
        (4, 'target_ip_cells', normalize_null_or_number),
        (5, 'actual_ip_cells', normalize_null_or_number),
        (6, 'target_districts_ip_labs', normalize_null_or_number),
        (7, 'actual_districts_ip_labs', normalize_null_or_number),
    ],
    'SOF - 30_2': [
        (3, 'fy', str),
        (4, 'quarter', str),
        (5, 'target_patents_filed', normalize_null_or_number),
        (6, 'actual_patents_filed', normalize_null_or_number),
    ],
    'SOF- 14': [
        (3, 'fy', str),
        (4, 'target_parks_constructed', normalize_null_or_number),
        (5, 'actual_parks_constructed', normalize_null_or_number),
        (6, 'target_parks_commercialized', normalize_null_or_number),
        (7, 'actual_parks_commercialized', normalize_null_or_number),
        (8, 'target_datacenters', normalize_null_or_number),
        (9, 'actual_datacenters', normalize_null_or_number),
        (10, 'target_cable_landing_stations', normalize_null_or_number),
        (11, 'actual_cable_landing_stations', normalize_null_or_number),
        (12, 'target_subdomains_ai_rd', normalize_null_or_number),
        (13, 'actual_subdomains_ai_rd', normalize_null_or_number),
        (14, 'target_bioai_models', normalize_null_or_number),
        (15, 'actual_bioai_models', normalize_null_or_number),
        (16, 'target_biotech_publications', normalize_null_or_number),
        (17, 'actual_biotech_publications', normalize_null_or_number),
    ],
    'SOF- 14 _2': [
        (2, 'district_name', str),
        (3, 'district_code', str),
        (5, 'fy', str),
        (6, 'target_connected_gp', normalize_null_or_number),
        (7, 'actual_connected_gp', normalize_null_or_number),
        (8, 'target_network_speed_mbps', normalize_null_or_number),
        (9, 'actual_network_speed_mbps', normalize_null_or_number),
    ],
    'SOF-14_3': [
        (2, 'district_name', str),
        (3, 'district_code', str),
        (7, 'fy', str),
        (8, 'target_rural_institutions_connectivity', normalize_null_or_number),
        (9, 'actual_rural_institutions_connectivity', normalize_null_or_number),
    ],
    'SOF-44': [
        (3, 'fy', str),
        (4, 'target_officers_participated', normalize_null_or_number),
        (5, 'actual_officers_participated', normalize_null_or_number),
    ],
    'G-16': [
        (3, 'fy', str),
        (4, 'quarter', str),
        (5, 'target_dss_platform', normalize_null_or_number),
        (6, 'usecase_requirements_defined', normalize_status),
        (7, 'data_sources_connected', normalize_status),
        (8, 'decision_support_models_developed', normalize_status),
        (9, 'system_deployed', normalize_status),
    ],
}

def run_etl():
    print(f"Loading workbook from {XLSX_PATH}...")
    wb = openpyxl.load_workbook(XLSX_PATH, data_only=True)
    
    generated_files = []
    summary_stats = {}

    for tab_name, canonical_code in TAB_TO_CANONICAL.items():
        if tab_name not in wb.sheetnames:
            print(f"WARNING: Tab '{tab_name}' not found in workbook!")
            continue
        
        ws = wb[tab_name]
        specs = SHEET_COLUMN_SPECS.get(tab_name)
        if not specs:
            print(f"WARNING: No column specs for tab '{tab_name}'")
            continue
        
        # Determine which column index in specs is 'fy'
        fy_col_idx = None
        for col_idx, field_name, _ in specs:
            if field_name == 'fy':
                fy_col_idx = col_idx
                break
        
        rows = []
        for r in range(2, ws.max_row + 1):
            # Check FY filter first to skip junk rows
            fy_val = ws.cell(row=r, column=fy_col_idx + 1).value if fy_col_idx is not None else None
            if fy_val is None:
                continue
            fy_str = str(fy_val).strip()
            if not FY_REGEX.match(fy_str):
                # junk row like '02.GUJACOST' or 'NIL', skip!
                continue
            
            row_dict = {}
            for col_idx, field_name, parser in specs:
                raw_cell_val = ws.cell(row=r, column=col_idx + 1).value
                if parser == str:
                    row_dict[field_name] = str(raw_cell_val).strip() if raw_cell_val is not None else None
                else:
                    row_dict[field_name] = parser(raw_cell_val)
            
            rows.append(row_dict)
        
        filename = f"{canonical_code}.json"
        write_json(filename, rows)
        generated_files.append(filename)
        summary_stats[canonical_code] = len(rows)
        print(f"Extracted '{tab_name}' -> {filename} ({len(rows)} valid FY rows)")

    # Write dstConfig.json
    config_data = {
        "department": "Department of Science and Technology",
        "shortName": "DST",
        "vision": "Viksit Gujarat Vision @2047",
        "canonicalCodes": list(TAB_TO_CANONICAL.values()),
        "generatedFiles": generated_files,
        "unmappedSheets": ["G-20", "G-16"],
        "unmappedColumns": ["SOF-14.target_parks_constructed", "SOF-14.actual_parks_constructed"],
    }
    write_json("dstConfig.json", config_data)
    print("ETL complete! Generated dstConfig.json and 23 sheet files.")
    return summary_stats

if __name__ == "__main__":
    run_etl()
