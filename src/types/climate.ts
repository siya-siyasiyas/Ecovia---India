export type HazardType = 'heat' | 'flood' | 'drought' | 'cyclone';

export type NavSection =
  | 'overview'
  | 'explorer'
  | 'infrastructure'
  | 'exposure'
  | 'preparedness'
  | 'sources';

export type UserRole = 'school_admin' | 'household' | 'municipal_planner';

export type ConfidenceLevel =
  | 'HIGH CONFIDENCE'
  | 'LIMITED COVERAGE'
  | 'LOW CONFIDENCE'
  | 'REQUIRES GIS VERIFICATION'
  | 'ILLUSTRATIVE DATA';

export type ExposureStatus = 'exposed' | 'potential' | 'outside';

export type FacilityType =
  | 'hospital'
  | 'school'
  | 'water'
  | 'shelter'
  | 'transit'
  | 'civic';

export interface LatLngTuple {
  lat: number;
  lng: number;
}

export interface HazardMetadata {
  hazard: HazardType;
  label: string;
  headlineIndicator: string;
  indicatorUnit: string;
  indicatorValue: number;
  dataClass: 'Historical Reference' | 'Modelled Estimate' | 'Illustrative Data';
  confidence: ConfidenceLevel;
  coverageStatus: string;
  gisVerification: ConfidenceLevel;
  sourceName: string;
  sourceUrl: string;
  referencePeriod: string;
  lastUpdated: string;
  uncertaintyNote: string;
  summary: string;
}

export interface ReferenceZone {
  id: string;
  name: string;
  hazard: HazardType;
  classification:
    | 'Illustrative Reference Zone'
    | 'Low-Lying Drainage Basin'
    | 'Urban Heat Corridor'
    | 'Surface Water Deficit Area'
    | 'Coastal Cyclone Exposure Zone';
  description: string;
  sourceNote: string;
  coordinates: [number, number][];
}

export interface MonthlyClimatePoint {
  month: string;
  season: 'Winter' | 'Summer' | 'Monsoon' | 'Post-Monsoon';
  avgMaxTempC: number;
  baselineMaxTempC: number;
  rainfallMm: number;
  baselineRainfallMm: number;
  moistureIndex: number; // Illustrative reference moisture balance (-2.0 dry to +2.0 wet)
  heatAlertDays: number;
}

export interface DataGapItem {
  id: string;
  area: string;
  hazard: HazardType | 'all';
  badge: ConfidenceLevel;
  reason: string;
  impact: string;
  nextStep: string;
}

export interface DistrictRecord {
  id: string;
  name: string;
  state: string;
  regionLabel: string;
  center: LatLngTuple;
  defaultZoom: number;
  elevationRangeM: string;
  populationNote: string;
  referencePeriod: string;
  lastUpdated: string;
  overallCoverageStatus: string;
  climateBrief: string;
  datasetNotice: string;
  hazards: Record<HazardType, HazardMetadata>;
  referenceZones: ReferenceZone[];
  monthlySeries: MonthlyClimatePoint[];
  dataGaps: DataGapItem[];
}

export interface FeederCorridor {
  id: string;
  name: string;
  roadType: string;
  coordinates: [number, number][];
  exposedHazards: HazardType[];
  note: string;
  verificationStatus: ConfidenceLevel;
}

export interface FacilityExposureRecord {
  directExposure: ExposureStatus;
  directNote: string;
  routeExposure: ExposureStatus;
  routeNote: string;
  recommendedAction: string;
  confidence: ConfidenceLevel;
}

export interface FacilityRecord {
  id: string;
  districtId: string;
  name: string;
  name_i18n?: Partial<Record<'en' | 'hi' | 'te' | 'ta' | 'bn' | 'mr', string>>;
  type: FacilityType;
  wardOrArea: string;
  coordinates: LatLngTuple;
  coordinateSource: 'Approximate Landmark Reference' | 'Illustrative Demonstration Coordinate';
  verificationStatus: ConfidenceLevel;
  servingNote: string;
  exposure: Record<HazardType, FacilityExposureRecord>;
  feederCorridor: FeederCorridor;
  feeder_i18n?: Partial<Record<'en' | 'hi' | 'te' | 'ta' | 'bn' | 'mr', string>>;
}

