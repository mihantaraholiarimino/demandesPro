import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Lock } from 'lucide-react'
import { login } from '../services/authService'

const champClasses =
  'w-full rounded-lg border border-line bg-white px-4 py-3.5 text-sm placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-primary'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [afficherMotDePasse, setAfficherMotDePasse] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 422) {
        setError('Email ou mot de passe incorrect')
      } else {
        setError('Serveur injoignable, réessayez plus tard')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-page px-4 py-10 text-ink">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-xl font-bold text-white">
            D
          </div>
          <span className="text-2xl font-normal">DemandesPro</span>
        </div>

        {/* Carte du formulaire */}
        <div className="mt-8 rounded-xl border border-line bg-white p-8 shadow-sm">
          <h1 className="text-center text-3xl font-medium">Bienvenue !</h1>
          <p className="mt-2 text-center text-muted">
            Connectez-vous à votre espace DemandesPro.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="vous@entreprise.fr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={`${champClasses} mt-2`}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium">
                Mot de passe
              </label>
              <div className="relative mt-2">
                <input
                  id="password"
                  type={afficherMotDePasse ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Saisissez votre mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className={`${champClasses} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setAfficherMotDePasse(!afficherMotDePasse)}
                  aria-label={
                    afficherMotDePasse
                      ? 'Masquer le mot de passe'
                      : 'Afficher le mot de passe'
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
                >
                  {afficherMotDePasse ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="rounded-lg bg-danger-soft px-4 py-3 text-sm text-danger">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3.5 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Connexion...' : 'Connexion'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="mt-6 flex items-center justify-center gap-2 text-xs text-muted">
            <Lock size={14} />
            Votre espace, en toute sécurité.
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-muted">© 2026 DemandesPro</p>
      </div>
    </div>
  )
}

export default Login