import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Zap, ArrowRight, GitFork, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

type AuthMode = 'signin' | 'signup' | 'verify' | 'forgot' | 'reset-sent';

export default function Auth() {
  const [params] = useSearchParams();
  const [mode, setMode] = useState<AuthMode>(params.get('mode') === 'signup' ? 'signup' : 'signin');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const { signIn, signUp, verifyOTP, resendOTP, signInWithGoogle, signInWithGitHub, pendingEmail, setPendingEmail } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (pendingEmail) {
      setEmail(pendingEmail);
      setMode('verify');
    }
  }, [pendingEmail]);

  const handleOtpChange = (val: string, idx: number) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    if (val && idx < 5) {
      document.getElementById(`otp-${idx + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      document.getElementById(`otp-${idx - 1}`)?.focus();
    }
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) { setError(error); return; }
    navigate('/dashboard');
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setLoading(true);
    const { error, requiresVerification } = await signUp(email, password, name);
    setLoading(false);
    if (error) { setError(error); return; }
    if (requiresVerification) { setMode('verify'); }
    else navigate('/dashboard');
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setLoading(true);
    const code = otp.join('');
    const { error } = await verifyOTP(email, code);
    setLoading(false);
    if (error) { setError(error); return; }
    navigate('/dashboard');
  };

  const handleResend = async () => {
    setError('');
    const { error } = await resendOTP(email);
    if (error) setError(error);
    else setSuccess('Verification code resent!');
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setMode('reset-sent');
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex">
      {/* Left Panel */}
      <div className="hidden lg:flex flex-col justify-between w-2/5 bg-blue-gradient p-12 text-white">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-16">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">SkillBridge AI</span>
          </Link>
          <h2 className="text-4xl font-extrabold leading-tight mb-4">
            Skills define your future,<br />not your degree.
          </h2>
          <p className="text-blue-100 text-lg leading-relaxed">
            Join thousands who found their perfect role through intelligent, skills-first matching.
          </p>
        </div>
        <div className="space-y-4">
          {[
            { label: 'AI-powered skill extraction', val: '✓' },
            { label: 'Personalized job matches', val: '✓' },
            { label: '30/60/90-day roadmaps', val: '✓' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-3 text-blue-100">
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold text-white">{item.val}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md">

          {/* Verify OTP */}
          {mode === 'verify' && (
            <div className="animate-slide-up">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-primary-600" />
                </div>
                <h1 className="text-3xl font-extrabold text-gray-900">Check Your Email</h1>
                <p className="text-gray-500 mt-2">We sent a 6-digit code to <strong>{email}</strong></p>
              </div>
              <form onSubmit={handleVerify} className="space-y-6">
                <div className="flex gap-3 justify-center">
                  {otp.map((d, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={d}
                      onChange={e => handleOtpChange(e.target.value, i)}
                      onKeyDown={e => handleOtpKeyDown(e, i)}
                      className="w-12 h-14 text-center text-xl font-bold border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-600 focus:ring-2 focus:ring-primary-100 transition-all"
                    />
                  ))}
                </div>
                {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                {success && <p className="text-green-500 text-sm text-center">{success}</p>}
                <button id="verify-btn" type="submit" disabled={loading || otp.join('').length < 6} className="btn-primary w-full justify-center">
                  {loading ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : 'Verify & Continue'}
                </button>
                <p className="text-center text-sm text-gray-500">
                  Didn't get it?{' '}
                  <button type="button" onClick={handleResend} className="text-primary-600 font-semibold hover:underline">Resend code</button>
                </p>
              </form>
            </div>
          )}

          {/* Forgot Password */}
          {mode === 'forgot' && (
            <div className="animate-slide-up">
              <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Reset Password</h1>
              <p className="text-gray-500 mb-8">Enter your email and we'll send a reset link.</p>
              <form onSubmit={handleForgot} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input id="forgot-email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="input-field" placeholder="you@example.com" required />
                </div>
                <button id="forgot-btn" type="submit" className="btn-primary w-full justify-center">Send Reset Link</button>
                <button type="button" onClick={() => setMode('signin')} className="btn-outline w-full justify-center">Back to Sign In</button>
              </form>
            </div>
          )}

          {/* Reset Sent */}
          {mode === 'reset-sent' && (
            <div className="text-center animate-slide-up">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Check Your Email</h2>
              <p className="text-gray-500 mb-6">A reset link was sent to <strong>{email}</strong>.</p>
              <button onClick={() => setMode('signin')} className="btn-primary">Back to Sign In</button>
            </div>
          )}

          {/* Sign In / Sign Up */}
          {(mode === 'signin' || mode === 'signup') && (
            <div className="animate-slide-up">
              <div className="mb-8">
                <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
                  <Zap className="w-6 h-6 text-primary-600" />
                  <span className="font-bold text-gray-900">SkillBridge AI</span>
                </Link>
                <h1 className="text-3xl font-extrabold text-gray-900">
                  {mode === 'signin' ? 'Welcome back' : 'Create your account'}
                </h1>
                <p className="text-gray-500 mt-2">
                  {mode === 'signin' ? "Don't have an account? " : 'Already have an account? '}
                  <button
                    id={mode === 'signin' ? 'switch-to-signup' : 'switch-to-signin'}
                    onClick={() => { setMode(mode === 'signin' ? 'signup' : 'signin'); setError(''); }}
                    className="text-primary-600 font-semibold hover:underline"
                  >
                    {mode === 'signin' ? 'Sign up free' : 'Sign in'}
                  </button>
                </p>
              </div>

              {/* OAuth */}
              <div className="flex gap-3 mb-6">
                <button
                  id="google-oauth-btn"
                  type="button"
                  onClick={signInWithGoogle}
                  className="flex-1 btn-outline justify-center gap-2 text-sm"
                >
                  <Globe className="w-4 h-4" />
                  Google
                </button>
                <button
                  id="github-oauth-btn"
                  type="button"
                  onClick={signInWithGitHub}
                  className="flex-1 btn-outline justify-center gap-2 text-sm"
                >
                  <GitFork className="w-4 h-4" />
                  GitHub
                </button>
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-gray-400 text-xs">or continue with email</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              <form onSubmit={mode === 'signin' ? handleSignIn : handleSignUp} className="space-y-4">
                {mode === 'signup' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        id="signup-name"
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="input-field pl-10"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="auth-email"
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="input-field pl-10"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    {mode === 'signin' && (
                      <button type="button" onClick={() => setMode('forgot')} className="text-xs text-primary-600 hover:underline">
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="auth-password"
                      type={showPwd ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="input-field pl-10 pr-10"
                      placeholder="••••••••"
                      required
                      minLength={6}
                    />
                    <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {error && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-100">
                    <p className="text-red-600 text-sm">{error}</p>
                  </div>
                )}

                <button
                  id="auth-submit-btn"
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center text-base"
                >
                  {loading
                    ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    : <>
                        {mode === 'signin' ? 'Sign In' : 'Create Account'}
                        <ArrowRight className="w-4 h-4" />
                      </>
                  }
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
