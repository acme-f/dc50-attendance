import { supabaseAdmin } from '../../../lib/supabase';
import { isAdminAuthorized } from '../../../lib/auth';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (!isAdminAuthorized(req)) return res.status(401).json({ error: 'Unauthorized' });

  const { session_id } = req.body;
  if (!session_id) return res.status(400).json({ error: 'session_id is required' });

  const { error } = await supabaseAdmin
    .from('sessions')
    .update({ is_open: false })
    .eq('id', session_id);

  if (error) return res.status(500).json({ error: error.message });
  res.status(200).json({ ok: true });
}
