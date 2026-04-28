import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center">
        <h1 className="text-6xl font-bold text-cyan-400">404</h1>
        <h2 className="mt-4 text-2xl font-bold text-white">Page Not Found</h2>
        <p className="mt-2 text-slate-400">
          The page you are looking for does not exist.
        </p>

        <Link
          to="/dashboard"
          className="mt-6 inline-block rounded-xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  )
}

export default NotFound