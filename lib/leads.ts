/**
 * Woodlem admissions leads system (Supabase).
 * The anon key is a public, browser-safe key — row-level security on the `leads`
 * table must only allow INSERT for the anon role (no SELECT/UPDATE/DELETE).
 */
export const leads = {
  supabaseUrl: 'https://ocqpgugamplyidgmkxsw.supabase.co',
  supabaseAnonKey:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9jcXBndWdhbXBseWlkZ21reHN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE5NjI5MDYsImV4cCI6MjA5NzUzODkwNn0.UO-x3qkLWqzDWDuahV2W3BiCPTi_GtsRuM1MG5oUaWk',
  schoolId: '7a1c5e20-4b8d-4f3a-9c61-2e5d0b8a9f17', // Woodlem Park School, Ras Al-Khaimah (migration 0035)
};

export type Lead = {
  school_id: string;
  full_name: string;
  phone: string;
  email: string;
  student_name: string;
  grade_applying: string;
  last_school_location: string;
};

/** Inserts a lead via Supabase's REST API (no extra npm package needed). */
export async function submitLead(lead: Omit<Lead, 'school_id'>): Promise<void> {
  const res = await fetch(`${leads.supabaseUrl}/rest/v1/leads`, {
    method: 'POST',
    headers: {
      apikey: leads.supabaseAnonKey,
      Authorization: `Bearer ${leads.supabaseAnonKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify([{ school_id: leads.schoolId, ...lead }]),
  });
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.message) message = body.message;
    } catch {}
    throw new Error(message);
  }
}

/** The leads system stores kindergarten grades as "KG - 1" / "KG - 2". */
export const toLeadGrade = (grade: string) => grade.replace(/^KG\s*(\d)$/, 'KG - $1');
