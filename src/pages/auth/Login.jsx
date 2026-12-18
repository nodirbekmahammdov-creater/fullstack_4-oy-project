import { useState } from 'react'

function Login() {
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const loginbase = {
      login: formData.get('login'),
      password: formData.get('password'),
    }

    try {
      const res = await fetch('https://blogify-oquvchi.vercel.app/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginbase),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || data.error || 'Login yoki parol noto‘g‘ri.')
      }

      if (!data.token) {
        throw new Error('Server token qaytarmadi.')
      }

      localStorage.setItem('token', data.token)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login vaqtida xatolik yuz berdi.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-100 px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-white/80 bg-white p-8 shadow-xl shadow-indigo-950/10 sm:p-10">
        <div className="mb-8 text-center">
          <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-xl font-bold text-indigo-700">
            B
          </span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Xush kelibsiz
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Hisobingizga kirish uchun ma’lumotlaringizni kiriting.
          </p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Login
            <input
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              type="text"
              name="login"
              placeholder="Loginingizni kiriting"
              autoComplete="username"
              required
            />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Parol
            <input
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              type="password"
              name="password"
              placeholder="Parolingizni kiriting"
              autoComplete="current-password"
              required
            />
          </label>
          {error && (
            <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
              {error}
            </p>
          )}
          <button
            className="mt-1 w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white shadow-md shadow-indigo-600/20 transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-200 disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Tekshirilmoqda...' : 'Kirish'}
          </button>
        </form>
      </section>
    </div>
  )
}

export default Login
