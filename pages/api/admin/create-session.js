import { supabaseAdmin } from '../../../lib/supabase';
import { isAdminAuthorized } from '../../../lib/auth';
import crypto from 'crypto';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (!isAdminAuthorized(req)) return res.status(401).json({ error: 'Unauthorized' });

  const { week_label } = req.body;
  if (!week_label) return res.status(400).json({ error: 'week_label is required' });

  const token = crypto.randomBytes(8).toString('hex');

  const { data, error } = await supabaseAdmin
    .from('sessions')
    .insert({ week_label, token, is_open: true })
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });

  // Build the absolute URL the QR code should point to
  const protocol = req.headers['x-forwarded-proto'] || 'https';
  const host = req.headers.host;
  const attendUrl = `${protocol}://${host}/attend/${token}`;

  res.status(200).json({ session: data, attendUrl });
}
