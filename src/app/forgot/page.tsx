import Link from 'next/link'
import ForgotForm from '@/components/ForgotForm'

export default function ForgotPage() {
  return (
    <main className="min-h-screen bg-[#111111] px-5 pt-[calc(env(safe-area-inset-top)+2rem)] pb-16 text-gray-200">
      <div className="mx-auto max-w-md">
        <Link href="/login" className="text-sm text-gray-500 hover:text-gray-300">← Ко входу</Link>
        <h1 className="mt-6 text-2xl font-bold text-white">Восстановление пароля</h1>
        <div className="mt-8"><ForgotForm /></div>
      </div>
    </main>
  )
}