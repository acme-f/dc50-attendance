import { supabaseAdmin } from '../../../lib/supabase';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { token, sap_code } = req.body;
  if (!token || !sap_code) {
    return res.status(400).json({ error: 'token and sap_code are required' });
  }

  // 1. Find the session for this QR token
  const { data: session, error: sessErr } = await supabaseAdmin
    .from('sessions')
    .select('*')
    .eq('token', token)
    .single();

  if (sessErr || !session) {
    return res.status(404).json({ error: 'This QR code is invalid.' });
  }
  if (!session.is_open) {
    return res.status(400).json({ error: 'This session is closed. Attendance can no longer be marked.' });
  }

  // 2. Prevent duplicate marking by the same SAP code for the same session
  const cleanSap = sap_code.trim().toUpperCase();
  const { data: existing } = await supabaseAdmin
    .from('attendance')
    .select('id')
    .eq('session_id', session.id)
    .eq('sap_code', cleanSap)
    .maybeSingle();

  if (existing) {
    return res.status(200).json({ ok: true, message: 'You are already marked present for this session.' });
  }

  // 3. Insert attendance record
  const { error: insertErr } = await supabaseAdmin
    .from('attendance')
    .insert({ session_id: session.id, sap_code: cleanSap });

  if (insertErr) return res.status(500).json({ error: insertErr.message });

  res.status(200).json({ ok: true, message: `Attendance marked for ${session.week_label}.` });
}
