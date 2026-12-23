import districts from '../src/data/districts.json' with { type: 'json' };

type HazardKey = 'heat' | 'flood' | 'drought' | 'cyclone';

interface RawHazard {
  label: string;
  headlineIndicator: string;
  indicatorUnit: string;
  indicatorValue: number;
  dataClass: string;
  confidence: string;
  referencePeriod: string;
  lastUpdated: string;
}

interface RawDistrict {
  id: string;
  name: string;
  state: string;
  center: { lat: number; lng: number };
  referencePeriod: string;
  lastUpdated: string;
  hazards: Partial<Record<HazardKey, RawHazard>>;
}

const HAZARDS: HazardKey[] = ['heat', 'flood', 'drought', 'cyclone'];

export const CLIMATE_SNAPSHOT_CACHE_CONTROL =
  'public, max-age=300, s-maxage=900, stale-while-revalidate=3600';

export function buildClimateSnapshot() {
  const records = districts as unknown as RawDistrict[];
  return {
    is_authoritative: false,
    schema_version: 1,
    generated_at: new Date().toISOString(),
    data_class: 'Illustrative Data',
    notice:
      'Illustrative planning baseline (1991–2020 structure · 2019–2024 demo). Not an official IMD, CWC, or NDMA product. Follow IMD / SDMA orders during emergencies.',
    official_sources: {
      imd: 'https://mausam.imd.gov.in/',
      imd_rsmc: 'https://rsmcnewdelhi.imd.gov.in/',
      ndma: 'https://ndma.gov.in/',
    },
    districts: records.map((d) => ({
      id: d.id,
      name: d.name,
      state: d.state,
      center: d.center,
      reference_period: d.referencePeriod,
      last_updated: d.lastUpdated,
      hazards: Object.fromEntries(
        HAZARDS.flatMap((key) => {
          const h = d.hazards[key];
          if (!h) return [];
          return [
            [
              key,
              {
                indicator: h.headlineIndicator,
                value: h.indicatorValue,
                unit: h.indicatorUnit,
                data_class: h.dataClass,
                confidence: h.confidence,
              },
            ],
          ];
        })
      ),
    })),
  };
}

export function GET(): Response {
  return Response.json(buildClimateSnapshot(), {
    headers: {
      'Cache-Control': CLIMATE_SNAPSHOT_CACHE_CONTROL,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
