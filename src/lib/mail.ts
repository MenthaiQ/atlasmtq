import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function sendMail(to: string, subject: string, html: string) {
  if (!process.env.RESEND_API_KEY) {
    console.warn('RESEND_API_KEY не задан, письмо не отправлено:', subject)
    return
  }
  const { error } = await resend.emails.send({
    from: process.env.MAIL_FROM ?? 'Атлас <onboarding@resend.dev>',
    to,
    subject,
    html,
  })
  if (error) console.error('Ошибка отправки письма:', error)
}