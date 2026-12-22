/**
 * Role-adaptive preparedness guidance module for ECOVIA.
 * Structured by user role (school_admin, household, municipal_planner)
 * and active hazard (heat, flood, drought).
 *
 * Guidance references official Indian agencies and treats exposure as a
 * planning signal rather than a prediction of disruption.
 */

export const ROLE_OPTIONS = [
  { id: 'school_admin', label: 'School Admin', shortLabel: 'School Admin', description: 'Campuses, classrooms, student commute routes' },
  { id: 'household', label: 'Household', shortLabel: 'Household', description: 'Home readiness, safe water, family travel' },
  { id: 'municipal_planner', label: 'Municipal Planner', shortLabel: 'Municipal Planner', description: 'Civic drains, feeder corridors, public assets' },
];

export const PREPAREDNESS_GUIDES = [
  {
    role: 'school_admin',
    roleLabel: 'School Admin',
    hazard: 'heat',
    summary: 'Focus on classroom airflow, safe hydration, shaded arrival/departure windows, and identifying exposed student walking or bus corridors.',
    routeWarningTemplate: 'One or more school-linked feeder corridors intersect a reference heat corridor. Consider adjusting afternoon dispersal timing and shaded pickup points.',
    actions: [
      {
        id: 'sa-heat-1',
        title: 'Audit drinking-water stations and refill schedules',
        detail: 'Check that shaded taps, earthen pots, or filtered coolers serve every wing with clean backup storage during high-demand afternoon hours.',
        timeframe: 'Pre-season',
        priority: 'Essential',
      },
      {
        id: 'sa-heat-2',
        title: 'Inspect classroom ventilation and ceiling fans',
        detail: 'Test cross-ventilation louvers, operable windows, curtains on west-facing facades, and fan/backup power functionality in top-floor classrooms.',
        timeframe: 'Routine inspection',
        priority: 'Essential',
      },
      {
        id: 'sa-heat-3',
        title: 'Reschedule outdoor sports and assemblies',
        detail: 'Plan physical education and open-ground assemblies before 09:30 or indoors whenever official IMD heat warnings are issued.',
        timeframe: 'Active advisory',
        priority: 'Recommended',
      },
      {
        id: 'sa-heat-4',
        title: 'Identify vulnerable classrooms and commuter waiting points',
        detail: 'Flag tin-roofed rooms and unshaded bus stops along exposed feeder routes so students wait in ventilated indoor areas during pickup.',
        timeframe: 'Pre-season',
        priority: 'Coordination',
        routeDependent: true,
      },
    ],
    resources: [
      {
        name: 'Heat Wave Preparedness Guidelines',
        agency: 'NDMA India',
        url: 'https://ndma.gov.in/Natural-Hazards/Heat-Wave',
        note: 'Official school, workplace, and public heat-action planning guidance.',
      },
      {
        name: 'Regional Weather Warnings & Bulletins',
        agency: 'India Meteorological Department (IMD)',
        url: 'https://mausam.imd.gov.in/',
        note: 'Check official district-level heat advisories before operational shifts.',
      },
    ],
  },
  {
    role: 'school_admin',
    roleLabel: 'School Admin',
    hazard: 'flood',
    summary: 'Prioritise perimeter drainage clearance, safe electrical storage, and verifying whether student feeder roads cross low-lying stormwater basins.',
    routeWarningTemplate: 'Associated school or referral corridors intersect an illustrative low-lying drainage basin. Verify alternate high-ground pickup routes with parents before monsoon onset.',
    actions: [
      {
        id: 'sa-flood-1',
        title: 'Clear rooftop downpipes and courtyard storm drains',
        detail: 'Remove leaves, silt, and construction debris from campus drains and check outflow alignment to the street stormwater channel.',
        timeframe: 'Pre-season',
        priority: 'Essential',
      },
      {
        id: 'sa-flood-2',
        title: 'Map alternate high-ground student pickup routes',
        detail: 'Check whether approach roads cross low railway underpasses or bridge depressions and share agreed alternate dispersal points with guardians.',
        timeframe: 'Pre-season',
        priority: 'Essential',
        routeDependent: true,
      },
      {
        id: 'sa-flood-3',
        title: 'Elevate records, laboratory chemicals, and distribution boards',
        detail: 'Store vital registers, IT routers, and floor-level sockets above historical plinth watermarks in ground-floor blocks.',
        timeframe: 'Routine inspection',
        priority: 'Recommended',
      },
      {
        id: 'sa-flood-4',
        title: 'Confirm early-dismissal communication workflow',
        detail: 'Assign one coordinator to track official district collector / SDMA rain-closure announcements rather than informal rumours.',
        timeframe: 'Active advisory',
        priority: 'Coordination',
      },
    ],
    resources: [
      {
        name: 'Urban Flood Management Guidelines',
        agency: 'NDMA India',
        url: 'https://ndma.gov.in/Natural-Hazards/Urban-Floods',
        note: 'Institutional preparedness and drainage guidance for urban facilities.',
      },
      {
        name: 'Flood Forecasting & Basin Bulletins',
        agency: 'Central Water Commission (CWC)',
        url: 'https://cwc.gov.in/',
        note: 'Official river-stage and basin-level hydrological advisories.',
      },
    ],
  },
  {
    role: 'school_admin',
    roleLabel: 'School Admin',
    hazard: 'drought',
    summary: 'Maintain clean drinking-water storage, inspect rainwater-harvesting filters, and plan contingency tanker access during dry pre-monsoon months.',
    routeWarningTemplate: 'A facility or supply-tanker route falls inside an illustrative water-deficit zone. Confirm backup potable delivery schedules ahead of peak summer.',
    actions: [
      {
        id: 'sa-drought-1',
        title: 'Inspect overhead tanks and underground sumps',
        detail: 'Clean storage tanks, seal lids against evaporation/contamination, and fix leaking taps and flush cisterns.',
        timeframe: 'Routine inspection',
        priority: 'Essential',
      },
      {
        id: 'sa-drought-2',
        title: 'Service rooftop rainwater-harvesting recharge pits',
        detail: 'Clear first-flush diverters and filter media before seasonal rains so groundwater recharge functions effectively.',
        timeframe: 'Pre-season',
        priority: 'Recommended',
      },
      {
        id: 'sa-drought-3',
        title: 'Confirm municipal tanker contingency point',
        detail: 'Ensure the campus gate and access lane can accommodate potable delivery vehicles if local borewell yield drops.',
        timeframe: 'Pre-season',
        priority: 'Coordination',
        routeDependent: true,
      },
    ],
    resources: [
      {
        name: 'Jal Shakti Abhiyan Conservation Guidance',
        agency: 'Ministry of Jal Shakti',
        url: 'https://jalshakti-dowr.gov.in/',
        note: 'Institutional rainwater harvesting and water-efficiency practices.',
      },
      {
        name: 'Drought Preparedness & Planning',
        agency: 'NDMA India',
        url: 'https://ndma.gov.in/Natural-Hazards/Drought',
        note: 'Official planning framework for dry-season supply resilience.',
      },
    ],
  },
  {
    role: 'household',
    roleLabel: 'Household',
    hazard: 'heat',
    summary: 'Keep indoor spaces cool naturally, maintain safe hydration supplies, and plan errands or hospital visits around cooler morning and evening hours.',
    routeWarningTemplate: 'Local commuter links cross an illustrative urban heat corridor. Allow extra hydration and shade breaks when travelling with elders or children.',
    actions: [
      {
        id: 'hh-heat-1',
        title: 'Maintain steady hydration and ORS supplies',
        detail: 'Keep safe drinking water and oral rehydration sachets accessible for elders, outdoor workers, and children during warm spells.',
        timeframe: 'Routine inspection',
        priority: 'Essential',
      },
      {
        id: 'hh-heat-2',
        title: 'Shade windows and ventilate after sunset',
        detail: 'Close sunlit curtains/shutters during midday peaks and open opposing windows at night or early morning to release trapped indoor heat.',
        timeframe: 'Active advisory',
        priority: 'Essential',
      },
      {
        id: 'hh-heat-3',
        title: 'Shift midday travel outside peak solar hours',
        detail: 'Combine errands, clinic visits, and outdoor chores into cooler morning or late afternoon windows along exposed feeder corridors.',
        timeframe: 'Active advisory',
        priority: 'Recommended',
        routeDependent: true,
      },
      {
        id: 'hh-heat-4',
        title: 'Check in on older neighbours and outdoor staff',
        detail: 'Confirm that nearby elderly households have working fans, water access, and a nearby shaded clinic contact.',
        timeframe: 'Active advisory',
        priority: 'Coordination',
      },
    ],
    resources: [
      {
        name: 'Public Heat Safety Do’s and Don’ts',
        agency: 'NDMA India',
        url: 'https://ndma.gov.in/Natural-Hazards/Heat-Wave',
        note: 'Clear household heat-exhaustion prevention and first-response guidance.',
      },
      {
        name: 'Local Forecast & Heat Advisories',
        agency: 'India Meteorological Department (IMD)',
        url: 'https://mausam.imd.gov.in/',
        note: 'Verify official colour-coded heat warnings for your district.',
      },
    ],
  },
  {
    role: 'household',
    roleLabel: 'Household',
    hazard: 'flood',
    summary: 'Prepare essential documents, understand local low-lying streets before heavy rain, and never equate a dry doorstep with a dry feeder road.',
    routeWarningTemplate: 'Even when a building is outside a reference flood zone, connecting feeder roads may cross low-lying basins. Avoid driving or walking through standing water.',
    actions: [
      {
        id: 'hh-flood-1',
        title: 'Assemble a waterproof document and medicine pouch',
        detail: 'Keep copies of identification, prescriptions, emergency contacts, torch, and charged power bank in a dry upper shelf location.',
        timeframe: 'Pre-season',
        priority: 'Essential',
      },
      {
        id: 'hh-flood-2',
        title: 'Identify alternate uphill routes to the nearest hospital',
        detail: 'Check which underpasses or low junctions tend to pond near your home so emergency trips do not depend on a single exposed feeder road.',
        timeframe: 'Pre-season',
        priority: 'Essential',
        routeDependent: true,
      },
      {
        id: 'hh-flood-3',
        title: 'Keep balcony drains and street entry grates clear',
        detail: 'Clear household rainwater pipes regularly and report blocked municipal storm-drain grates through civic grievance channels.',
        timeframe: 'Routine inspection',
        priority: 'Recommended',
      },
      {
        id: 'hh-flood-4',
        title: 'Follow official district advisories for movement',
        detail: 'Postpone non-essential travel during heavy-rain alerts; never cross moving or standing stormwater over submerged curbs.',
        timeframe: 'Active advisory',
        priority: 'Essential',
      },
    ],
    resources: [
      {
        name: 'Flood Safety Checklist',
        agency: 'NDMA India',
        url: 'https://ndma.gov.in/Natural-Hazards/Floods',
        note: 'Official household flood safety and evacuation preparedness steps.',
      },
      {
        name: 'District Weather Alerts',
        agency: 'India Meteorological Department (IMD)',
        url: 'https://mausam.imd.gov.in/',
        note: 'Track official heavy-rainfall warnings and cyclonic advisories.',
      },
    ],
  },
  {
    role: 'household',
    roleLabel: 'Household',
    hazard: 'drought',
    summary: 'Follow responsible household water-use habits, inspect plumbing for quiet leaks, and rely on official municipal water-supply bulletins.',
    routeWarningTemplate: 'Local supply corridors fall inside an illustrative dry-season deficit zone. Track municipal water-board schedule notices and store potable water safely.',
    actions: [
      {
        id: 'hh-drought-1',
        title: 'Fix dripping taps, float valves, and cistern leaks',
        detail: 'Quiet tank overflows and worn washers can waste hundreds of litres daily during scarce dry months.',
        timeframe: 'Routine inspection',
        priority: 'Essential',
      },
      {
        id: 'hh-drought-2',
        title: 'Separate potable and non-potable household water',
        detail: 'Use covered, food-grade containers for drinking water and reuse clean rinse water for floor cleaning or plants where hygienic.',
        timeframe: 'Routine inspection',
        priority: 'Recommended',
      },
      {
        id: 'hh-drought-3',
        title: 'Monitor official municipal supply timings',
        detail: 'Follow verified updates from the local municipal water board or civic helpline regarding maintenance shutdowns or tanker allocation.',
        timeframe: 'Active advisory',
        priority: 'Coordination',
        routeDependent: true,
      },
    ],
    resources: [
      {
        name: 'Household Water Conservation Tips',
        agency: 'Ministry of Jal Shakti',
        url: 'https://jalshakti-dowr.gov.in/',
        note: 'Responsible domestic water-use and rainwater recharge practices.',
      },
      {
        name: 'Drought Safety & Planning Resources',
        agency: 'NDMA India',
        url: 'https://ndma.gov.in/Natural-Hazards/Drought',
        note: 'National dry-spell preparedness guidance for communities.',
      },
    ],
  },
  {
    role: 'municipal_planner',
    roleLabel: 'Municipal Planner',
    hazard: 'heat',
    summary: 'Focus planning audits on high-exposure public transit nodes, unshaded hospital/school queues, and collecting missing ward-level thermal sensor data.',
    routeWarningTemplate: 'Feeder corridors linking hospitals, civic hubs, or schools intersect illustrative heat zones. Prioritise shade trees, drinking-water kiosks, and transit shelter cooling.',
    actions: [
      {
        id: 'mp-heat-1',
        title: 'Commission ward-level thermal & WBGT baseline audits',
        detail: 'Supplement airport/coastal station normals with mobile loggers inside dense commercial cores, industrial valleys, and school courtyards.',
        timeframe: 'Pre-season',
        priority: 'Essential',
      },
      {
        id: 'mp-heat-2',
        title: 'Prioritise shaded pedestrian and ambulance feeder corridors',
        detail: 'Review tree canopy gaps, bus-shelter roofs, and public drinking-water points along exposed corridors serving KGH, stations, and schools.',
        timeframe: 'Pre-season',
        priority: 'Essential',
        routeDependent: true,
      },
      {
        id: 'mp-heat-3',
        title: 'Audit readiness of cooling-centre candidates',
        detail: 'Confirm potable water supply, ventilation, backup power, and safe daytime access at designated community halls and shelters.',
        timeframe: 'Routine inspection',
        priority: 'Recommended',
      },
      {
        id: 'mp-heat-4',
        title: 'Coordinate cool-roof pilots on municipal schools & clinics',
        detail: 'Track roof material inventories across public buildings to prioritise high-reflectance coatings ahead of pre-monsoon peaks.',
        timeframe: 'Coordination',
        priority: 'Coordination',
      },
    ],
    resources: [
      {
        name: 'National Guidelines for Heat Action Plans',
        agency: 'NDMA India',
        url: 'https://ndma.gov.in/Natural-Hazards/Heat-Wave',
        note: 'City-level heat-action plan framework for Indian urban local bodies.',
      },
      {
        name: 'Disaster Risk & Urban Training Modules',
        agency: 'NIDM India',
        url: 'https://nidm.gov.in/',
        note: 'Technical planning guidance for municipal resilience officers.',
      },
    ],
  },
  {
    role: 'municipal_planner',
    roleLabel: 'Municipal Planner',
    hazard: 'flood',
    summary: 'Inspect stormwater culvert capacity, verify compound feeder-corridor bottlenecks around dry-site hospitals, and replace illustrative polygons with field GIS.',
    routeWarningTemplate: 'Compound exposure detected: critical facilities outside reference hazard zones rely on feeder corridors crossing potentially flood-exposed basins. Field GIS verification required.',
    actions: [
      {
        id: 'mp-flood-1',
        title: 'Verify stormwater drainage & culvert GIS inventory',
        detail: 'Survey invert levels, drain bottlenecks, and railway underpass sumps to upgrade illustrative reference zones to verified hazard layers.',
        timeframe: 'Pre-season',
        priority: 'Essential',
      },
      {
        id: 'mp-flood-2',
        title: 'Inspect potentially exposed hospital & relief access corridors',
        detail: 'Walk low-lying feeder segments connecting KGH, PHCs, and schools to verify storm-grate clearance and pre-position portable dewatering pumps.',
        timeframe: 'Pre-season',
        priority: 'Essential',
        routeDependent: true,
      },
      {
        id: 'mp-flood-3',
        title: 'Pre-designate secondary high-ground detour routes',
        detail: 'Coordinate with traffic police and emergency ambulance services on alternate routing when low junction corridors receive heavy rainfall.',
        timeframe: 'Coordination',
        priority: 'Recommended',
        routeDependent: true,
      },
      {
        id: 'mp-flood-4',
        title: 'Review official local flood-management resources',
        detail: 'Cross-check municipal SOPs against SDMA/CWC reservoir release thresholds and tidal outfall schedules before monsoon onset.',
        timeframe: 'Active advisory',
        priority: 'Coordination',
      },
    ],
    resources: [
      {
        name: 'Urban Flood Management Guidelines',
        agency: 'NDMA India',
        url: 'https://ndma.gov.in/Natural-Hazards/Urban-Floods',
        note: 'Municipal drainage planning, early warning, and institutional coordination.',
      },
      {
        name: 'Hydrological & Flood Bulletins',
        agency: 'Central Water Commission (CWC)',
        url: 'https://cwc.gov.in/',
        note: 'Official river basin monitoring and flood forecast portals.',
      },
      {
        name: 'Disaster Management Training Resources',
        agency: 'NIDM India',
        url: 'https://nidm.gov.in/',
        note: 'Urban drainage and risk-assessment documentation.',
      },
    ],
  },
  {
    role: 'municipal_planner',
    roleLabel: 'Municipal Planner',
    hazard: 'drought',
    summary: 'Link live reservoir telemetry to ward demand profiles, map tanker access bottlenecks, and reduce distribution loss in peri-urban uplands.',
    routeWarningTemplate: 'Fringe water-supply or tanker corridors fall inside illustrative deficit zones. Validate bulk delivery routing and peri-urban storage buffers.',
    actions: [
      {
        id: 'mp-drought-1',
        title: 'Integrate live reservoir and borewell piezometer feeds',
        detail: 'Replace illustrative moisture indices with real municipal storage volumes and groundwater observation wells.',
        timeframe: 'Pre-season',
        priority: 'Essential',
      },
      {
        id: 'mp-drought-2',
        title: 'Audit non-revenue water and distribution leaks',
        detail: 'Target main-line pressure drops and valve losses before dry-season demand peaks across tail-end wards.',
        timeframe: 'Routine inspection',
        priority: 'Essential',
      },
      {
        id: 'mp-drought-3',
        title: 'Validate tanker replenishment routes to fringe zones',
        detail: 'Confirm filling-point capacity, road clearance, and priority delivery sequencing for schools, PHCs, and upland habitations.',
        timeframe: 'Pre-season',
        priority: 'Recommended',
        routeDependent: true,
      },
    ],
    resources: [
      {
        name: 'Water Resources & Basin Data',
        agency: 'Ministry of Jal Shakti',
        url: 'https://jalshakti-dowr.gov.in/',
        note: 'National groundwater, conservation, and drought planning resources.',
      },
      {
        name: 'Drought Management Guidelines',
        agency: 'NDMA India',
        url: 'https://ndma.gov.in/Natural-Hazards/Drought',
        note: 'Governance framework for dry-season municipal response.',
      },
    ],
  },
  {
    role: 'school_admin',
    roleLabel: 'School Admin',
    hazard: 'cyclone',
    summary: 'Secure roofs, loose signage, and glass openings ahead of cyclonic squalls, maintain safe shelter rooms away from large windows, and follow district collector closure directives.',
    routeWarningTemplate: 'One or more school feeder corridors lie along coastal or tree-lined routes vulnerable to windblown debris during cyclone advisories. Confirm early dismissal and safe pickup points.',
    actions: [
      {
        id: 'sa-cyclone-1',
        title: 'Secure loose rooftop sheets, water-tank lids, and signage',
        detail: 'Fasten solar panels, notice boards, overhead tanks, and temporary sheds prior to peak cyclone seasons (Apr–May and Oct–Dec).',
        timeframe: 'Pre-season',
        priority: 'Essential',
      },
      {
        id: 'sa-cyclone-2',
        title: 'Designate interior shelter rooms and emergency lighting',
        detail: 'Identify ground-floor masonry rooms away from glass panes and keep charged lanterns, potable water, and first-aid kits accessible.',
        timeframe: 'Pre-season',
        priority: 'Essential',
      },
      {
        id: 'sa-cyclone-3',
        title: 'Prune overhanging tree limbs along pickup lanes',
        detail: 'Work with municipal teams to inspect brittle branches near bus bays and feeder corridors ahead of storm season.',
        timeframe: 'Routine inspection',
        priority: 'Recommended',
        routeDependent: true,
      },
      {
        id: 'sa-cyclone-4',
        title: 'Track official IMD RSMC & SDMA closure orders',
        detail: 'Disseminate only verified district collector suspension notices and confirm student headcounts before releasing buses.',
        timeframe: 'Active advisory',
        priority: 'Coordination',
      },
    ],
    resources: [
      {
        name: 'Tropical Cyclone Bulletins & Tracks',
        agency: 'IMD RSMC New Delhi',
        url: 'https://rsmcnewdelhi.imd.gov.in/',
        note: 'Official North Indian Ocean cyclone advisories, track graphics, and warnings.',
      },
      {
        name: 'Cyclone Safety Guidelines',
        agency: 'NDMA India',
        url: 'https://ndma.gov.in/Natural-Hazards/Cyclone',
        note: 'National guidance for institutional and school cyclone preparedness.',
      },
    ],
  },
  {
    role: 'household',
    roleLabel: 'Household',
    hazard: 'cyclone',
    summary: 'Prepare a 72-hour essentials kit, reinforce windows and loose terrace items, stay indoors away from coastal surge zones, and monitor official IMD RSMC bulletins.',
    routeWarningTemplate: 'Access roads near coastal stretches or tall avenue trees can become blocked by debris or power lines during cyclonic winds. Plan shelter-in-place or early relocation.',
    actions: [
      {
        id: 'hh-cyclone-1',
        title: 'Pack a 72-hour dry kit with torches, power banks & meds',
        detail: 'Store drinking water, dry rations, waterproof document pouches, battery torch, and essential medicines in an easily reachable grab bag.',
        timeframe: 'Pre-season',
        priority: 'Essential',
      },
      {
        id: 'hh-cyclone-2',
        title: 'Clear balconies, terraces, and loose outdoor items',
        detail: 'Move flower pots, tin sheets, clothes racks, and unsecured tank covers indoors whenever a depression or cyclone watch is declared.',
        timeframe: 'Active advisory',
        priority: 'Essential',
      },
      {
        id: 'hh-cyclone-3',
        title: 'Keep mobile phones charged and note official helplines',
        detail: 'Charge backup banks early and keep national emergency numbers (112 / 108) and local SDMA helpline saved offline.',
        timeframe: 'Active advisory',
        priority: 'Essential',
      },
      {
        id: 'hh-cyclone-4',
        title: 'Avoid travel during landfall & fallen-wire aftermath',
        detail: 'Remain away from glass doors and never venture out immediately after the calm eye passes; avoid downed cables and submerged lanes.',
        timeframe: 'Active advisory',
        priority: 'Coordination',
        routeDependent: true,
      },
    ],
    resources: [
      {
        name: 'Official Cyclone Warnings & Bulletins',
        agency: 'IMD RSMC New Delhi',
        url: 'https://rsmcnewdelhi.imd.gov.in/',
        note: 'Track official landfall windows, wind speeds, and coastal alerts.',
      },
      {
        name: 'Household Cyclone Do’s & Don’ts',
        agency: 'NDMA India',
        url: 'https://ndma.gov.in/Natural-Hazards/Cyclone',
        note: 'Step-by-step family safety before, during, and after a cyclone.',
      },
    ],
  },
  {
    role: 'municipal_planner',
    roleLabel: 'Municipal Planner',
    hazard: 'cyclone',
    summary: 'Coordinate early-warning shelters, pre-position tree-clearing crews along hospital feeder corridors, verify generator fuel stocks, and audit storm-surge coastal zones.',
    routeWarningTemplate: 'Primary civic and hospital feeder routes face windblown-debris or squall-flooding risk during active cyclone advisories. Pre-stage clearance teams and secondary detours.',
    actions: [
      {
        id: 'mp-cyclone-1',
        title: 'Audit cyclone shelter readiness, generators & water reserves',
        detail: 'Verify structural shutters, potable water storage, sanitation, and 72-hour diesel reserves at designated public relief halls and hospitals.',
        timeframe: 'Pre-season',
        priority: 'Essential',
      },
      {
        id: 'mp-cyclone-2',
        title: 'Pre-stage tree-clearing and power-isolation teams on lifelines',
        detail: 'Assign rapid-response crews to keep ambulance corridors to district hospitals clear of fallen poles and avenue trees.',
        timeframe: 'Active advisory',
        priority: 'Essential',
        routeDependent: true,
      },
      {
        id: 'mp-cyclone-3',
        title: 'Coordinate coastal evacuation & storm-surge advisories',
        detail: 'Align municipal announcements with IMD RSMC New Delhi cone bulletins, fisheries warnings, and SDMA coastal shelter opening triggers.',
        timeframe: 'Active advisory',
        priority: 'Coordination',
      },
      {
        id: 'mp-cyclone-4',
        title: 'Upgrade rooftop telecom, VHF & solar backup resilience',
        detail: 'Ensure ward control rooms maintain battery/VHF radio redundancy if cellular towers lose grid power during severe wind gusts.',
        timeframe: 'Routine inspection',
        priority: 'Recommended',
      },
    ],
    resources: [
      {
        name: 'RSMC New Delhi Tropical Cyclone Portal',
        agency: 'IMD RSMC New Delhi',
        url: 'https://rsmcnewdelhi.imd.gov.in/',
        note: 'Authoritative cyclone advisories, track forecasts, and storm surge bulletins.',
      },
      {
        name: 'National Cyclone Risk Mitigation Framework',
        agency: 'NDMA India',
        url: 'https://ndma.gov.in/Natural-Hazards/Cyclone',
        note: 'Municipal early-warning, shelter, and resilient infrastructure standards.',
      },
    ],
  },
];

export function getPreparednessGuide(role, hazard) {
  return (
    PREPAREDNESS_GUIDES.find((g) => g.role === role && g.hazard === hazard) ||
    PREPAREDNESS_GUIDES[0]
  );
}
