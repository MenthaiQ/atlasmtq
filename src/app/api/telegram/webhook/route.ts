import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  const update = await req.json()
  const msg = update.message

  if (msg?.text?.startsWith('/start')) {
    await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: msg.chat.id,
        text: 'Добро пожаловать в Атлас русской хтони. Нажмите «Открыть атлас», и вход выполнится автоматически.',
        reply_markup: {
          inline_keyboard: [
            [{ text: 'Открыть атлас', web_app: { url: 'https://atlasmtq.vercel.app/login' } }],
          ],
        },
      }),
    })
  }

  return NextResponse.json({ ok: true })
}