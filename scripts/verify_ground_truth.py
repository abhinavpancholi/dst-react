"""
Automated Verification Script for DST Dashboard Ground Truth (Step 4 & 5)
Recomputes every number from generated JSON files through the aggregation logic
and asserts exact match with verified ground truth.
Fails loudly if any number mismatches.
"""
import json
import sys
from pathlib import Path

DATA_DIR = Path(__file__).resolve().parent.parent / "public" / "data"

def load(sheet):
    path = DATA_DIR / f"{sheet}.json"
    if not path.exists():
        raise FileNotFoundError(f"Missing {path}")
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

failures = []

def assert_val(label, actual, expected):
    if actual != expected:
        msg = f"FAIL: {label} -> Got {repr(actual)}, Expected {repr(expected)}"
        print(msg)
        failures.append(msg)
    else:
        print(f"OK: {label} = {actual}")

def verify_all():
    print("=== STARTING GROUND TRUTH VERIFICATION ===")

    # ----------------------------------------------------
    # PAGE 1: OVERVIEW
    # ----------------------------------------------------
    print("\n--- PAGE 1: OVERVIEW ---")
    g19 = load("G-19")
    latest_g19_with_actual = None
    for r in sorted(g19, key=lambda x: x["fy"]):
        if r.get("actual_services_whatsapp") is not None:
            latest_g19_with_actual = r["actual_services_whatsapp"]
    assert_val("Overview Top Card 3 (WhatsApp services latest actual)", latest_g19_with_actual, 7)

    sof43 = {r["fy"]: r for r in load("SOF-43")}
    assert_val("P1 SOF-43 Modules 2024-25 Target", sof43["2024-25"]["target_training_modules"], 1)
    assert_val("P1 SOF-43 Modules 2024-25 Actual", sof43["2024-25"]["actual_training_modules"], 1)
    assert_val("P1 SOF-43 Modules 2025-26 Target", sof43["2025-26"]["target_training_modules"], 2)
    assert_val("P1 SOF-43 Modules 2025-26 Actual", sof43["2025-26"]["actual_training_modules"], 2)
    assert_val("P1 SOF-43 Modules 2026-27 Target", sof43["2026-27"]["target_training_modules"], 3)

    # SOF-30_2 sum of quarters
    sof30_2 = load("SOF-30_2")
    sof30_2_by_fy = {}
    for r in sof30_2:
        fy = r["fy"]
        t = r["target_patents_filed"]
        a = r["actual_patents_filed"]
        if fy not in sof30_2_by_fy:
            sof30_2_by_fy[fy] = {"t": 0 if t is not None else None, "a": 0 if a is not None else None}
        if t is not None:
            sof30_2_by_fy[fy]["t"] = (sof30_2_by_fy[fy]["t"] or 0) + t
        if a is not None:
            sof30_2_by_fy[fy]["a"] = (sof30_2_by_fy[fy]["a"] or 0) + a

    assert_val("P1 SOF-30_2 IPs Filed 2022-23 T", sof30_2_by_fy["2022-23"]["t"], 14)
    assert_val("P1 SOF-30_2 IPs Filed 2022-23 A", sof30_2_by_fy["2022-23"]["a"], 14)
    assert_val("P1 SOF-30_2 IPs Filed 2023-24 T", sof30_2_by_fy["2023-24"]["t"], 57)
    assert_val("P1 SOF-30_2 IPs Filed 2023-24 A", sof30_2_by_fy["2023-24"]["a"], 57)
    assert_val("P1 SOF-30_2 IPs Filed 2024-25 T", sof30_2_by_fy["2024-25"]["t"], 65)
    assert_val("P1 SOF-30_2 IPs Filed 2024-25 A", sof30_2_by_fy["2024-25"]["a"], 65)
    assert_val("P1 SOF-30_2 IPs Filed 2025-26 T", sof30_2_by_fy["2025-26"]["t"], 75)
    assert_val("P1 SOF-30_2 IPs Filed 2025-26 A", sof30_2_by_fy["2025-26"]["a"], 308)
    assert_val("P1 SOF-30_2 IPs Filed 2026-27 T", sof30_2_by_fy["2026-27"]["t"], 100)
    assert_val("P1 SOF-30_2 IPs Filed 2027-28 T", sof30_2_by_fy["2027-28"]["t"], 125)
    assert_val("P1 SOF-30_2 IPs Filed 2028-29 T", sof30_2_by_fy["2028-29"]["t"], 150)
    assert_val("P1 SOF-30_2 IPs Filed 2029-30 T", sof30_2_by_fy["2029-30"]["t"], 175)

    sof22_1 = {r["fy"]: r for r in load("SOF-22_1")}
    assert_val("P1 SOF-22_1 CoE Established 2025-26 T", sof22_1["2025-26"]["target_coe_established"], 1)
    assert_val("P1 SOF-22_1 CoE Established 2025-26 A", sof22_1["2025-26"]["actual_coe_established"], 1)
    assert_val("P1 SOF-22_1 CoE Established 2026-27 T", sof22_1["2026-27"]["target_coe_established"], 3)
    assert_val("P1 SOF-22_1 CoE Established 2027-28 T", sof22_1["2027-28"]["target_coe_established"], 5)

    assert_val("P1 SOF-22_1 Biotech 2022-23 T", sof22_1["2022-23"]["target_biotech_trained"], 400)
    assert_val("P1 SOF-22_1 Biotech 2022-23 A", sof22_1["2022-23"]["actual_biotech_trained"], 400)
    assert_val("P1 SOF-22_1 Biotech 2023-24 T", sof22_1["2023-24"]["target_biotech_trained"], 600)
    assert_val("P1 SOF-22_1 Biotech 2023-24 A", sof22_1["2023-24"]["actual_biotech_trained"], 600)
    assert_val("P1 SOF-22_1 Biotech 2024-25 T", sof22_1["2024-25"]["target_biotech_trained"], 800)
    assert_val("P1 SOF-22_1 Biotech 2024-25 A", sof22_1["2024-25"]["actual_biotech_trained"], 800)
    assert_val("P1 SOF-22_1 Biotech 2025-26 T", sof22_1["2025-26"]["target_biotech_trained"], 500)
    assert_val("P1 SOF-22_1 Biotech 2025-26 A", sof22_1["2025-26"]["actual_biotech_trained"], 1000)
    assert_val("P1 SOF-22_1 Biotech 2026-27 T", sof22_1["2026-27"]["target_biotech_trained"], 1000)
    assert_val("P1 SOF-22_1 Biotech 2027-28 T", sof22_1["2027-28"]["target_biotech_trained"], 1500)
    assert_val("P1 SOF-22_1 Biotech 2028-29 T", sof22_1["2028-29"]["target_biotech_trained"], 2000)
    assert_val("P1 SOF-22_1 Biotech 2029-30 T", sof22_1["2029-30"]["target_biotech_trained"], 2500)

    assert_val("P1 SOF-22_1 Semiconductor Trained 2024-25 T", sof22_1["2024-25"]["target_semiconductor_trained"], 200)
    assert_val("P1 SOF-22_1 Semiconductor Trained 2024-25 A", sof22_1["2024-25"]["actual_semiconductor_trained"], 200)
    assert_val("P1 SOF-22_1 Semiconductor Trained 2025-26 T", sof22_1["2025-26"]["target_semiconductor_trained"], 400)
    assert_val("P1 SOF-22_1 Semiconductor Trained 2025-26 A", sof22_1["2025-26"]["actual_semiconductor_trained"], 400)
    assert_val("P1 SOF-22_1 Semiconductor Trained 2026-27 T", sof22_1["2026-27"]["target_semiconductor_trained"], 600)
    assert_val("P1 SOF-22_1 Semiconductor Trained 2027-28 T", sof22_1["2027-28"]["target_semiconductor_trained"], 800)
    assert_val("P1 SOF-22_1 Semiconductor Trained 2028-29 T", sof22_1["2028-29"]["target_semiconductor_trained"], 1000)

    # ----------------------------------------------------
    # PAGE 2: DIGITAL GOVERNANCE, PLATFORMS & CITIZEN SERVICES
    # ----------------------------------------------------
    print("\n--- PAGE 2: DIGITAL GOVERNANCE ---")
    g02 = load("G-02")
    def first_yes(rows, field):
        # sorted by fy then quarter
        sorted_rows = sorted(rows, key=lambda x: (x.get("fy", ""), x.get("quarter", "")))
        for r in sorted_rows:
            if r.get(field) == "yes":
                return f"{r.get('fy')} {r.get('quarter')}"
        return None

    assert_val("P2 G-02 Policy Draft Prepared", first_yes(g02, "policy_draft_prepared"), "2024-25 Q3")
    assert_val("P2 G-02 Stakeholder Consultation", first_yes(g02, "stakeholder_consultation"), "2024-25 Q4")
    assert_val("P2 G-02 Policy Approval", first_yes(g02, "policy_approval"), None)

    g14 = load("G-14")
    assert_val("P2 G-14 Policy Draft Prepared", first_yes(g14, "policy_draft_prepared"), "2024-25 Q2")
    assert_val("P2 G-14 Stakeholder Consultation", first_yes(g14, "stakeholder_consultation"), "2024-25 Q2")
    assert_val("P2 G-14 Policy Approval", first_yes(g14, "policy_approval"), None)

    g18 = load("G-18")
    assert_val("P2 G-18 Data Sharing Draft Prepared", first_yes(g18, "data_sharing_draft_prepared"), "2025-26 Q3")
    assert_val("P2 G-18 Data Sharing Consultation", first_yes(g18, "data_sharing_consultation"), "2025-26 Q4")
    assert_val("P2 G-18 Data Sharing Approval", first_yes(g18, "data_sharing_approval"), None)
    assert_val("P2 G-18 Framework Design", first_yes(g18, "dataset_platform_framework_design"), "2025-26 Q4")
    assert_val("P2 G-18 Procurement Tools", first_yes(g18, "dataset_platform_procurement_tools"), None)
    assert_val("P2 G-18 Platform Launch", first_yes(g18, "dataset_platform_launch"), None)

    sof39 = {(r["fy"], r["half_year"]): r for r in load("SOF-39")}
    assert_val("P2 SOF-39 2024-25 H1 T", sof39[("2024-25", "H1")]["target_roadshows"], 4)
    assert_val("P2 SOF-39 2024-25 H1 A", sof39[("2024-25", "H1")]["actual_roadshows"], 3)
    assert_val("P2 SOF-39 2024-25 H2 T", sof39[("2024-25", "H2")]["target_roadshows"], 8)
    assert_val("P2 SOF-39 2024-25 H2 A", sof39[("2024-25", "H2")]["actual_roadshows"], 6)
    assert_val("P2 SOF-39 2025-26 H1 T", sof39[("2025-26", "H1")]["target_roadshows"], 12)
    assert_val("P2 SOF-39 2025-26 H2 T", sof39[("2025-26", "H2")]["target_roadshows"], 15)
    assert_val("P2 SOF-39 2026-27 H1 T", sof39[("2026-27", "H1")]["target_roadshows"], 18)
    assert_val("P2 SOF-39 2026-27 H2 T", sof39[("2026-27", "H2")]["target_roadshows"], 21)
    assert_val("P2 SOF-39 2027-28 H1 T", sof39[("2027-28", "H1")]["target_roadshows"], 23)
    assert_val("P2 SOF-39 2027-28 H2 T", sof39[("2027-28", "H2")]["target_roadshows"], 25)
    assert_val("P2 SOF-39 2028-29 H1 T", sof39[("2028-29", "H1")]["target_roadshows"], 29)
    assert_val("P2 SOF-39 2028-29 H2 T", sof39[("2028-29", "H2")]["target_roadshows"], 33)
    assert_val("P2 SOF-39 2029-30 H1 T", sof39[("2029-30", "H1")]["target_roadshows"], 36)
    assert_val("P2 SOF-39 2029-30 H2 T", sof39[("2029-30", "H2")]["target_roadshows"], 40)

    g18_2 = {r["fy"]: r for r in load("G-18_2")}
    assert_val("P2 G-18_2 2025-26 T", g18_2["2025-26"]["target_entities_onboarded"], 2)
    assert_val("P2 G-18_2 2026-27 T", g18_2["2026-27"]["target_entities_onboarded"], 5)
    assert_val("P2 G-18_2 2027-28 T", g18_2["2027-28"]["target_entities_onboarded"], 10)
    assert_val("P2 G-18_2 2028-29 T", g18_2["2028-29"]["target_entities_onboarded"], 18)
    assert_val("P2 G-18_2 2029-30 T", g18_2["2029-30"]["target_entities_onboarded"], 26)

    g12 = {r["fy"]: r for r in load("G-12")}
    assert_val("P2 G-12 2025-26 T", g12["2025-26"]["target_databases_integrated"], 10)
    assert_val("P2 G-12 2025-26 A", g12["2025-26"]["actual_databases_integrated"], 0)
    assert_val("P2 G-12 2026-27 T", g12["2026-27"]["target_databases_integrated"], 15)
    assert_val("P2 G-12 2027-28 T", g12["2027-28"]["target_databases_integrated"], 20)
    assert_val("P2 G-12 2028-29 T", g12["2028-29"]["target_databases_integrated"], 25)
    assert_val("P2 G-12 2029-30 T", g12["2029-30"]["target_databases_integrated"], 30)

    g13 = {r["fy"]: r for r in load("G-13")}
    assert_val("P2 G-13 2025-26 T", g13["2025-26"]["target_sso_integrated"], 30)
    assert_val("P2 G-13 2025-26 A", g13["2025-26"]["actual_sso_integrated"], 0)
    assert_val("P2 G-13 2026-27 T", g13["2026-27"]["target_sso_integrated"], 50)
    assert_val("P2 G-13 2027-28 T", g13["2027-28"]["target_sso_integrated"], 70)
    assert_val("P2 G-13 2028-29 T", g13["2028-29"]["target_sso_integrated"], 100)

    g10 = {r["fy"]: r for r in load("G-10")}
    assert_val("P2 G-10 2025-26 T", g10["2025-26"]["target_gigw_standardized"], 300)
    assert_val("P2 G-10 2025-26 A", g10["2025-26"]["actual_gigw_standardized"], 0)
    assert_val("P2 G-10 2026-27 T", g10["2026-27"]["target_gigw_standardized"], 500)
    assert_val("P2 G-10 2027-28 T", g10["2027-28"]["target_gigw_standardized"], 500)
    assert_val("P2 G-10 2028-29 T", g10["2028-29"]["target_gigw_standardized"], 500)
    assert_val("P2 G-10 2029-30 T", g10["2029-30"]["target_gigw_standardized"], 500)

    g11 = {r["fy"]: r for r in load("G-11")}
    assert_val("P2 G-11 2024-25 T", g11["2024-25"]["target_translation_solution"], 20)
    assert_val("P2 G-11 2024-25 A", g11["2024-25"]["actual_translation_solution"], 20)
    assert_val("P2 G-11 2025-26 T", g11["2025-26"]["target_translation_solution"], 30)
    assert_val("P2 G-11 2025-26 A", g11["2025-26"]["actual_translation_solution"], 0)
    assert_val("P2 G-11 2026-27 T", g11["2026-27"]["target_translation_solution"], 40)
    assert_val("P2 G-11 2027-28 T", g11["2027-28"]["target_translation_solution"], 70)
    assert_val("P2 G-11 2028-29 T", g11["2028-29"]["target_translation_solution"], 100)
    assert_val("P2 G-11 2029-30 T", g11["2029-30"]["target_translation_solution"], 150)

    # ----------------------------------------------------
    # PAGE 3: CORE DIGITAL & PHYSICAL INFRASTRUCTURE
    # ----------------------------------------------------
    print("\n--- PAGE 3: INFRASTRUCTURE ---")
    g01 = load("G-01")
    assert_val("P3 G-01 Land Acquisition", first_yes(g01, "land_acquisition"), "2025-26 Q3")
    assert_val("P3 G-01 Hiring PMC", first_yes(g01, "hiring_pmc"), None)
    assert_val("P3 G-01 SI Onboarding Civil", first_yes(g01, "si_onboarding_civil"), None)
    assert_val("P3 G-01 Civil Construction 70%", first_yes(g01, "civil_construction_70pct"), None)
    assert_val("P3 G-01 SI Onbarding IT", first_yes(g01, "si_onbarding_it"), None)
    assert_val("P3 G-01 Project GO Live", first_yes(g01, "project_go_live"), None)

    sof14 = {r["fy"]: r for r in load("SOF-14")}
    assert_val("P3 SOF-14 Data Centers 2028-29 T", sof14["2028-29"]["target_datacenters"], 1)
    assert_val("P3 SOF-14 Data Centers 2029-30 T", sof14["2029-30"]["target_datacenters"], 2)
    assert_val("P3 SOF-14 Parks Commercialized 2028-29 T", sof14["2028-29"]["target_parks_commercialized"], 4)
    assert_val("P3 SOF-14 Parks Commercialized 2029-30 T", sof14["2029-30"]["target_parks_commercialized"], 7)
    assert_val("P3 SOF-14 Cable Landing 2028-29 T", sof14["2028-29"]["target_cable_landing_stations"], 1)
    assert_val("P3 SOF-14 Cable Landing 2029-30 T", sof14["2029-30"]["target_cable_landing_stations"], 2)

    # ----------------------------------------------------
    # PAGE 4: CONNECTIVITY & CYBERSECURITY
    # ----------------------------------------------------
    print("\n--- PAGE 4: CONNECTIVITY & CYBERSECURITY ---")
    sof14_2 = load("SOF-14_2")
    sof14_2_by_fy = {}
    for r in sof14_2:
        fy = r["fy"]
        if fy not in sof14_2_by_fy:
            sof14_2_by_fy[fy] = {"gp_t": [], "gp_a": [], "speed_t": [], "speed_a": []}
        if r["target_connected_gp"] is not None:
            sof14_2_by_fy[fy]["gp_t"].append(r["target_connected_gp"])
        if r["actual_connected_gp"] is not None:
            sof14_2_by_fy[fy]["gp_a"].append(r["actual_connected_gp"])
        if r["target_network_speed_mbps"] is not None:
            sof14_2_by_fy[fy]["speed_t"].append(r["target_network_speed_mbps"])
        if r["actual_network_speed_mbps"] is not None:
            sof14_2_by_fy[fy]["speed_a"].append(r["actual_network_speed_mbps"])

    assert_val("P4 Bharatnet GP 2026-27 T SUM", sum(sof14_2_by_fy["2026-27"]["gp_t"]), 5000)
    assert_val("P4 Bharatnet GP 2027-28 T SUM", sum(sof14_2_by_fy["2027-28"]["gp_t"]), 10000)
    assert_val("P4 Bharatnet GP 2028-29 T SUM", sum(sof14_2_by_fy["2028-29"]["gp_t"]), 14000)
    assert_val("P4 Bharatnet GP 2029-30 T SUM", sum(sof14_2_by_fy["2029-30"]["gp_t"]), 14000)

    assert_val("P4 Network Speed 2024-25 T MEAN", sum(sof14_2_by_fy["2024-25"]["speed_t"])/len(sof14_2_by_fy["2024-25"]["speed_t"]), 1000)
    assert_val("P4 Network Speed 2024-25 A MEAN", sum(sof14_2_by_fy["2024-25"]["speed_a"])/len(sof14_2_by_fy["2024-25"]["speed_a"]), 100)
    assert_val("P4 Network Speed 2025-26 T MEAN", sum(sof14_2_by_fy["2025-26"]["speed_t"])/len(sof14_2_by_fy["2025-26"]["speed_t"]), 1000)
    assert_val("P4 Network Speed 2025-26 A MEAN", sum(sof14_2_by_fy["2025-26"]["speed_a"])/len(sof14_2_by_fy["2025-26"]["speed_a"]), 100)

    sof14_3 = load("SOF-14_3")
    sof14_3_by_fy = {}
    for r in sof14_3:
        fy = r["fy"]
        if fy not in sof14_3_by_fy:
            sof14_3_by_fy[fy] = {"inst_t": [], "inst_a": []}
        if r["target_rural_institutions_connectivity"] is not None:
            sof14_3_by_fy[fy]["inst_t"].append(r["target_rural_institutions_connectivity"])
        if r["actual_rural_institutions_connectivity"] is not None:
            sof14_3_by_fy[fy]["inst_a"].append(r["actual_rural_institutions_connectivity"])

    assert_val("P4 Rural Inst 2024-25 T SUM", sum(sof14_3_by_fy["2024-25"]["inst_t"]), 9000)
    assert_val("P4 Rural Inst 2024-25 A SUM", sum(sof14_3_by_fy["2024-25"]["inst_a"]), 9094)
    assert_val("P4 Rural Inst 2025-26 T SUM", sum(sof14_3_by_fy["2025-26"]["inst_t"]), 15000)
    assert_val("P4 Rural Inst 2025-26 A SUM", sum(sof14_3_by_fy["2025-26"]["inst_a"]), 9151)
    assert_val("P4 Rural Inst 2026-27 T SUM", sum(sof14_3_by_fy["2026-27"]["inst_t"]), 20000)
    assert_val("P4 Rural Inst 2027-28 T SUM", sum(sof14_3_by_fy["2027-28"]["inst_t"]), 25000)
    assert_val("P4 Rural Inst 2028-29 T SUM", sum(sof14_3_by_fy["2028-29"]["inst_t"]), 40000)
    assert_val("P4 Rural Inst 2029-30 T SUM", sum(sof14_3_by_fy["2029-30"]["inst_t"]), 45000)

    assert_val("P4 Officials Trained 2024-25 T", sof43["2024-25"]["target_officials_trained"], 1400)
    assert_val("P4 Officials Trained 2024-25 A", sof43["2024-25"]["actual_officials_trained"], 1400)
    assert_val("P4 Officials Trained 2025-26 T", sof43["2025-26"]["target_officials_trained"], 2000)
    assert_val("P4 Officials Trained 2025-26 A", sof43["2025-26"]["actual_officials_trained"], 1700)
    assert_val("P4 Officials Trained 2026-27 T", sof43["2026-27"]["target_officials_trained"], 4000)
    assert_val("P4 Officials Trained 2027-28 T", sof43["2027-28"]["target_officials_trained"], 6000)
    assert_val("P4 Officials Trained 2028-29 T", sof43["2028-29"]["target_officials_trained"], 8000)
    assert_val("P4 Officials Trained 2029-30 T", sof43["2029-30"]["target_officials_trained"], 10000)

    assert_val("P4 Advance Workshops 2024-25 T", sof43["2024-25"]["target_advance_workshops"], 6)
    assert_val("P4 Advance Workshops 2024-25 A", sof43["2024-25"]["actual_advance_workshops"], 6)
    assert_val("P4 Advance Workshops 2025-26 T", sof43["2025-26"]["target_advance_workshops"], 4)
    assert_val("P4 Advance Workshops 2025-26 A", sof43["2025-26"]["actual_advance_workshops"], 1)
    assert_val("P4 Advance Workshops 2026-27 T", sof43["2026-27"]["target_advance_workshops"], 8)
    assert_val("P4 Advance Workshops 2027-28 T", sof43["2027-28"]["target_advance_workshops"], 12)
    assert_val("P4 Advance Workshops 2028-29 T", sof43["2028-29"]["target_advance_workshops"], 16)
    assert_val("P4 Advance Workshops 2029-30 T", sof43["2029-30"]["target_advance_workshops"], 20)

    sof44 = {r["fy"]: r for r in load("SOF-44")}
    assert_val("P4 Officers Conf 2024-25 T", sof44["2024-25"]["target_officers_participated"], 5)
    assert_val("P4 Officers Conf 2024-25 A", sof44["2024-25"]["actual_officers_participated"], 4)
    assert_val("P4 Officers Conf 2025-26 T", sof44["2025-26"]["target_officers_participated"], 10)
    assert_val("P4 Officers Conf 2026-27 T", sof44["2026-27"]["target_officers_participated"], 15)
    assert_val("P4 Officers Conf 2027-28 T", sof44["2027-28"]["target_officers_participated"], 20)
    assert_val("P4 Officers Conf 2028-29 T", sof44["2028-29"]["target_officers_participated"], 25)
    assert_val("P4 Officers Conf 2029-30 T", sof44["2029-30"]["target_officers_participated"], 30)

    # ----------------------------------------------------
    # PAGE 5: CENTERS OF EXCELLENCE & UPSKILLING
    # ----------------------------------------------------
    print("\n--- PAGE 5: COES & UPSKILLING ---")
    assert_val("P5 AI Projects 2025-26 T", sof22_1["2025-26"]["target_ai_projects_deployed"], 10)
    assert_val("P5 AI Projects 2025-26 A", sof22_1["2025-26"]["actual_ai_projects_deployed"], 0)
    assert_val("P5 AI Projects 2026-27 T", sof22_1["2026-27"]["target_ai_projects_deployed"], 14)
    assert_val("P5 AI Projects 2027-28 T", sof22_1["2027-28"]["target_ai_projects_deployed"], 18)
    assert_val("P5 AI Projects 2028-29 T", sof22_1["2028-29"]["target_ai_projects_deployed"], 20)
    assert_val("P5 AI Projects 2029-30 T", sof22_1["2029-30"]["target_ai_projects_deployed"], 25)

    sof22_2 = load("SOF-22_2")
    sof22_2_by_fy = {}
    for r in sof22_2:
        fy = r["fy"]
        t = r["target_professionals_upskilled"]
        a = r["actual_professionals_upskilled"]
        if fy not in sof22_2_by_fy:
            sof22_2_by_fy[fy] = {"t": 0 if t is not None else None, "a": 0 if a is not None else None}
        if t is not None:
            sof22_2_by_fy[fy]["t"] = (sof22_2_by_fy[fy]["t"] or 0) + t
        if a is not None:
            sof22_2_by_fy[fy]["a"] = (sof22_2_by_fy[fy]["a"] or 0) + a

    assert_val("P5 Upskilled 2024-25 T SUM", sof22_2_by_fy["2024-25"]["t"], 1500)
    assert_val("P5 Upskilled 2024-25 A SUM", sof22_2_by_fy["2024-25"]["a"], 1157)
    assert_val("P5 Upskilled 2025-26 T SUM", sof22_2_by_fy["2025-26"]["t"], 3500)
    assert_val("P5 Upskilled 2026-27 T SUM", sof22_2_by_fy["2026-27"]["t"], 5500)

    assert_val("P5 Industries AI-CoE 2025-26 T", sof22_1["2025-26"]["target_industries_connected_ai_coe"], 1000)
    assert_val("P5 Industries AI-CoE 2025-26 A", sof22_1["2025-26"]["actual_industries_connected_ai_coe"], 0)
    assert_val("P5 Industries AI-CoE 2026-27 T", sof22_1["2026-27"]["target_industries_connected_ai_coe"], 1596)
    assert_val("P5 Industries AI-CoE 2027-28 T", sof22_1["2027-28"]["target_industries_connected_ai_coe"], 2000)
    assert_val("P5 Industries AI-CoE 2028-29 T", sof22_1["2028-29"]["target_industries_connected_ai_coe"], 2500)
    assert_val("P5 Industries AI-CoE 2029-30 T", sof22_1["2029-30"]["target_industries_connected_ai_coe"], 2800)

    assert_val("P5 Startups AI-CoE 2025-26 T", sof22_1["2025-26"]["target_startups_enrolled_ai_coe"], 30)
    assert_val("P5 Startups AI-CoE 2025-26 A", sof22_1["2025-26"]["actual_startups_enrolled_ai_coe"], 0)
    assert_val("P5 Startups AI-CoE 2026-27 T", sof22_1["2026-27"]["target_startups_enrolled_ai_coe"], 57)
    assert_val("P5 Startups AI-CoE 2027-28 T", sof22_1["2027-28"]["target_startups_enrolled_ai_coe"], 70)
    assert_val("P5 Startups AI-CoE 2028-29 T", sof22_1["2028-29"]["target_startups_enrolled_ai_coe"], 90)
    assert_val("P5 Startups AI-CoE 2029-30 T", sof22_1["2029-30"]["target_startups_enrolled_ai_coe"], 100)

    assert_val("P5 Front-End Semi 2026-27 T", sof22_1["2026-27"]["target_front_end_semiconductor_trainees"], 375)
    assert_val("P5 Front-End Semi 2027-28 T", sof22_1["2027-28"]["target_front_end_semiconductor_trainees"], 770)
    assert_val("P5 Front-End Semi 2028-29 T", sof22_1["2028-29"]["target_front_end_semiconductor_trainees"], 1340)
    assert_val("P5 Front-End Semi 2029-30 T", sof22_1["2029-30"]["target_front_end_semiconductor_trainees"], 2080)

    g19_map = {r["fy"]: r for r in g19}
    assert_val("P5 WhatsApp Services 2025-26 T", g19_map["2025-26"]["target_services_whatsapp"], 20)
    assert_val("P5 WhatsApp Services 2025-26 A", g19_map["2025-26"]["actual_services_whatsapp"], 7)
    assert_val("P5 WhatsApp Services 2026-27 T", g19_map["2026-27"]["target_services_whatsapp"], 20)
    assert_val("P5 WhatsApp Services 2027-28 T", g19_map["2027-28"]["target_services_whatsapp"], 40)
    assert_val("P5 WhatsApp Services 2028-29 T", g19_map["2028-29"]["target_services_whatsapp"], 40)
    assert_val("P5 WhatsApp Services 2029-30 T", g19_map["2029-30"]["target_services_whatsapp"], 40)

    # ----------------------------------------------------
    # PAGE 6: INNOVATION OUTPUT, IP & DEEP-TECH
    # ----------------------------------------------------
    print("\n--- PAGE 6: INNOVATION OUTPUT, IP & DEEP-TECH ---")
    assert_val("P6 Subdomains AI R&D 2025-26 T", sof14["2025-26"]["target_subdomains_ai_rd"], 4)
    assert_val("P6 Subdomains AI R&D 2025-26 A", sof14["2025-26"]["actual_subdomains_ai_rd"], 0)
    assert_val("P6 Subdomains AI R&D 2026-27 T", sof14["2026-27"]["target_subdomains_ai_rd"], 6)
    assert_val("P6 Subdomains AI R&D 2027-28 T", sof14["2027-28"]["target_subdomains_ai_rd"], 8)
    assert_val("P6 Subdomains AI R&D 2028-29 T", sof14["2028-29"]["target_subdomains_ai_rd"], 9)
    assert_val("P6 Subdomains AI R&D 2029-30 T", sof14["2029-30"]["target_subdomains_ai_rd"], 10)

    assert_val("P6 Models BioAI 2025-26 T", sof14["2025-26"]["target_bioai_models"], 1)
    assert_val("P6 Models BioAI 2026-27 T", sof14["2026-27"]["target_bioai_models"], 4)
    assert_val("P6 Models BioAI 2027-28 T", sof14["2027-28"]["target_bioai_models"], 6)
    assert_val("P6 Models BioAI 2028-29 T", sof14["2028-29"]["target_bioai_models"], 8)
    assert_val("P6 Models BioAI 2029-30 T", sof14["2029-30"]["target_bioai_models"], 10)

    assert_val("P6 Papers BioAI 2025-26 T", sof14["2025-26"]["target_biotech_publications"], 1)
    assert_val("P6 Papers BioAI 2026-27 T", sof14["2026-27"]["target_biotech_publications"], 1)
    assert_val("P6 Papers BioAI 2027-28 T", sof14["2027-28"]["target_biotech_publications"], 1)

    sof42 = {r["fy"]: r for r in load("SOF-42")}
    assert_val("P6 DeepTech Capex 2025-26 T", sof42["2025-26"]["target_deeptech_capex_opex"], 1)
    assert_val("P6 DeepTech Capex 2026-27 T", sof42["2026-27"]["target_deeptech_capex_opex"], 1)
    assert_val("P6 DeepTech Capex 2027-28 T", sof42["2027-28"]["target_deeptech_capex_opex"], 1)
    assert_val("P6 DeepTech Capex 2028-29 T", sof42["2028-29"]["target_deeptech_capex_opex"], 1)

    assert_val("P6 DeepTech R&D 2025-26 T", sof42["2025-26"]["target_deeptech_rd_funding"], 1)
    assert_val("P6 DeepTech R&D 2026-27 T", sof42["2026-27"]["target_deeptech_rd_funding"], 1)

    sof30 = {r["fy"]: r for r in load("SOF-30")}
    assert_val("P6 IP Cells 2024-25 T", sof30["2024-25"]["target_ip_cells"], 30)
    assert_val("P6 IP Cells 2024-25 A", sof30["2024-25"]["actual_ip_cells"], 30)
    assert_val("P6 IP Cells 2025-26 T", sof30["2025-26"]["target_ip_cells"], 40)
    assert_val("P6 IP Cells 2026-27 T", sof30["2026-27"]["target_ip_cells"], 50)
    assert_val("P6 IP Cells 2027-28 T", sof30["2027-28"]["target_ip_cells"], 60)
    assert_val("P6 IP Cells 2028-29 T", sof30["2028-29"]["target_ip_cells"], 70)
    assert_val("P6 IP Cells 2029-30 T", sof30["2029-30"]["target_ip_cells"], 80)

    assert_val("P6 Districts IP Labs 2024-25 T", sof30["2024-25"]["target_districts_ip_labs"], 30)
    assert_val("P6 Districts IP Labs 2024-25 A", sof30["2024-25"]["actual_districts_ip_labs"], 30)
    assert_val("P6 Districts IP Labs 2025-26 T", sof30["2025-26"]["target_districts_ip_labs"], 33)

    print("\n==========================================")
    if failures:
        print(f"FAILED WITH {len(failures)} MISMATCHES!")
        for f in failures:
            print("  ", f)
        sys.exit(1)
    else:
        print("ALL GROUND TRUTH VALUES VERIFIED SUCCESSFULLY! (100% MATCH)")
    print("==========================================")

if __name__ == "__main__":
    verify_all()
