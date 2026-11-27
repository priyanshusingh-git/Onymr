import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import api from '@/lib/api';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Lock, Mail, User, Eye, EyeOff, RefreshCw,
  Sparkles, ArrowRight, GraduationCap
} from 'lucide-react';
import { generateNickname, generateAvatar } from '@/lib/utils';

export default function Auth() {
  const [searchParams] = useSearchParams();
  const initialMode = searchParams.get('mode') === 'login' ? 'login' : 'register';
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);

  const navigate = useNavigate();
  const { login } = useAuthStore();

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // Alias & Avatar generator states
  const [alias, setAlias] = useState('');
  const [avatar, setAvatar] = useState<{ emoji: string; color: string }>({ emoji: '🦊', color: '#06b6d4' });
  const [isCustomizingAlias, setIsCustomizingAlias] = useState(false);
  const [isGeneratingAlias, setIsGeneratingAlias] = useState(false);

  useEffect(() => {
    generateNewAlias();
  }, []);

  const generateNewAlias = async () => {
    setIsGeneratingAlias(true);
    try {
      const res = await api.get('/auth/generate-alias');
      if (res.data?.alias) {
        setAlias(res.data.alias);
        setAvatar(res.data.avatar);
      } else {
        setAlias(generateNickname());
        setAvatar(generateAvatar());
      }
    } catch {
      setAlias(generateNickname());
      setAvatar(generateAvatar());
    } finally {
      setTimeout(() => setIsGeneratingAlias(false), 200);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/auth/register', {
        name: name.trim(),
        email: email.trim(),
        password,
        alias: alias.trim(),
        avatar,
      });

      const { token, user } = res.data;
      login(token, user);
      toast.success('Account created! Welcome to your Student Hub.');
      navigate('/profile');
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to create account. Please try again.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error('Please enter your email and password');
      return;
    }

    setLoading(true);
    try {
      const res = await api.post('/auth/login', {
        email: email.trim(),
        password,
      });

      const { token, user } = res.data;
      login(token, user);
      toast.success(`Welcome back, ${user.name || user.alias}!`);
      navigate('/profile');
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Invalid email or password.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 relative flex items-center justify-center px-4 py-12 overflow-hidden selection:bg-zinc-800 selection:text-white">
      {/* Dark Ambient Grid & Top Illumination */}
      <div className="absolute inset-0 bg-grid bg-radial-fade opacity-50 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[320px] bg-gradient-to-b from-white/[0.04] to-transparent blur-3xl pointer-events-none" />

      {/* Subtle Glow Spheres */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan-500/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-500/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 group mb-4">
            <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center font-mono font-bold text-base text-white shadow-md group-hover:border-white/20 transition-all">
              Ø
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-semibold text-xl tracking-tight text-white">Onymr</span>
              <span className="text-[10px] font-mono text-zinc-500 border border-zinc-800 px-1.5 py-0.5 rounded">v0.1</span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-white mb-1.5">
            {mode === 'register' ? 'Create Student Account' : 'Sign in to Onymr'}
          </h1>
          <p className="text-xs text-zinc-400 font-mono">
            {mode === 'register'
              ? 'Save your progress, streaks, and permanent anonymous persona'
              : 'Enter your credentials to access your Student Hub'}
          </p>
        </div>

        {/* Dark Auth Box */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#121215]/90 backdrop-blur-2xl p-6 sm:p-7 shadow-2xl shadow-black/80">
          {/* Mode Switcher Tabs */}
          <div className="flex rounded-xl bg-[#0c0c0e] p-1 mb-6 border border-white/[0.06]">
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`flex-1 py-2 text-xs font-mono font-medium rounded-lg transition-all ${
                mode === 'register'
                  ? 'bg-zinc-800/90 text-white border border-white/10 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-xs font-mono font-medium rounded-lg transition-all ${
                mode === 'login'
                  ? 'bg-zinc-800/90 text-white border border-white/10 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Sign In
            </button>
          </div>

          <AnimatePresence mode="wait">
            {mode === 'register' ? (
              <motion.form
                key="register-form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleRegister}
                className="space-y-4"
              >
                {/* Real Name */}
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                    Full Name <span className="text-zinc-500 text-[11px]">(Private to you)</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="Alex Rivera"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#0c0c0e] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1.5">
                    Email Address <span className="text-zinc-500 text-[11px]">(Private login)</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="alex@university.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#0c0c0e] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 transition-all font-sans"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      placeholder="At least 6 characters"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#0c0c0e] border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 transition-all font-sans"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* RANDOM ALIAS GENERATOR SECTION */}
                <div className="pt-1.5">
                  <div className="p-3.5 rounded-xl bg-[#0c0c0e] border border-white/[0.08]">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-1.5 text-xs font-mono font-medium text-zinc-300">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Public Anonymous Alias</span>
                      </div>
                      <button
                        type="button"
                        onClick={generateNewAlias}
                        disabled={isGeneratingAlias}
                        className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 hover:text-white transition-colors"
                      >
                        <RefreshCw className={`w-3 h-3 ${isGeneratingAlias ? 'animate-spin' : ''}`} />
                        <span>Shuffle</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <div
                        className="w-11 h-11 rounded-lg flex items-center justify-center text-xl shrink-0 border border-white/10"
                        style={{
                          backgroundColor: (avatar.color || '#06b6d4') + '25',
                          borderColor: (avatar.color || '#06b6d4') + '60',
                        }}
                      >
                        {avatar.emoji}
                      </div>

                      <div className="flex-1 min-w-0">
                        {isCustomizingAlias ? (
                          <input
                            type="text"
                            value={alias}
                            onChange={(e) => setAlias(e.target.value)}
                            className="w-full bg-zinc-900 border border-white/20 rounded-md px-2 py-1 text-xs text-white font-mono focus:outline-none focus:border-white/40"
                          />
                        ) : (
                          <div className="font-mono font-semibold text-white text-sm tracking-wide truncate">
                            {alias}
                          </div>
                        )}
                        <p className="text-[10px] font-mono text-zinc-500 mt-0.5">
                          Only this alias is shown in study rooms. Real identity is kept private.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setIsCustomizingAlias(!isCustomizingAlias)}
                        className="text-[11px] font-mono text-zinc-500 hover:text-zinc-300 underline underline-offset-2"
                      >
                        {isCustomizingAlias ? 'Done' : 'Edit'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-3 py-3 px-4 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs tracking-wide uppercase transition-all duration-150 flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                >
                  {loading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <GraduationCap className="w-4 h-4" />
                      <span>Create Student Account</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="login-form"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleLogin}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="alex@university.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#0c0c0e] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 transition-all font-sans"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-400 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-[#0c0c0e] border border-white/10 rounded-xl pl-10 pr-10 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-white/30 focus:ring-1 focus:ring-white/20 transition-all font-sans"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-zinc-300 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-4 py-3 px-4 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-xs tracking-wide uppercase transition-all duration-150 flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
                >
                  {loading ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <span>Sign In to Student Hub</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Privacy badge */}
          <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-center gap-2 text-[11px] font-mono text-zinc-500">
            <Shield className="w-3.5 h-3.5 text-zinc-400" />
            <span>Encrypted credentials · Neon PostgreSQL Cloud</span>
          </div>
        </div>

        {/* Guest fallback link */}
        <div className="text-center mt-6">
          <Link
            to="/"
            className="text-xs font-mono text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-1.5"
          >
            <span>Prefer not to create an account?</span>
            <span className="text-zinc-300 underline underline-offset-4 hover:text-white">Launch Anonymous Session →</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
