# Public accountability chain: footpaths, crossings, streetlights (GBA, Bengaluru)

**Researched:** 2026-12-29
**Overall confidence:** HIGH for the legal chain and MLA/MP; MEDIUM for corporation-level names; LOW or absent for ward-level officials.

**Confidence tiers used here** (judged by hand; the GSD classify-confidence seam was not applied per claim):
- **HIGH**: I read the primary official document.
- **MEDIUM**: official page that is undated or contradicted elsewhere, or two consistent secondary sources.
- **LOW**: single secondary source, search snippet, or inference.

## Bottom line

Names for each of the 369 wards **cannot be fully obtained** from what is reachable today.

| Role | Wards with a usable name | Source quality |
|---|---|---|
| Ward Engineer (AE/JE) | 0 / 369 | none found |
| AEE (sub-division) | 0 / 369 | none found |
| EE (division) | 0 / 369 | none found (a few names in news, not mapped to divisions) |
| Chief Engineer | 0 / 369 | names in news, zone mapping unconfirmed |
| Assistant Revenue Officer | 0 / 369 | official list uses the old 198-ward structure |
| Zonal Joint Commissioner | 249 / 369 (7 of 10 zones); 120 more once 3 conflicts are resolved | MEDIUM to LOW |
| Additional Commissioner (Development) | 369 / 369 | MEDIUM to LOW (news) |
| Corporation Commissioner | 369 / 369 | MEDIUM (news) |
| GBA Chief Commissioner, Chairperson | 369 / 369 | MEDIUM |
| Ward councillor, Mayor, Deputy Mayor | 0 / 369 | **posts are vacant** (no elections yet) |
| MLA | 369 / 369 | **HIGH** |
| MP | 369 / 369 | HIGH for seat mapping, MEDIUM for MP names |

The 249 is the ward total of the seven zones with a name (Central 23+40, East 23, North 41+31, South 36, West 55).

**Live errors found in the current app** (fix regardless of this milestone):
1. 7 Yelahanka wards show the wrong parliamentary constituency and MP. (HIGH)
2. 13 Vijayanagar wards show the wrong MLA. (HIGH)
3. 1 Anekal ward has the MLA's initial wrong. (HIGH)
4. `frontend/app/reports/[id]/page.tsx` (about lines 850-900) labels the zone row "Zonal Commissioner", the corporation row "Chief Commissioner" and the GBA row "GBA Commissioner". The statute and current usage are Zonal **Joint** Commissioner, Corporation **Commissioner**, and GBA **Chief** Commissioner. (HIGH)
5. The same block lists ARO and RO sub-divisions as steps in one vertical chain to the Chief Commissioner. These are revenue posts, not the engineering chain for footpaths. (HIGH for the labels; see section 1)

## 1. Chain of command and ownership

### Statute

