import { getSupabaseAdmin } from './_lib/supabase.js';

const ALLOWED_HAZARDS = new Set(['heat', 'flood', 'drought', 'cyclone']);
const ALLOWED_STATUSES = new Set(['pending', 'verified', 'rejected']);

export async function GET(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const requestedStatus = (url.searchParams.get('status') || 'verified').toLowerCase();
  const status = ALLOWED_STATUSES.has(requestedStatus) ? requestedStatus : 'verified';
  const districtId = url.searchParams.get('district_id')?.trim() || '';

  try {
    const supabase = getSupabaseAdmin();
    let query = supabase
      .from('hazard_reports')
      .select('id, district_id, hazard_type, summary, lat, lng, status, created_at')
      .eq('status', status)
      .order('created_at', { ascending: false })
      .limit(100);

    if (districtId) {
      query = query.eq('district_id', districtId);
    }

    const { data, error } = await query;
    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json(
      {
        is_authoritative: false,
        verified_only: status === 'verified',
        reports: data ?? [],
      },
      { headers: { 'X-Content-Type-Options': 'nosniff' } }
    );
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : 'Database unavailable' },
      { status: 503 }
    );
  }
}

export async function POST(req: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const district_id = typeof body.district_id === 'string' ? body.district_id.trim() : '';
  const hazard_type = typeof body.hazard_type === 'string' ? body.hazard_type.trim().toLowerCase() : '';
  const summary = typeof body.summary === 'string' ? body.summary.trim() : '';
  const lat = typeof body.lat === 'number' && Number.isFinite(body.lat) ? body.lat : null;
  const lng = typeof body.lng === 'number' && Number.isFinite(body.lng) ? body.lng : null;

  if (!district_id || !ALLOWED_HAZARDS.has(hazard_type) || summary.length < 3 || summary.length > 1000) {
    return Response.json(
      { error: 'Provide valid district_id, hazard_type (heat|flood|drought|cyclone), and summary (3–1000 chars).' },
      { status: 400 }
    );
  }

  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('hazard_reports')
      .insert({
        district_id,
        hazard_type,
        summary,
        lat,
        lng,
        status: 'pending', // Always unverified on intake
      })
      .select('id, district_id, hazard_type, summary, lat, lng, status, created_at')
      .single();

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json(
      {
        is_authoritative: false,
        moderation_note: 'Submitted as pending/unverified. Does not modify official or baseline district data.',
        report: data,
      },
      { status: 201, headers: { 'X-Content-Type-Options': 'nosniff' } }
    );
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : 'Database unavailable' },
      { status: 503 }
    );
  }
}
