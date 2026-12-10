import { Resend } from 'resend'

export async function sendMail(to: string, subject: string, html: string) {
  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.warn('RESEND_API_KEY не задан, письмо не отправлено:', subject)
    return
  }
  const resend = new Resend(key)
  const { error } = await resend.emails.send({
    from: process.env.MAIL_FROM ?? 'Атлас <onboarding@resend.dev>',
    to,
    subject,
    html,
  })
  if (error) console.error('Ошибка отправки письма:', error)
}