Source: Greater Bengaluru Governance Act (Karnataka Act 36 of 2025), [PRS copy](https://prsindia.org/files/bills_acts/acts_states/karnataka/2025/Act36of2025KA.pdf). All HIGH for the text as enacted; I did not read a consolidated copy with later amendments.

| Provision | What it says |
|---|---|
| s.197(1), (3) | Public streets in a corporation vest in it, are under the control of its **Commissioner**, and are maintained under bye-laws and Chief Commissioner instructions |
| s.198(1) | Commissioner levels and repairs streets and may widen or improve them "for the safety of pedestrians" |
| s.199 | **Chief Commissioner** decides matters on streets that overlap two or more corporations |
| s.216(2) | Commissioner may summarily evict encroachments on any public street **including footpath** |
| s.220 | The **corporation** provides, erects and maintains street lights |
| s.15(1) | All roads, **including arterial and sub-arterial**, belong to the city corporations; corporations execute GBA's infrastructure plan |
| s.15(2)-(3) | Major or multi-corporation works may go to GBA, which may use a Government-created SPV |
| Schedule I (iv), (xvii) | Footpaths, road-crossing facilities, skywalks and street lighting are core corporation functions |
| s.85 | Commissioner is the corporation's Chief Executive Officer |
| s.92-94 | **Joint Commissioner** heads each zone |
| s.103(k), (p) | Ward committee: street lighting upkeep; report encroachment on corporation land |
| s.95-96 | Assembly-constituency co-ordination committee chaired by the **MLA**, which receives grievances |
| s.77-78 | Councillors elect Mayor and Deputy Mayor, 30-month term |
| s.10 | Chief Commissioner appointed by the State Government |
| s.107 | Government deputes the Engineer, Revenue Officer and others, subordinate to the Commissioner |

The Act does not define a "Ward Engineer", AE, JE, AEE or EE duty for footpaths. Those come from administrative orders, which differ by corporation.

### Ownership by asset

| Asset | Accountable | Engineering / field role | Confidence and notes |
|---|---|---|---|
| Footpath condition | Corporation Commissioner | Ward engineer (AE/JE) under AEE, EE, Chief Engineer | HIGH for Commissioner; MEDIUM for the field roles |
| Footpath encroachment | Corporation Commissioner (s.216) | Varies by corporation (below); traffic police act on parking offences | HIGH / LOW |
| Crossings (zebra, skywalk, subway) | Corporation (Schedule I) | Traffic police request crossings; who maintains signal hardware was **not established** | MEDIUM / unverified |
| Streetlights | Corporation (s.220) | Corporation **electrical** wing and contractors, not the civil ward engineer | HIGH for owner; MEDIUM for wing |

Corporation-specific evidence:
- **Central:** from 1 Sep 2026, ward AEs/JEs are responsible daily for footpath encroachments, footpath repair and potholes on arterial and sub-arterial roads; AROs and EEs monitor. ([NammaWard, 30 Aug 2026](https://nammaward.in/wardpulse/bengaluru-central-sets-engineer-duties-for-roads-and-footpaths-from-september-1); MEDIUM, order not read)
- **West:** officials told (June 2026) to assign specific roads to AEEs and JEs ([The Bengaluru Live](https://thebengalurulive.com/bengaluru-west-city-corporation-targets-1100-km-footpath-development-road-safety-and-scientific-waste-management/); LOW, search snippet)
- **East, North, South:** no order found.
- **Streetlights:** GBA suspended Central's **EE (Electrical)** over failures ([Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/gba-suspends-executive-engineer-over-alleged-lapses-in-streetlight-maintenance-4132051); LOW to MEDIUM, snippet). North moved upkeep to the LED installers from 30 Apr 2026; East is outside the LED project ([Deccan Herald](https://www.deccanherald.com/india/karnataka/bengaluru/bengaluru-private-agency-yet-to-complete-led-streetlights-project-4174323); LOW, snippet).

`GBA_HIERARCHY.md` in this folder says a missing streetlight is BESCOM's and that some arterial roads are under GBA directly. Both conflict with ss.220 and 15(1). Do not use those routing rows.

### When the road may not be the corporation's

The app has no road-ownership data, so it cannot decide this per pin. Possible other owners (all LOW, not verified per road): National Highways (NHAI), State PWD or KRDCL roads, BDA layouts not handed over, BMRCL station and construction zones, private streets (Act ss.212-213), GBA or B-SMILE project stretches, and defence or cantonment land. BWSSB and BESCOM may cause damage without owning the footpath.

### Chain per corporation

The same template applies to all five: AE/JE, AEE, EE, Chief Engineer; then Zonal Joint Commissioner, Additional Commissioner, Commissioner; then GBA Chief Commissioner and Chairperson.

| Corporation | Wards | Zones (wards) | Divisions / sub-divisions |
|---|---|---|---|
| Central | 63 | C.V. Raman Nagar (23), Gandhinagara (40) | 7 / 24 |
| East | 50 | K.R. Pura (27), Mahadevapura (23) | 7 / 22 |
| West | 112 | Malleshwaram (57), Rajarajeshwarinagar (55) | 15 / 45 |
| North | 72 | Byatarayanapura (41), Yelahanka (31) | 11 / 30 |
| South | 72 | Bommanahalli (36), Jayanagar (36) | 10 / 29 |

**Divisions finding.** A GBA circular of 13 March 2026 reportedly created 50 divisions and 150 sub-divisions for Revenue, Works and Health ([NammaWard](https://nammaward.in/wardpulse/greater-bengaluru-authority-creates-50-divisions-and-150-sub-divisions-for-administrative-efficiency)). The per-corporation counts match the distinct `RO_Division` and `ARO_ Sub Division` values in `data/gba_wards_2025.geojson` exactly (computed). So those columns are very likely also the Works divisions (EE) and sub-divisions (AEE). MEDIUM. Confirm against the circular or the OpenCity mapping table before labelling them as engineering units.

**In flux.** A panel recommended cutting 1,312 senior posts ([Deccan Herald, Dec 2026](https://www.deccanherald.com/india/karnataka/bengaluru/panel-flags-top-heavy-gba-admin-proposes-slashing-13k-posts-4241311)), pending government approval. An amendment bill passed the Assembly on 8 Dec 2026, adding s.224A and changing s.316(1) and some officials' grades ([report](https://www.countryandpolitics.in/2026/12/08/greater-bengaluru-governance-amendment-bill-passed-unanimously-in-the-assembly/)); assent not verified.

## 2. Source per role

Join key for every ward-level join is **(corporation, ward_number)**. Ward numbers restart at 1 in each corporation.

| Role | Best source found | Date | Format | Granularity and coverage | Join to (corporation, ward_number) | Citable and current? |
|---|---|---|---|---|---|---|
| AE/JE, AEE, EE | none | | | ward, sub-division, division: 0 | | No |
| Chief Engineer | news reports | 2026 | HTML | zone: partial, unmapped | via zone | No |
| ARO, RO | [bbmptax officials page](https://bbmptax.karnataka.gov.in/officialsdetails.aspx) | undated (footer shows today's date) | HTML | 66 ARO rows, 30 RO divisions, **old ward names** | **Not joinable** | Official but legacy |
| Zonal Joint Commissioner | same page; [NammaWard zone pages](https://nammaward.in/organization/north-zone-1-byatarayanapura); DPAR transfer reports | undated; 26 Sep 2026; 28 Dec 2026 | HTML | zone: 10 | geojson `zone_name` | Partly; sources conflict |
| Additional Commissioner | news and appointment reports | Oct-Dec 2026 | HTML | corporation: 5 (Development) | geojson `Corporation` | Citable, not official |
| Corporation Commissioner | news | Nov-Dec 2026 | HTML | corporation: 5 | `Corporation` | Citable, not official |
| GBA Chief Commissioner | news | 28 Dec 2026 | HTML | city | constant | Citable |
| Councillor, Mayor | vacant | | | | | |
| MLA | [KLA 16th Assembly Who's Who](https://kla.kar.nic.in/assembly/member/16thWhosWho.pdf) | 15 Oct 2025 | PDF | 28 constituencies | geojson `ac_no` | **Yes** |
| MP | [ECI Delimitation Order 2008](https://www.eci.gov.in/Documents/Delimitation/DelimitationofParliamentaryAssemblyConstituenciesOrder-2008(English).pdf) for seats; Wikipedia for names | 2008; 2024 result | PDF; HTML | 5 constituencies | `ac_no` to seat | Seats yes; names need an official citation |

### OpenCity

`data.opencity.in` answered with a Cloudflare challenge, so **nothing was downloaded**; details below are from search listings (LOW).

| Dataset | Content | Date | Usefulness |
|---|---|---|---|
| [GBA Wards Delimitation 2025](https://data.opencity.in/dataset/gba-wards-delimitation-2025) | "GBA Wards Mapping to Divisions and Sub-divisions Tables" (CSV); [division details PDF](https://data.opencity.in/dataset/gba-wards-delimitation-2025/resource/73657f62-ea89-4687-bf3c-7877378937dc) | dataset updated about Jul 2026 | Structure; officer names unknown until opened |
| [BBMP officers contacts by ward](https://data.opencity.in/dataset/bbmp-ward-information/resource/fa2ea7c0-3345-44c4-8855-b213b45a11db) | JC, CE, EE, AEE, AE, ARO per ward | "data last updated" 25 Nov 2025 | Old BBMP ward numbers; **cannot join** to 369 wards |
| [GBA Ward-wise Reservations 2026](https://data.opencity.in/dataset/gba-ward-wise-reservations-2026) | ward reservations | Mar 2026 | Elections only |

No GBA-era ward officer or engineer dataset appeared in any search.

### Current names

Full table with per-row source and status: `data/officials_corporation_zone.csv`.

| Corporation | Commissioner | Addl. Commissioner (Development) |
|---|---|---|
| Central | Jagadish G | R. Venkatachalapathi |
| North | Pommala Sunil Kumar | Mona Roat |
| East | D. S. Ramesh | Lokhande Snehal Sudhakar (single report) |
| South | K. N. Ramesh | Naveen Kumar Raju S |
| West | Shilpa Nag C. T. | Kavitha Rajaram (single report) |

| Zone | Joint Commissioner | Status |
|---|---|---|
| Mahadevapura | Dakshayini | two listings agree |
| Byatarayanapura | Mohammed Naeem Momin | two listings agree |
| Yelahanka | K. R. Pallavi | two listings agree |
| Bommanahalli | H. S. Satish Babu | two listings agree |
| C.V. Raman Nagar | Sapthashree B K | one undated official listing |
| Gandhinagara | Hemanth Sharan J | one undated official listing |
| Rajarajeshwarinagar | Ramachandra Gadade | [transfer of 28 Dec 2026](https://thebengalurulive.com/karnataka-17-kas-officers-transferred-bengaluru-urban-adc-al-manjunath/), one day old |
| K.R. Pura | **unresolved** | Yathish Ullal vs Sudha |
| Jayanagar | **unresolved** | Vivekananda P vs Madhu N.N |
| Malleshwaram | **unresolved** | Shruthi M K vs Sangappa |

NammaWard marks its names "being verified, no posting order seen", and it draws on corporation websites, so "two listings agree" is not two independent confirmations. Its [terms](https://nammaward.in/llms.txt) allow quoting with attribution but not redistributing its dataset without written permission. Do not bulk-import it.

## 3. What can and cannot be mapped

**Can build now** (from the existing geojson): ward to corporation, zone, division, sub-division, assembly constituency, parliamentary constituency; then MLA, MP, Commissioner, Additional Commissioner, Chief Commissioner, Chairperson.

**Can build with caveats:** zone to Joint Commissioner (7 of 10).

**Cannot build:**
- Ward to AE/JE, and sub-division or division to AEE/EE names: no published list found.
- Zone to Chief Engineer: Central reports name Vijay Kumar Haridas and Hemalatha; South names Basavaraj Kabade, K. V. Ravi and a Malathi. None reliably tied to a zone. (LOW)
- Sub-division to ARO: the official list is organised on 64 legacy sub-divisions against 150 GBA ones. Only 33 names match exactly (82 wards). A name match does not prove the same jurisdiction, so do not join.
- Ward to councillor, corporation to Mayor: vacant.
- Pin to road-owning agency: no road ownership layer.

**Ways to close the gap:** RTI request to each corporation for the ward, sub-division and division engineer list (civil and electrical) with posting order numbers; the files in section 7; and, after elections, the State Election Commission results for councillors.

## 4. Checks

### MLA and MP columns (all 28 constituencies checked, not a sample)

| Constituency | App shows | Correct | Wards | Evidence |
|---|---|---|---|---|
| 150 Yelahanka | PC Bangalore Rural, MP C. N. Manjunath | **PC Chikkaballapur, MP K. Sudhakar** | 7 (North) | ECI Order 2008 (read); [Wikipedia](https://en.wikipedia.org/wiki/Chikballapur_Lok_Sabha_constituency) for MP |
| 167 Vijayanagar | MLA H R Gaviyappa | **M. Krishnappa (INC)** | 13 (West) | KLA Who's Who (read). Gaviyappa represents a different seat |
| 177 Anekal | MLA V Shivanna | **B. Shivanna** | 1 (South) | KLA Who's Who (read) |

The other 26 MLA names and 27 AC-to-PC mappings are correct. 176 Bangalore South is also an M. Krishnappa (BJP), a different person; key people by ID, not name.

- KLA list is as of Oct 2025. [Wikipedia](https://en.wikipedia.org/wiki/16th_Karnataka_Assembly) shows no change in seats 150-177 since (MEDIUM).
- MP names rest on Wikipedia pages (MEDIUM); cite ECI results or sansad.in in the product.
- The errors come from `scripts/generate_009_backfill.py` (`AC_TO_PC[150]`, `AC_TO_MLA[167]`, `AC_TO_MLA[177]`). Fix with a **new** migration; do not edit applied migration 009.
- Verified output: `data/ward_mla_mp_verified.csv` (369 rows).

### Design claims (`reference/ui.js`, `accountability()`)

| Claim | Verdict |
|---|---|
| Ward Engineer is AE or JE | Plausible; ordered for Central, not verified elsewhere. Not a statutory title |
| AEE sub-division, EE division, CE zone | Sub-division and division levels likely (section 1). One CE per zone is LOW |
| ARO "may help monitor footpath encroachments where local orders apply" | Correctly hedged; evidence is Central only |
| Joint Commissioner is zonal | **Correct** (s.92) |
| Additional Commissioner (Development) | **Correct**; all five posts have reported holders |
| Commissioner responsible for maintaining corporation streets | **Correct** (s.197(3)) |
| GBA Chief Commissioner M. Maheshwar Rao | **Correct as of 28 Dec 2026** |
| He "decide[s] matters involving streets across corporations" | Correct if worded as streets that **overlap** corporations (s.199) |
| Chairperson is the Chief Minister | **Correct**; currently D. K. Shivakumar (sworn in 3 Jun 2026) |
| Municipal elections pending | **Correct** |
| Mayor awaits the new council's vote | **Correct** (s.77) |
| Rizwan Arshad / P. C. Mohan examples | Names correct for Shivajinagar / Central, but the design says they are not matched to the pin. Its sample ward 25 Ashokanagar is in Shanthinagar (MLA N. A. Haris). Never ship fixed names |

**Elections.** On 14 Dec 2026 the Supreme Court set **15 February 2027** as the outer limit ([report](https://english.varthabharati.in/india/supreme-court-reprimands-karnataka-sec-over-delay-in-bengaluru-civic-polls-sets-february-15-deadline-2298607)). The State Election Commission then said it could not meet it and proposed polls on 22 Feb or 12 Mar 2027; next hearing reported as 18 Jan 2027 ([summary](https://netakaun.com/en/karnataka/gba-election-2027); LOW for dates). No poll date is notified. Do not print a date on the page.

## 5. Data model and maintenance

Replace the name columns on `wards` with dated, sourced assignments. Keep jurisdiction on the ward; keep people separate.

```sql
-- areas: gba | corporation | zone | division | subdivision | ward | ac | pc
area (id, kind, code, name, name_kn, parent_id)
ward_area (ward_id, area_id)              -- one row per ward per kind

role (code, title_en, title_kn, chain,    -- engineering | administration | elected
      area_kind, sort_order, remit_wing)  -- civil | electrical | null

assignment (
  id, role_code, area_id,
  person_name,            -- null when vacant or unknown
  status,                 -- verified | reported | conflicting | vacant | unknown
  effective_from, effective_to,
  source_url, source_title, source_type,  -- order | official_page | news | rti
  source_date, verified_on, verified_by, note
)
```

Rules:
- A name is shown only when `person_name`, `source_url` and `verified_on` are all present and status is `verified` or `reported`.
- Never overwrite a row; close it with `effective_to` and add a new one.
- One open row per (role, area), enforced by a partial unique index. Record in-charge ("I/C") postings in `note`.
- `conflicting` and `unknown` show no name.
- Remit ("who owns this asset") lives on `role` with its own source, separate from who holds the post.
- Load from a reviewed CSV in the repo through an idempotent import, not through hand-written migrations. Admin editing is outside this milestone's stated scope.
- Do not publish personal mobile numbers or Gmail addresses without a deliberate decision; several official lists include them.

Refresh:
- Monthly review, plus on transfer orders (officers moved the day before this research).
- Mark a `reported` or `verified` officer name "last checked <date>"; hide it after 90 days without re-check (suggested threshold).
- Event triggers: corporation elections (councillors, mayors), by-elections, Assembly election (about 2028), GBA reorganisation orders.

### What the page should say

| State | Text |
|---|---|
| Unknown officer | "Name not yet verified. Role responsible: Assistant Executive Engineer, <sub-division> sub-division." |
| Conflicting | "Official sources disagree on who holds this post." |
| Vacant councillor | "No councillor yet. Bengaluru's city corporation elections have not been held." |
| Vacant mayor | "No mayor yet. The new council elects one." |
| Reported name | "<Name>, as reported on <date>. Source." |
| Road ownership | "This may not be a city corporation road. Ownership has not been checked." |
| Every chain | "Publishing here does not file a complaint or assign work." |

Engineering should name the **electrical** wing for Lighting reports, not the civil ward engineer.

## 6. Could not verify

- Any AE/JE, AEE or EE name mapped to a ward, sub-division or division.
- Footpath duty orders for East, North and South.
- The 13 March 2026 divisions circular itself.
- Who maintains pedestrian signals and zebra markings.
- Road ownership for any specific stretch.
- Current holders of three Joint Commissioner posts and most Additional Commissioner (Revenue) posts.
- Amendment bill assent and any consolidated Act text.
- Design links: the two `updates.bbmpgov.in` PDFs, sansad.in and India Code pages were not read.

## 7. Files

In `.planning/research/data/` (git-ignored by a local `.gitignore`; treat contents as untrusted):

| File | What |
|---|---|
| `ward_mla_mp_verified.csv` | 369 wards with corrected MLA, seat and MP |
| `officials_corporation_zone.csv` | GBA, corporation and zone names with source and status |
| `bbmptax_officialsdetails_2026-12-29.html`, `bbmptax_{zonal_jc,zonal_dc,revenue_officer,aro}.csv` | official property-tax officials page, saved and parsed |
| `kla_16thWhosWho.pdf`, `eci_delimitation_order_2008.pdf`, `gba_act_36of2025_prs.pdf` | primary documents |
| `bbmptax_ARO_contact_list-1.pdf` (2020), `eaasthi_AroDetails_2022.pdf` | outdated BBMP ARO lists, kept for reference only |

`*.karnataka.gov.in` and `kla.kar.nic.in` servers omit an intermediate certificate. Where needed I added the issuer's published intermediate after checking it chains to a system root; TLS verification stayed on.

### For you to download

| Priority | Where | File or page | Why not downloaded |
|---|---|---|---|
| 1 | https://gba.karnataka.gov.in/ and https://bengalurucentral.karnataka.gov.in/ , https://bengalurunorth.karnataka.gov.in/ , https://bengalurusouth.karnataka.gov.in/ , https://bengalurueast.karnataka.gov.in/ , https://bengaluruwest.karnataka.gov.in/ | Contact, officers, engineering and ward pages; save as PDF | JavaScript-only |
| 2 | https://updates.bbmpgov.in/v1/api/file/835746023571-City%20Corp%20Contact%20Details.pdf | City Corp Contact Details.pdf | timed out |
| 3 | https://updates.bbmpgov.in/v1/api/file/417944643347-HODs%20Contact%20list_08-12-2025.pdf | HODs Contact list_08-12-2025.pdf | timed out |
| 4 | https://data.opencity.in/dataset/gba-wards-delimitation-2025 | mapping CSV and division details PDF | Cloudflare challenge |
| 5 | https://data.opencity.in/dataset/2d80941e-7dbd-4956-bcf2-b299e8f0987b/resource/0b58bd23-4e2d-4063-9a7e-7285718e6a60/download/bengaluru-bbmp-officers-contact-numbers-by-ward-opencity.in.csv | old BBMP ward contacts | Cloudflare challenge; low value |
| 6 | exact URL not found | DPAR KAS transfer notification of 28 Dec 2026; GBA circular of 13 Mar 2026 | not located |

---

## Update 2026-12-29: footpath chain names (browser pass)

Source found after the report above: https://cityofficials.bengawalk.com (repo Vonter/city-officials, commit 4f4057c, data CC BY 4.0, live file identical to the repo). Contact-free extract: `data/cityofficials_gba_no_contacts.csv` (not in git). This supersedes the "0 coverage" rows above for ward AE and ARO.

- Ward road AE (maintenance or infrastructure): 324 of 369 wards; 45 have none. No source or date; mapped from old BBMP wards, so treat as unverified.
- Assistant Revenue Officer: 305 of 369 wards, same caveat.
- AEE (150 subdivisions) and EE (50 divisions): no names found.
- Chief Engineer, Joint and Deputy Commissioner (10 zones), Commissioner and Additional Commissioners (5 corporations): named, sourced to e-Aasthi.

Checked in a browser with no AEE/EE names: GBA and Central Corporation home pages (no engineering directory), OpenCity dataset search, cityofficials live site. Road History (rh.bbmp.gov.in) needs a staff login.
Not downloaded: BBMP "City Corp Contact Details.pdf" and "HODs Contact list_08-12-2025.pdf". Remaining route: RTI to each corporation for EE/AEE by division and sub-division and AE by ward.
