import React, { useState } from 'react';
import { Brain, Shield, ArrowRight, Lock, KeyRound, Mail, CheckCircle2, AlertCircle, RefreshCw, UserPlus } from 'lucide-react';
import { UserRole } from '../../shared/types/common.js';
import { UserProfile } from '../../shared/types/api-contracts.js';

interface LoginViewProps {
  onLoginSuccess: (user: UserProfile, token: string) => void;
}

type AuthMode = 'login' | 'signup' | 'verify' | 'forgot' | 'reset';

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  
  // Login fields
  const [email, setEmail] = useState('hr.admin@verireview.ai');
  const [password, setPassword] = useState('VeriReview2026!');
  
  // Signup fields
  const [fullName, setFullName] = useState('');
  const [signupRole, setSignupRole] = useState<UserRole>('EMPLOYEE');
  
  // Verification / Reset fields
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Status & error messages
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  // Clear notices when switching mode
  const switchMode = (newMode: AuthMode) => {
    setMode(newMode);
    setErrorMessage(null);
    setInfoMessage(null);
  };

  // 1. Login Handler
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setInfoMessage(null);

    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        if (data.error?.code === 'ERR_EMAIL_NOT_VERIFIED') {
          setInfoMessage('Your email address requires verification. Please enter the verification code.');
          switchMode('verify');
        } else {
          setErrorMessage(data.error?.message || 'Login failed. Please check your credentials.');
        }
        setLoading(false);
        return;
      }

      // Save token to localStorage for persistent sessions
      if (data.data?.accessToken || data.data?.token) {
        const token = data.data.accessToken || data.data.token;
        localStorage.setItem('verireview_token', token);
        onLoginSuccess(data.data.user, token);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error connecting to auth service.');
    } finally {
      setLoading(false);
    }
  };

  // 2. Signup Handler
  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setInfoMessage(null);

    try {
      const res = await fetch('/api/v1/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          full_name: fullName,
          role: signupRole
        })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.error?.message || 'Signup failed.');
        setLoading(false);
        return;
      }

      setInfoMessage(
        data.data.verificationCode
          ? `Account created! Verification code: ${data.data.verificationCode}`
          : 'Account created! Check your email for the verification code.'
      );
      if (data.data.verificationCode) {
        setVerificationCode(data.data.verificationCode);
      }
      switchMode('verify');
    } catch (err: any) {
      setErrorMessage(err.message || 'Network error during registration.');
    } finally {
      setLoading(false);
    }
  };

  // 3. Verify Email Handler
  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setInfoMessage(null);

    try {
      const res = await fetch('/api/v1/auth/verify-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: verificationCode })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.error?.message || 'Invalid verification code.');
        setLoading(false);
        return;
      }

      if (data.data?.accessToken) {
        localStorage.setItem('verireview_token', data.data.accessToken);
        onLoginSuccess(data.data.user, data.data.accessToken);
      } else {
        setInfoMessage('Email verified! You can now log in.');
        switchMode('login');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Error verifying code.');
    } finally {
      setLoading(false);
    }
  };

  // 4. Resend Verification Handler
  const handleResendCode = async () => {
    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/v1/auth/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await res.json();
      if (data.data?.verificationCode) {
        setVerificationCode(data.data.verificationCode);
        setInfoMessage(`New code generated: ${data.data.verificationCode}`);
      } else {
        setInfoMessage('New verification code sent to your email address.');
      }
    } catch (err: any) {
      setErrorMessage('Failed to resend verification code.');
    } finally {
      setLoading(false);
    }
  };

  // 5. Forgot Password Handler
  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/v1/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await res.json();
      if (data.data?.resetCode) {
        setVerificationCode(data.data.resetCode);
        setInfoMessage(`Password reset code: ${data.data.resetCode}`);
      } else {
        setInfoMessage('Password reset instructions sent if email exists.');
      }
      switchMode('reset');
    } catch (err: any) {
      setErrorMessage('Error requesting password reset.');
    } finally {
      setLoading(false);
    }
  };

  // 6. Reset Password Handler
  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/v1/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code: verificationCode, newPassword })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMessage(data.error?.message || 'Password reset failed.');
        setLoading(false);
        return;
      }

      setInfoMessage('Password reset successfully! Log in with your new password.');
      setPassword(newPassword);
      switchMode('login');
    } catch (err: any) {
      setErrorMessage('Error resetting password.');
    } finally {
      setLoading(false);
    }
  };

  // Demo Preset Quick Selector
  const handleSelectPreset = (userEmail: string) => {
    setEmail(userEmail);
    setPassword('VeriReview2026!');
    setErrorMessage(null);
    setInfoMessage(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 via-indigo-600 to-slate-900 flex items-center justify-center mx-auto shadow-lg text-white border border-purple-500/30">
            <Brain className="w-7 h-7 text-purple-200" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">VeriReview AI</h1>
          <p className="text-xs text-slate-400 font-medium">Production Authentication & Performance Governance</p>
        </div>

        {/* Status Notices */}
        {errorMessage && (
          <div className="p-3 bg-rose-950/80 border border-rose-800/80 rounded-xl text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {infoMessage && (
          <div className="p-3 bg-emerald-950/80 border border-emerald-800/80 rounded-xl text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{infoMessage}</span>
          </div>
        )}

        {/* Mode 1: LOGIN */}
        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Work Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-300">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => switchMode('forgot')}
                  className="text-[11px] font-semibold text-purple-400 hover:text-purple-300 transition-colors"
                >
                  Forgot Password?
                </button>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 text-sm"
            >
              {loading ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <>
                  <span>Sign In to Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => switchMode('signup')}
                className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
              >
                Don't have an account? <span className="text-purple-400 underline">Sign up</span>
              </button>
            </div>
          </form>
        )}

        {/* Mode 2: SIGNUP */}
        {mode === 'signup' && (
          <form onSubmit={handleSignupSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="e.g. Eleanor Vance"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Work Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="name@company.com"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Password (min 8 chars)
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Organization Role
              </label>
              <select
                value={signupRole}
                onChange={(e) => setSignupRole(e.target.value as UserRole)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors"
              >
                <option value="EMPLOYEE">Employee</option>
                <option value="MANAGER">Manager</option>
                <option value="HR_ADMIN">HR Admin</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition-all flex items-center justify-center gap-2 text-sm"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
              <span>Register & Send Code</span>
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="text-xs font-semibold text-slate-400 hover:text-white transition-colors"
              >
                Already registered? <span className="text-purple-400 underline">Sign in</span>
              </button>
            </div>
          </form>
        )}

        {/* Mode 3: VERIFY EMAIL */}
        {mode === 'verify' && (
          <form onSubmit={handleVerifySubmit} className="space-y-4">
            <div className="text-xs text-slate-300 bg-slate-800/80 p-3 rounded-xl border border-slate-700">
              Enter the 6-digit verification code sent to <strong className="text-purple-300">{email}</strong>.
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                6-Digit Verification Code
              </label>
              <input
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                required
                maxLength={6}
                placeholder="123456"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-center text-lg font-mono tracking-widest text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition-all text-sm flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
              <span>Verify & Access Workspace</span>
            </button>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={handleResendCode}
                className="text-xs font-semibold text-purple-400 hover:text-purple-300"
              >
                Resend Code
              </button>
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="text-xs font-semibold text-slate-400 hover:text-white"
              >
                Back to Sign In
              </button>
            </div>
          </form>
        )}

        {/* Mode 4: FORGOT PASSWORD */}
        {mode === 'forgot' && (
          <form onSubmit={handleForgotSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Account Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition-all text-sm flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <KeyRound className="w-4 h-4" />}
              <span>Send Reset Code</span>
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="text-xs font-semibold text-slate-400 hover:text-white"
              >
                Back to Sign In
              </button>
            </div>
          </form>
        )}

        {/* Mode 5: RESET PASSWORD */}
        {mode === 'reset' && (
          <form onSubmit={handleResetSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Reset Code
              </label>
              <input
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value)}
                required
                maxLength={6}
                placeholder="123456"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-center text-lg font-mono tracking-widest text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                New Password (min 8 chars)
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={8}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-purple-500"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition-all text-sm flex items-center justify-center gap-2"
            >
              {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              <span>Reset Password</span>
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="text-xs font-semibold text-slate-400 hover:text-white"
              >
                Back to Sign In
              </button>
            </div>
          </form>
        )}

        {/* Demo Preset Accounts Fast-Fill */}
        {mode === 'login' && (
          <div className="pt-4 border-t border-slate-800 space-y-2">
            <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider text-center">
              Verified Pre-Seeded Accounts (Fast Fill)
            </div>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => handleSelectPreset('hr.admin@verireview.ai')}
                className="text-left p-2.5 rounded-lg bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-colors flex items-center justify-between group"
              >
                <div>
                  <div className="text-xs font-bold text-slate-200 group-hover:text-purple-300">Eleanor Vance</div>
                  <div className="text-[10px] text-slate-400">hr.admin@verireview.ai</div>
                </div>
                <span className="text-[10px] font-semibold text-purple-400 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-800">
                  HR Admin
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectPreset('marcus.manager@verireview.ai')}
                className="text-left p-2.5 rounded-lg bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-colors flex items-center justify-between group"
              >
                <div>
                  <div className="text-xs font-bold text-slate-200 group-hover:text-indigo-300">Marcus Brody</div>
                  <div className="text-[10px] text-slate-400">marcus.manager@verireview.ai</div>
                </div>
                <span className="text-[10px] font-semibold text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded border border-indigo-800">
                  Manager
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleSelectPreset('alex.employee@verireview.ai')}
                className="text-left p-2.5 rounded-lg bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-colors flex items-center justify-between group"
              >
                <div>
                  <div className="text-xs font-bold text-slate-200 group-hover:text-emerald-300">Alex Rivera</div>
                  <div className="text-[10px] text-slate-400">alex.employee@verireview.ai</div>
                </div>
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                  Employee
                </span>
              </button>
            </div>
          </div>
        )}

        <div className="text-center text-[11px] text-slate-500 flex items-center justify-center gap-1 pt-2">
          <Lock className="w-3 h-3" />
          <span>Signed JWT Tokens • Password Hashing • RLS & Audit Ledger</span>
        </div>

      </div>
    </div>
  );
};
