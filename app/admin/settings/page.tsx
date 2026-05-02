'use client'

import { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { useRouter } from 'next/navigation'

type Step = 'password-form' | 'otp-verification' | 'success'

interface OTPData {
  otpId: string
  sessionToken: string
  tempHash: string
}

export default function SettingsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [step, setStep] = useState<Step>('password-form')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  
  // Handle loading state to prevent fetch errors
  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#6c5ce7]"></div>
      </div>
    )
  }
  
  // Redirect if not authenticated
  if (status === 'unauthenticated') {
    router.push('/login')
    return null
  }
  
  // Password form state
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  
  // OTP verification state
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [otpData, setOtpData] = useState<OTPData | null>(null)
  const [resendCooldown, setResendCooldown] = useState(0)

  // Password validation
  const validatePassword = () => {
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters long')
      return false
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match')
      return false
    }
    if (!/[A-Z]/.test(newPassword)) {
      setError('Password must contain at least one uppercase letter')
      return false
    }
    if (!/[a-z]/.test(newPassword)) {
      setError('Password must contain at least one lowercase letter')
      return false
    }
    if (!/[0-9]/.test(newPassword)) {
      setError('Password must contain at least one number')
      return false
    }
    return true
  }

  // Handle password form submission
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    if (!validatePassword()) return
    
    setLoading(true)
    
    try {
      const response = await fetch('/api/admin/password-change', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'request-otp',
          newPassword,
          confirmPassword
        })
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to send OTP')
      }
      
      // Store OTP data securely (only IDs and tokens, never the actual OTP)
      setOtpData({
        otpId: data.otpId,
        sessionToken: data.sessionToken,
        tempHash: data.tempHash
      })
      
      setStep('otp-verification')
      startResendCooldown()
      
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  // Start resend cooldown timer
  const startResendCooldown = () => {
    setResendCooldown(60)
    const interval = setInterval(() => {
      setResendCooldown(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  // Handle OTP input change
  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return // Only allow digits
    
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1) // Only keep last digit
    setOtp(newOtp)
    
    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  // Handle OTP paste
  const handleOtpPaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    const newOtp = [...otp]
    for (let i = 0; i < pastedData.length; i++) {
      newOtp[i] = pastedData[i]
    }
    setOtp(newOtp)
    
    // Focus last filled input or first empty
    const lastIndex = Math.min(pastedData.length - 1, 5)
    const input = document.getElementById(`otp-${lastIndex}`)
    input?.focus()
  }

  // Handle OTP backspace
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`)
      prevInput?.focus()
    }
  }

  // Handle OTP verification
  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    
    const otpValue = otp.join('')
    if (otpValue.length !== 6) {
      setError('Please enter the complete 6-digit OTP')
      return
    }
    
    if (!otpData) {
      setError('Session expired. Please start over.')
      setStep('password-form')
      return
    }
    
    setLoading(true)
    
    try {
      const response = await fetch('/api/admin/password-change', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'verify-otp',
          otp: otpValue,
          otpId: otpData.otpId,
          sessionToken: otpData.sessionToken,
          tempHash: otpData.tempHash
        })
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to verify OTP')
      }
      
      setSuccess('Password changed successfully!')
      setStep('success')
      
      // Clear sensitive data
      setNewPassword('')
      setConfirmPassword('')
      setOtp(['', '', '', '', '', ''])
      setOtpData(null)
      
      // Sign out after 2 seconds to show success message, then redirect to login
      setTimeout(async () => {
        await signOut({ callbackUrl: '/login' })
      }, 2000)
      
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  // Handle resend OTP
  const handleResendOtp = async () => {
    if (resendCooldown > 0) return
    
    setError('')
    setLoading(true)
    
    try {
      const response = await fetch('/api/admin/password-change', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'request-otp',
          newPassword,
          confirmPassword
        })
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to resend OTP')
      }
      
      setOtpData({
        otpId: data.otpId,
        sessionToken: data.sessionToken,
        tempHash: data.tempHash
      })
      
      setOtp(['', '', '', '', '', ''])
      startResendCooldown()
      setSuccess('New OTP sent to your email')
      setTimeout(() => setSuccess(''), 3000)
      
    } catch (err: any) {
      setError(err.message || 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  // Reset to start
  const handleStartOver = () => {
    setStep('password-form')
    setNewPassword('')
    setConfirmPassword('')
    setOtp(['', '', '', '', '', ''])
    setOtpData(null)
    setError('')
    setSuccess('')
  }

  return (
    <div className="max-w-4xl mx-auto mt-4">
      {/* Header */}
      {/* <div className="mb-4">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
          <i className="fas fa-cog text-[#0D1B3E]"></i>
          Settings
        </h1>
        <p className="text-gray-600 text-sm mt-1">Manage your admin account settings</p>
      </div> */}

      {/* Password Change Card */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        {/* Card Header */}
        <div className="bg-gradient-to-r from-[#0D1B3E] to-[#0d7a4a] px-6 py-3">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <i className="fas fa-key"></i>
            Change Password
          </h2>
          <p className="text-green-100 text-xs mt-0.5">
            Secure your account with a new password
          </p>
        </div>

        {/* Card Body */}
        <div className="p-4 sm:p-5">
          {/* Step Indicator */}
          <div className="flex items-center justify-center mb-4">
            <div className="flex items-center">
              {/* Step 1 */}
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                step === 'password-form' 
                  ? 'bg-[#0D1B3E] border-[#0D1B3E] text-white' 
                  : step === 'otp-verification' || step === 'success'
                    ? 'bg-[#0D1B3E] border-[#0D1B3E] text-white'
                    : 'border-gray-300 text-gray-400'
              }`}>
                {step === 'otp-verification' || step === 'success' ? (
                  <i className="fas fa-check text-sm"></i>
                ) : (
                  <span className="text-sm font-semibold">1</span>
                )}
              </div>
              <div className={`w-12 sm:w-20 h-1 transition-all duration-300 ${
                step === 'otp-verification' || step === 'success' ? 'bg-[#0D1B3E]' : 'bg-gray-300'
              }`}></div>
              
              {/* Step 2 */}
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                step === 'otp-verification' 
                  ? 'bg-[#0D1B3E] border-[#0D1B3E] text-white' 
                  : step === 'success'
                    ? 'bg-[#0D1B3E] border-[#0D1B3E] text-white'
                    : 'border-gray-300 text-gray-400'
              }`}>
                {step === 'success' ? (
                  <i className="fas fa-check text-sm"></i>
                ) : (
                  <span className="text-sm font-semibold">2</span>
                )}
              </div>
              <div className={`w-12 sm:w-20 h-1 transition-all duration-300 ${
                step === 'success' ? 'bg-[#0D1B3E]' : 'bg-gray-300'
              }`}></div>
              
              {/* Step 3 */}
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                step === 'success' 
                  ? 'bg-[#0D1B3E] border-[#0D1B3E] text-white' 
                  : 'border-gray-300 text-gray-400'
              }`}>
                {step === 'success' ? (
                  <i className="fas fa-check text-sm"></i>
                ) : (
                  <span className="text-sm font-semibold">3</span>
                )}
              </div>
            </div>
          </div>

          {/* Step Labels */}
          <div className="flex justify-center mb-4">
            <div className="flex items-center text-xs">
              <span className={`w-20 sm:w-28 text-center ${step === 'password-form' ? 'text-[#0D1B3E] font-semibold' : 'text-gray-500'}`}>
                New Password
              </span>
              <span className={`w-20 sm:w-28 text-center ${step === 'otp-verification' ? 'text-[#0D1B3E] font-semibold' : 'text-gray-500'}`}>
                Verify OTP
              </span>
              <span className={`w-20 sm:w-28 text-center ${step === 'success' ? 'text-[#0D1B3E] font-semibold' : 'text-gray-500'}`}>
                Complete
              </span>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <i className="fas fa-exclamation-circle text-red-500 mt-0.5"></i>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {/* Success Message */}
          {success && step !== 'success' && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
              <i className="fas fa-check-circle text-green-500 mt-0.5"></i>
              <p className="text-green-700 text-sm">{success}</p>
            </div>
          )}

          {/* Step 1: Password Form */}
          {step === 'password-form' && (
            <form onSubmit={handlePasswordSubmit} className="space-y-3">
              {/* New Password */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  New Password
                </label>
                <div className="relative">
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0D1B3E] focus:border-transparent transition-all duration-300 pr-10 text-sm"
                    placeholder="Enter new password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <i className={`fas ${showNewPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-3 py-2 sm:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0D1B3E] focus:border-transparent transition-all duration-300 pr-10 text-sm"
                    placeholder="Confirm new password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                  >
                    <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
              </div>

              {/* Password Requirements */}
              <div className="bg-gray-50 rounded-lg p-2">
                <p className="text-xs font-medium text-gray-700 mb-1">Password Requirements:</p>
                <ul className="text-xs text-gray-600 space-y-0.5">
                  <li className={`flex items-center gap-2 ${newPassword.length >= 8 ? 'text-green-600' : ''}`}>
                    <i className={`fas ${newPassword.length >= 8 ? 'fa-check-circle text-green-500' : 'fa-circle text-gray-300'} text-xs`}></i>
                    At least 8 characters
                  </li>
                  <li className={`flex items-center gap-2 ${/[A-Z]/.test(newPassword) ? 'text-green-600' : ''}`}>
                    <i className={`fas ${/[A-Z]/.test(newPassword) ? 'fa-check-circle text-green-500' : 'fa-circle text-gray-300'} text-xs`}></i>
                    One uppercase letter
                  </li>
                  <li className={`flex items-center gap-2 ${/[a-z]/.test(newPassword) ? 'text-green-600' : ''}`}>
                    <i className={`fas ${/[a-z]/.test(newPassword) ? 'fa-check-circle text-green-500' : 'fa-circle text-gray-300'} text-xs`}></i>
                    One lowercase letter
                  </li>
                  <li className={`flex items-center gap-2 ${/[0-9]/.test(newPassword) ? 'text-green-600' : ''}`}>
                    <i className={`fas ${/[0-9]/.test(newPassword) ? 'fa-check-circle text-green-500' : 'fa-circle text-gray-300'} text-xs`}></i>
                    One number
                  </li>
                  <li className={`flex items-center gap-2 ${newPassword === confirmPassword && confirmPassword.length > 0 ? 'text-green-600' : ''}`}>
                    <i className={`fas ${newPassword === confirmPassword && confirmPassword.length > 0 ? 'fa-check-circle text-green-500' : 'fa-circle text-gray-300'} text-xs`}></i>
                    Passwords match
                  </li>
                </ul>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#0D1B3E] to-[#0d7a4a] text-white py-2 sm:py-3 px-4 rounded-lg font-semibold text-sm hover:from-[#084a2c] hover:to-[#0D1B3E] transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Sending OTP...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i>
                    Send OTP to Email
                  </>
                )}
              </button>
            </form>
          )}

          {/* Step 2: OTP Verification */}
          {step === 'otp-verification' && (
            <form onSubmit={handleOtpSubmit} className="space-y-3">
              <div className="bg-green-50 rounded-lg p-2 mb-2">
                <p className="text-xs text-green-700 flex items-start gap-2">
                  <i className="fas fa-envelope text-green-600 mt-0.5 flex-shrink-0"></i>
                  <span>
                    OTP sent to <strong>{session?.user?.email}</strong>
                  </span>
                </p>
              </div>

              {/* OTP Input */}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2 text-center">
                  Enter OTP Code
                </label>
                <div className="flex justify-center gap-1 sm:gap-2" onPaste={handleOtpPaste}>
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl sm:text-2xl font-bold border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0D1B3E] focus:border-[#0D1B3E] transition-all duration-300"
                      autoComplete="off"
                    />
                  ))}
                </div>
              </div>

              {/* Timer and Resend */}
              <div className="text-center">
                {resendCooldown > 0 ? (
                  <p className="text-sm text-gray-500">
                    Resend OTP in <span className="font-semibold text-[#0D1B3E]">{resendCooldown}s</span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={loading}
                    className="text-sm text-[#0D1B3E] hover:text-[#084a2c] font-semibold transition-colors disabled:opacity-50"
                  >
                    <i className="fas fa-redo mr-1"></i>
                    Resend OTP
                  </button>
                )}
              </div>

              {/* Security Notice */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2">
                <p className="text-xs text-yellow-700 flex items-start gap-2">
                  <i className="fas fa-shield-alt text-yellow-600 mt-0.5 flex-shrink-0"></i>
                  <span>
                    Never share OTP with anyone.
                  </span>
                </p>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={handleStartOver}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg font-semibold text-sm hover:bg-gray-200 transition-all duration-300 flex items-center justify-center gap-1"
                >
                  <i className="fas fa-arrow-left"></i>
                  Back
                </button>
                <button
                  type="submit"
                  disabled={loading || otp.join('').length !== 6}
                  className="flex-1 bg-gradient-to-r from-[#0D1B3E] to-[#0d7a4a] text-white py-2 px-4 rounded-lg font-semibold text-sm hover:from-[#084a2c] hover:to-[#0D1B3E] transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-1"
                >
                  {loading ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Verifying...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-check"></i>
                      Verify & Change Password
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Step 3: Success */}
          {step === 'success' && (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <i className="fas fa-check-circle text-3xl text-green-500"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">Password Changed!</h3>
              <p className="text-xs sm:text-sm text-gray-600 mb-4">
                Password updated successfully!<br/>
                <span className="text-xs text-gray-500">You will be logged out and redirected to login.</span>
              </p>
              <button
                disabled
                className="bg-gradient-to-r from-[#0D1B3E] to-[#0d7a4a] text-white py-2 px-6 rounded-lg font-semibold text-sm hover:from-[#084a2c] hover:to-[#0D1B3E] transition-all duration-300 inline-flex items-center gap-1 opacity-50 cursor-not-allowed"
              >
                <i className="fas fa-spinner fa-spin"></i>
                Redirecting...
              </button>
            </div>
          )}
        </div>
      </div>


    </div>
  )
}

