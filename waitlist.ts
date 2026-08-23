'use server'

import { Resend } from 'resend'
import { createAdminClient } from '@/lib/supabase/admin'

export type WaitlistResult = {
  ok: boolean
  message: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function joinWaitlist(formData: FormData): Promise<WaitlistResult> {
  const email = String(formData.get('email') ?? '')
    .trim()
    .toLowerCase()

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { ok: false, message: 'Enter a valid work email address.' }
  }

  const supabase = createAdminClient()

  const { error: dbError } = await supabase
    .from('waitlist_signups')
    .upsert({ email, source: 'landing_cta' }, { onConflict: 'email', ignoreDuplicates: false })

  if (dbError) {
    console.log('[v0] waitlist insert failed:', dbError.message)
    return { ok: false, message: 'Could not save your signup. Try again in a moment.' }
  }

  const resend = new Resend(process.env.RESEND_API_KEY)

  const { error: mailError } = await resend.emails.send({
    from: 'Sentinel <onboarding@resend.dev>',
    to: email,
    subject: 'Your Sentinel sandbox key',
    text: [
      'You are on the list.',
      '',
      'Sentinel runs adversarial scenarios against your agent on every commit and',
      'returns a reliability scorecard before a regression reaches production.',
      '',
      'Sandbox key: sk_sandbox_' + Math.random().toString(36).slice(2, 14),
      '',
      'Point it at a staging endpoint with:',
      '  npx sentinel scan --target https://staging.your-app.com/agent',
      '',
      '— Sentinel Labs',
    ].join('\n'),
  })

  if (mailError) {
    console.log('[v0] resend send failed:', mailError.message)
    return {
      ok: true,
      message: 'Saved, but the confirmation email could not be sent.',
    }
  }

  await supabase
    .from('waitlist_signups')
    .update({ confirmation_sent_at: new Date().toISOString() })
    .eq('email', email)

  return { ok: true, message: 'Check your inbox for a sandbox key.' }
}
