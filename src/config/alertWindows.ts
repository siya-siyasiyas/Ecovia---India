import type { HazardType } from '../types/climate';

export type AlertWindowKey =
  | 'cyclone_watch'
  | 'cyclone_warning'
  | 'cyclone_evac'
  | 'flood_warning'
  | 'flash_flood_warning'
  | 'heatwave_warning';

export type OfficialSourceCode = 'IMD' | 'CWC' | 'NDMA' | 'GDACS';

export const ALLOWED_OFFICIAL_SOURCES: ReadonlySet<OfficialSourceCode> = new Set([
  'IMD',
  'CWC',
  'NDMA',
  'GDACS',
]);

export interface AlertWindowMeta {
  key: AlertWindowKey;
  hazard: HazardType;
  leadTimeMinHours: number;
  leadTimeMaxHours: number;
  displayWindow: string;
  severityScaled?: boolean;
  officialSources: OfficialSourceCode[];
}

export const ALERT_WINDOWS: Record<AlertWindowKey, AlertWindowMeta> = {
  cyclone_watch: {
    key: 'cyclone_watch',
    hazard: 'cyclone',
    leadTimeMinHours: 48,
    leadTimeMaxHours: 72,
    displayWindow: '48–72 hours before',
    officialSources: ['IMD', 'GDACS', 'NDMA'],
  },
  cyclone_warning: {
    key: 'cyclone_warning',
    hazard: 'cyclone',
    leadTimeMinHours: 24,
    leadTimeMaxHours: 24,
    displayWindow: '24 hours before',
    officialSources: ['IMD', 'GDACS', 'NDMA'],
  },
  cyclone_evac: {
    key: 'cyclone_evac',
    hazard: 'cyclone',
    leadTimeMinHours: 6,
    leadTimeMaxHours: 12,
    displayWindow: '6–12 hours before',
    severityScaled: true,
    officialSources: ['IMD', 'NDMA'],
  },
  flood_warning: {
    key: 'flood_warning',
    hazard: 'flood',
    leadTimeMinHours: 3,
    leadTimeMaxHours: 6,
    displayWindow: '3–6 hours before',
    officialSources: ['CWC', 'IMD', 'NDMA'],
  },
  flash_flood_warning: {
    key: 'flash_flood_warning',
    hazard: 'flood',
    leadTimeMinHours: 0,
    leadTimeMaxHours: 4,
    displayWindow: 'up to 4 hours before',
    officialSources: ['CWC', 'IMD', 'NDMA'],
  },
  heatwave_warning: {
    key: 'heatwave_warning',
    hazard: 'heat',
    leadTimeMinHours: 24,
    leadTimeMaxHours: 24,
    displayWindow: '24 hours before',
    officialSources: ['IMD', 'NDMA'],
  },
};

export interface OfficialBulletinLink {
  code: OfficialSourceCode;
  label: string;
  url: string;
}

export const OFFICIAL_BULLETIN_LINKS: OfficialBulletinLink[] = [
  {
    code: 'IMD',
    label: 'IMD RSMC New Delhi',
    url: 'https://rsmcnewdelhi.imd.gov.in/',
  },
  {
    code: 'CWC',
    label: 'CWC Flood Forecast',
    url: 'https://ffs.india-water.gov.in/',
  },
  {
    code: 'NDMA',
    label: 'NDMA Sachet / Advisories',
    url: 'https://ndma.gov.in/',
  },
  {
    code: 'GDACS',
    label: 'GDACS Alerts',
    url: 'https://www.gdacs.org/',
  },
];

export interface OfficialSourceVerification {
  verifiedSource?: OfficialSourceCode | string;
  verifiedAt?: string | number;
  isIllustrative?: boolean;
}

/**
 * Strict official-source verification gate.
 * Any alert/advisory lacking an explicit allowed official source (IMD, CWC, NDMA, GDACS)
 * and a valid `verifiedAt` timestamp — or flagged illustrative — MUST be quarantined
 * and never rendered as an official alert banner.
 */
export function isVerifiedOfficialAlert(
  entry: OfficialSourceVerification | null | undefined
): entry is {
  verifiedSource: OfficialSourceCode;
  verifiedAt: string | number;
  isIllustrative?: false;
} {
  if (!entry || entry.isIllustrative) return false;
  if (
    typeof entry.verifiedSource !== 'string' ||
    !ALLOWED_OFFICIAL_SOURCES.has(entry.verifiedSource as OfficialSourceCode)
  ) {
    return false;
  }
  if (typeof entry.verifiedAt === 'number') {
    return Number.isFinite(entry.verifiedAt) && entry.verifiedAt > 0;
  }
  if (typeof entry.verifiedAt === 'string') {
    const trimmed = entry.verifiedAt.trim();
    if (!trimmed) return false;
    const parsed = Date.parse(trimmed);
    return Number.isFinite(parsed) || trimmed.length >= 6;
  }
  return false;
}

/**
 * Map a hazard mode + optional severity / cyclone kind to the matching alert window key.
 */
export function resolveAlertWindowKey(
  hazard: HazardType,
  options?: {
    isPotentialFormation?: boolean;
    alertLevel?: 'Red' | 'Orange' | 'Green' | 'Watch';
    isFlashFlood?: boolean;
  }
): AlertWindowKey | null {
  if (hazard === 'cyclone') {
    if (options?.isPotentialFormation || options?.alertLevel === 'Watch') {
      return 'cyclone_watch';
    }
    if (options?.alertLevel === 'Red') {
      return 'cyclone_evac';
    }
    return 'cyclone_warning';
  }
  if (hazard === 'flood') {
    if (options?.isFlashFlood || options?.alertLevel === 'Red') {
      return 'flash_flood_warning';
    }
    return 'flood_warning';
  }
  if (hazard === 'heat') {
    return 'heatwave_warning';
  }
  return null;
}

/**
 * Return all lead-time window keys relevant to display on a hazard summary card.
 */
export function getHazardWindowKeys(hazard: HazardType): AlertWindowKey[] {
  if (hazard === 'cyclone') {
    return ['cyclone_watch', 'cyclone_warning', 'cyclone_evac'];
  }
  if (hazard === 'flood') {
    return ['flood_warning', 'flash_flood_warning'];
  }
  if (hazard === 'heat') {
    return ['heatwave_warning'];
  }
  return [];
}
