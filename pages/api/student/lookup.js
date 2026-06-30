import { supabaseAdmin } from '../../../lib/supabase';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { sap_code } = req.body;
  if (!sap_code) return res.status(400).json({ error: 'sap_code is required' });

  const cleanSap = sap_code.trim().toUpperCase();

  const { data, error } = await supabaseAdmin
    .from('attendance')
    .select('timestamp, sessions(week_label)')
    .eq('sap_code', cleanSap)
    .order('timestamp', { ascending: false });

  if (error) return res.status(500).json({ error: error.message });

  res.status(200).json({ records: data });
}