export interface PreparednessAction {
  id: string;
  title: string;
  detail: string;
  timeframe: 'Pre-season' | 'Routine inspection' | 'Active advisory';
  priority: 'Essential' | 'Recommended' | 'Coordination';
  routeDependent?: boolean;
}

export interface OfficialResource {
  name: string;
  agency: string;
  url: string;
  note: string;
}

export interface PreparednessGuide {
  role: UserRole;
  roleLabel: string;
  hazard: HazardType;
  summary: string;
  routeWarningTemplate: string;
  actions: PreparednessAction[];
  resources: OfficialResource[];
}

export interface LiveWeatherData {
  temperatureC: number;
  humidityPct: number;
  precipitationMm: number;
  windSpeedKmh: number;
  weatherCode: number;
  observedAt: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface DatasetSourceEntry {
  id: string;
  name: string;
  organization: string;
  hazardScope: string;
  dataType:
    | 'Historical Observation'
    | 'Reference Indicator'
    | 'Modelled Estimate'
    | 'Illustrative Sample'
    | 'Live Observation'
    | 'Live Advisory Feed'
    | 'External Map Overlay';
  spatialResolution: string;
  referencePeriod: string;
  lastUpdated: string;
  confidence: ConfidenceLevel;
  url: string;
  limitation: string;
}

export interface DistrictComputedMetrics {
  facilitiesMonitored: number;
  directExposureCount: number;
  routeBottleneckCount: number;
  routeOnlyExposureCount: number;
  gisVerifiedCount: number;
  requiresVerificationCount: number;
  coverageLabel: string;
}

export type CycloneKind = 'active_cyclone' | 'potential_formation';

export type CycloneBasin =
  | 'Bay of Bengal'
  | 'Arabian Sea'
  | 'North Indian Ocean';

export type AlertSeverity = 'Red' | 'Orange' | 'Green' | 'Watch';

export interface CycloneTrackPoint {
  lat: number;
  lng: number;
  timestamp: string;
  windKmh?: number;
  category?: string;
  kind: 'past' | 'current' | 'forecast';
}

export interface CycloneEvent {
  id: string;
  name: string;
  kind: CycloneKind;
  source: 'gdacs' | 'sample';
  basin: CycloneBasin;
  alertLevel: AlertSeverity;
  category: string;
  windSpeedKmh: number;
  centralPressureHpa?: number;
  coordinates: LatLngTuple;
  windRadiusKm: number;
  movementLabel?: string;
  timestamp: string;
  advisoryUrl: string;
  summary: string;
  isIllustrative: boolean;
  track: CycloneTrackPoint[];
}

export type GdacsEventCode = 'TC' | 'FL' | 'EQ' | 'WF' | 'DR' | 'VO';

export interface GdacsAlertEvent {
  id: string;
  eventType: GdacsEventCode;
  name: string;
  description: string;
  alertLevel: 'Red' | 'Orange' | 'Green';
  country: string;
  coordinates: LatLngTuple;
  timestamp: string;
  severityText: string;
  url: string;
  isIllustrative: boolean;
}

export type DisasterFeedSource = 'live' | 'cache' | 'offline-cache';

export interface DisasterFeedResult {
  cyclones: CycloneEvent[];
  alerts: GdacsAlertEvent[];
  source: DisasterFeedSource;
  fetchedAt: number;
  ageMinutes: number;
  isStale: boolean;
  errorMessage?: string;
}

export type PinType = 'home' | 'school' | 'workplace';

export type PinSource = 'gps' | 'map' | 'city';

export type PinRiskTier = 'low' | 'moderate' | 'elevated' | 'high';

export interface PinnedPlace {
  id: string;
  type: PinType;
  label: string;
  coordinates: LatLngTuple;
  districtId?: string;
  source: PinSource;
  createdAt: number;
}
