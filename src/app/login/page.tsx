import Link from 'next/link'
import TelegramLogin from '@/components/TelegramLogin'
import WebAppLogin from '@/components/WebAppLogin'
import EmailAuthForm from '@/components/EmailAuthForm'

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#111111] px-5 pt-[calc(env(safe-area-inset-top)+2rem)] text-gray-200">
      <div className="mx-auto max-w-md">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-300">
          ← На главную
        </Link>
        <h1 className="mt-6 text-2xl font-bold text-white">Войти</h1>
        <p className="mt-3 text-gray-400">
          Имя необязательно: на карте и в ленте показываются никнейм и регион.
        </p>

        <div className="mt-8">
          <EmailAuthForm />
        </div>

        <WebAppLogin />

        <div className="mt-10 border-t border-gray-800 pt-6">
          <p className="mb-3 text-sm text-gray-500">Или через Telegram</p>
          <TelegramLogin botName={process.env.NEXT_PUBLIC_BOT_USERNAME ?? ''} />
        </div>
      </div>
    </main>
  )
}