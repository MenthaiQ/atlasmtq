import Script from 'next/script'
import Link from 'next/link'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams

  return (
    <main className="min-h-screen bg-[#111111] px-5 pt-[calc(env(safe-area-inset-top)+2rem)] text-gray-200">
      <div className="mx-auto max-w-md">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-300">
          ← На главную
        </Link>
        <h1 className="mt-6 text-2xl font-bold text-white">Войти</h1>
        <p className="mt-3 text-gray-400">
          Вход через Telegram. Имя необязательно: на карте и в ленте показываются никнейм и регион.
        </p>

        {error && (
          <p className="mt-4 rounded-lg bg-red-950 px-4 py-2 text-sm text-red-200">
            Не удалось проверить вход. Попробуйте ещё раз.
          </p>
        )}

        <div className="mt-8">
          <Script
            src="https://telegram.org/js/telegram-widget.js?22"
            strategy="afterInteractive"
            data-telegram-login={process.env.NEXT_PUBLIC_BOT_USERNAME}
            data-size="large"
            data-userpic="false"
            data-request-access="write"
            data-auth-url="/api/auth/telegram"
          />
        </div>
      </div>
    </main>
  )
}