import { supabaseAdmin } from '../../../lib/supabase';
import { isAdminAuthorized } from '../../../lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
  if (!isAdminAuthorized(req)) return res.status(401).json({ error: 'Unauthorized' });

  const { data: sessions, error: sessErr } = await supabaseAdmin
    .from('sessions')
    .select('*')
    .order('created_at', { ascending: false });
  if (sessErr) return res.status(500).json({ error: sessErr.message });

  const { data: attendance, error: attErr } = await supabaseAdmin
    .from('attendance')
    .select('*')
    .order('timestamp', { ascending: false });
  if (attErr) return res.status(500).json({ error: attErr.message });

  res.status(200).json({ sessions, attendance });
}
