import districts from '../../src/data/districts.json' with { type: 'json' };
import { getSupabaseAdmin } from '../_lib/supabase.js';

function isAuthorized(req: Request): boolean {
  const secret = process.env.INGEST_CRON_SECRET;
  if (!secret) return false;
  const authHeader = req.headers.get('authorization') || '';
  return authHeader === `Bearer ${secret}`;
}

async function runIngest(): Promise<Response> {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from('snapshot_runs')
      .insert({
        source_name: 'imd-ndma-demo-seed',
        is_authoritative: false,
        data_class: 'Illustrative Data',
        payload: { districts },
      })
      .select('id, source_name, fetched_at, is_authoritative, data_class')
      .single();

    if (error) {
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ status: 'ingested', snapshot: data }, { status: 201 });
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : 'Ingestion failed' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request): Promise<Response> {
  if (!isAuthorized(req)) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return runIngest();
}

export async function GET(req: Request): Promise<Response> {
  if (!isAuthorized(req)) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return runIngest();
}
