
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  Trophy,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  User,
  Hash,
  CheckCircle,
} from 'lucide-react'
import Toast from '@/components/Toast'

export default function RegisterPage() {
  const router = useRouter()

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)
  const [step, setStep] = useState(1)

  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    dreamLeagueId: '',
    email: '',
    password: ''
  })

  const [errors, setErrors] = useState({})

  const [touched, setTouched] = useState({})

  const [termsAccepted, setTermsAccepted] = useState(false)

  // =========================
  // REGEX PATTERNS
  // =========================

  const fullNameRegex = /^[A-Za-z]+(?:[ '-][A-Za-z]+)+$/

  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/

  const playerIdRegex = /^DL-\d{7}$/

  const emailRegex =
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/

  // =========================
  // PASSWORD REQUIREMENTS
  // =========================

  const passwordRequirements = {
    minLength: formData.password.length >= 8,
    uppercase: /[A-Z]/.test(formData.password),
    number: /[0-9]/.test(formData.password),
    special: /[^A-Za-z0-9]/.test(formData.password)
  }

  const passwordIsValid =
    passwordRequirements.minLength &&
    passwordRequirements.uppercase &&
    passwordRequirements.number &&
    passwordRequirements.special

  // =========================
  // VALIDATE INDIVIDUAL FIELD
  // =========================

  const validateField = (field, value = formData[field]) => {
    let error = ''

    switch (field) {
      case 'fullName':
        if (!value.trim()) {
          error = 'Full name is required.'
        } else if (!fullNameRegex.test(value.trim())) {
          error = 'Enter your first and last name.'
        }
        break

      case 'username':
        if (!value.trim()) {
          error = 'Username is required.'
        } else if (!usernameRegex.test(value.trim())) {
          error =
            'Username must be 3–20 characters and contain only letters, numbers, or underscores.'
        }
        break

      case 'dreamLeagueId':
        if (!value.trim()) {
          error = 'TournaX Player ID is required.'
        } else if (!playerIdRegex.test(value.trim())) {
          error = 'Player ID must be in the format DL-1234567.'
        }
        break

      case 'email':
        if (!value.trim()) {
          error = 'Email address is required.'
        } else if (!emailRegex.test(value.trim())) {
          error = 'Enter a valid email address.'
        }
        break

      case 'password':
        if (!value) {
          error = 'Password is required.'
        } else if (!passwordIsValid) {
          error = 'Password does not meet all the requirements.'
        }
        break

      default:
        break
    }

    setErrors((prev) => ({
      ...prev,
      [field]: error
    }))

    return !error
  }

  // =========================
  // HANDLE INPUT CHANGE
  // =========================

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }))

    // Validate while typing only after
    // the user has interacted with the field.
    if (touched[field]) {
      validateField(field, value)
    }
  }

  // =========================
  // HANDLE INPUT BLUR
  // =========================

  const handleBlur = (field) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true
    }))

    validateField(field)
  }

  // =========================
  // VALIDATE CURRENT STEP
  // =========================

  const validateStep = () => {
    let fields = []

    if (step === 1) {
      fields = ['fullName', 'username']
    }

    if (step === 2) {
      fields = ['dreamLeagueId', 'email']
    }

    if (step === 3) {
      fields = ['password']
    }

    let isValid = true

    fields.forEach((field) => {
      setTouched((prev) => ({
        ...prev,
        [field]: true
      }))

      const fieldIsValid = validateField(field)

      if (!fieldIsValid) {
        isValid = false
      }
    })

    return isValid
  }

  // =========================
  // CONTINUE TO NEXT STEP
  // =========================

  const handleNextStep = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1)
    }
  }

  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = (e) => {
    e.preventDefault()

    const passwordValid = validateStep()

    if (!passwordValid) {
      return
    }

    if (!termsAccepted) {
      setToast({
        message: 'Please accept the Terms of Service and Privacy Policy.',
        type: 'error'
      })

      return
    }

    setLoading(true)

    setTimeout(() => {
      setLoading(false)

      setToast({
        message: 'Account created successfully!',
        type: 'success'
      })

      setTimeout(() => router.push('/dashboard'), 1500)
    }, 1500)
  }

  // =========================
  // PASSWORD REQUIREMENT UI
  // =========================

  const passwordChecks = [
    {
      label: 'At least 8 characters',
      valid: passwordRequirements.minLength
    },
    {
      label: 'One uppercase letter',
      valid: passwordRequirements.uppercase
    },
    {
      label: 'One number',
      valid: passwordRequirements.number
    },
    {
      label: 'One special character',
      valid: passwordRequirements.special
    }
  ]

  const steps = [
    { fields: ['fullName', 'username'], title: 'Personal Info' },
    { fields: ['dreamLeagueId', 'email'], title: 'Account Details' },
    { fields: ['password'], title: 'Security' }
  ]

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--brand)] to-emerald-700 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-white" />
            </div>

            <span className="text-2xl font-bold bg-gradient-to-r from-[var(--brand-400)] to-[var(--brand-600)] bg-clip-text text-transparent">
              TournaX
            </span>
          </Link>

          <h1 className="text-3xl font-bold text-white mb-2">
            Create Account
          </h1>

          <p className="text-slate-400">
            Join the ultimate tournament platform
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex-1">
              <div
                className={`h-2 rounded-full transition-all ${
                  s <= step
                    ? 'bg-[var(--brand-600)]'
                    : 'bg-white/10'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="glass-card rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* ================= STEP 1 ================= */}

            {step === 1 && (
              <>
                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Full Name
                  </label>

                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />

                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) =>
                        handleChange('fullName', e.target.value)
                      }
                      onBlur={() => handleBlur('fullName')}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border text-white placeholder-slate-500 transition-all ${
                        errors.fullName
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'focus:outline-none focus:border-[var(--brand-400)] focus:ring-2 focus:ring-[rgba(255,90,31,0.2)]'
                      }`}
                      placeholder="John Doe"
                    />
                  </div>

                  {errors.fullName && touched.fullName && (
                    <p className="text-xs text-red-400 mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Username */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Username
                  </label>

                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />

                    <input
                      type="text"
                      value={formData.username}
                      onChange={(e) =>
                        handleChange('username', e.target.value)
                      }
                      onBlur={() => handleBlur('username')}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border text-white placeholder-slate-500 transition-all ${
                        errors.username
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'focus:outline-none focus:border-[var(--brand-400)] focus:ring-2 focus:ring-[rgba(255,90,31,0.2)]'
                      }`}
                      placeholder="john_striker"
                    />
                  </div>

                  {errors.username && touched.username && (
                    <p className="text-xs text-red-400 mt-1">
                      {errors.username}
                    </p>
                  )}
                </div>
              </>
            )}

            {/* ================= STEP 2 ================= */}

            {step === 2 && (
              <>
                {/* Player ID */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    TournaX Player ID
                  </label>

                  <div className="relative">
                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />

                    <input
                      type="text"
                      value={formData.dreamLeagueId}
                      onChange={(e) =>
                        handleChange(
                          'dreamLeagueId',
                          e.target.value
                        )
                      }
                      onBlur={() => handleBlur('dreamLeagueId')}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border text-white placeholder-slate-500 transition-all ${
                        errors.dreamLeagueId
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'focus:outline-none focus:border-[var(--brand-400)] focus:ring-2 focus:ring-[rgba(255,90,31,0.2)]'
                      }`}
                      placeholder="DL-1234567"
                    />
                  </div>

                  {errors.dreamLeagueId ? (
                    <p className="text-xs text-red-400 mt-1">
                      {errors.dreamLeagueId}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-500 mt-1">
                      Find this in your TournaX profile settings
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Email Address
                  </label>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />

                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleChange('email', e.target.value)
                      }
                      onBlur={() => handleBlur('email')}
                      className={`w-full pl-11 pr-4 py-3 rounded-xl bg-white/5 border text-white placeholder-slate-500 transition-all ${
                        errors.email
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'focus:outline-none focus:border-[var(--brand-400)] focus:ring-2 focus:ring-[rgba(255,90,31,0.2)]'
                      }`}
                      placeholder="you@example.com"
                    />
                  </div>

                  {errors.email && touched.email && (
                    <p className="text-xs text-red-400 mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>
              </>
            )}

            {/* ================= STEP 3 ================= */}

            {step === 3 && (
              <>
                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    Password
                  </label>

                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />

                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) =>
                        handleChange('password', e.target.value)
                      }
                      onFocus={() =>
                        setTouched((prev) => ({
                          ...prev,
                          password: true
                        }))
                      }
                      onBlur={() => handleBlur('password')}
                      className={`w-full pl-11 pr-12 py-3 rounded-xl bg-white/5 border text-white placeholder-slate-500 transition-all ${
                        errors.password
                          ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20'
                          : 'focus:outline-none focus:border-[var(--brand-400)] focus:ring-2 focus:ring-[rgba(255,90,31,0.2)]'
                      }`}
                      placeholder="Create a strong password"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  {errors.password && touched.password && (
                    <p className="text-xs text-red-400 mt-1">
                      {errors.password}
                    </p>
                  )}
                </div>

                {/* Password Requirements */}
                <div className="space-y-2">
                  {passwordChecks.map((requirement) => (
                    <div
                      key={requirement.label}
                      className={`flex items-center gap-2 text-sm transition-colors ${
                        requirement.valid
                          ? 'text-[var(--brand-300)]'
                          : 'text-slate-500'
                      }`}
                    >
                      {requirement.valid ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <CheckCircle className="w-4 h-4" />
                      )}

                      {requirement.label}
                    </div>
                  ))}
                </div>

                {/* Terms */}
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) =>
                      setTermsAccepted(e.target.checked)
                    }
                    className="mt-1 w-4 h-4 rounded border-white/20 bg-white/5 text-emerald-500 focus:ring-emerald-500/20"
                  />

                  <span className="text-sm text-slate-400">
                    I agree to the{' '}
                    <Link
                      href="/terms"
                      className="text-[var(--brand-400)] hover:text-[var(--brand-300)]"
                    >
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link
                      href="/privacy"
                      className="text-[var(--brand-400)] hover:text-[var(--brand-300)]"
                    >
                      Privacy Policy
                    </Link>
                  </span>
                </label>
              </>
            )}

            {/* ================= BUTTONS ================= */}

            <div className="flex gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold transition-all border border-white/10"
                >
                  Back
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="flex-1 py-3 rounded-xl bg-[var(--brand-600)] hover:bg-[var(--brand)] text-white font-semibold transition-all hover:shadow-lg hover:shadow-[var(--brand)]/25 flex items-center justify-center gap-2"
                >
                  Continue
                  <ArrowRight className="w-5 h-5" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={loading || !passwordIsValid}
                  className="flex-1 py-3 rounded-xl bg-[var(--brand-600)] hover:bg-[var(--brand)] text-white font-semibold transition-all hover:shadow-lg hover:shadow-[var(--brand)]/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Create Account
                      <CheckCircle className="w-5 h-5" />
                    </>
                  )}
                </button>
              )}
            </div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-400">
              Already have an account?{' '}
              <Link
                href="/login"
                className="text-[var(--brand-400)] hover:text-[var(--brand-300)] font-medium transition-colors"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}

