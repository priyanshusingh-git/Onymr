import { useNavigate } from 'react-router-dom';
import { useAuthStore, createAnonymousSession } from '@/stores/authStore';
import { OnymrLogo } from '@/components/OnymrLogo';
import { motion } from 'framer-motion';
import {
  Shield, Brain, Users, EyeOff, Timer, MessageSquare,
  Swords, BarChart3, Lock, ArrowRight, Sparkles, CheckCircle2,
  Terminal, Activity, GraduationCap, User
} from 'lucide-react';

const CAPABILITIES = [
  {
    icon: Lock,
    title: 'Zero-Trace Identity',
    tag: 'PRIVACY',
    desc: 'Instant anonymous sessions powered by client-side keypairs. No email, no password, no tracking, and zero database persistence.',
  },
  {
    icon: Timer,
    title: 'Synchronized Study Rooms',
    tag: 'FOCUS',
    desc: 'Shared Pomodoro cycles, ambient audio vibes, and live presence to keep you accountable with peers working on the same domain.',
  },
  {
    icon: Swords,
    title: 'Mind Battles',
    tag: 'COMPETITION',
    desc: 'Real-time synchronous quiz duels across algorithms, system design, and computer science fundamentals.',
  },
  {
    icon: Brain,
    title: 'Private Study Co-Pilot',
    tag: 'INTELLIGENCE',
    desc: 'On-demand explanations, automated doubt detection, and adaptive recall quizzes tailored to your active session.',
  },
  {
    icon: MessageSquare,
    title: 'Thought Drops',
    tag: 'COMMUNITY',
    desc: 'Drop challenging doubts anonymously. Receive crowd answers and peer clarifications without fear of judgment.',
  },
  {
    icon: BarChart3,
    title: 'Cognitive Telemetry',
    tag: 'ANALYTICS',
    desc: 'Track your focus minutes, challenge streaks, and topic mastery stored securely in your browser cache.',
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const { login, user } = useAuthStore();

  const handleEnter = () => {
    const session = createAnonymousSession();
    const fakeToken = btoa(JSON.stringify({ id: session.id, ts: Date.now() }));
    login(fakeToken, session);
    navigate('/onboard');
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 relative overflow-hidden selection:bg-zinc-800 selection:text-white">
      {/* Subtle Background Grid & Top Ambient Illumination */}
      <div className="absolute inset-0 bg-grid bg-radial-fade opacity-60 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[340px] bg-gradient-to-b from-white/[0.04] to-transparent blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-8 pb-24">
        {/* Navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between mb-20 py-3 px-4 rounded-xl border border-white/[0.06] bg-[#121215]/70 backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-white">
              <OnymrLogo size={18} />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-semibold tracking-tight text-white text-base">Onymr</span>
              <span className="text-[10px] font-mono text-zinc-500 border border-zinc-800 px-1.5 py-0.5 rounded">v0.1</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-zinc-400 bg-zinc-900/60 px-3 py-1.5 rounded-lg border border-white/5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Network Active</span>
            </div>

            {user?.hasAccount || user?.email ? (
              <button
                onClick={() => navigate('/profile')}
                className="btn-primary text-xs px-3.5 py-1.5 flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5" />
                <span>My Student Hub</span>
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/auth?mode=login')}
                  className="text-xs font-medium text-zinc-300 hover:text-white px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/20 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('/auth?mode=register')}
                  className="btn-primary text-xs px-3.5 py-1.5 flex items-center gap-1.5"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Create Account</span>
                </button>
              </>
            )}
          </div>
        </motion.nav>

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-6 inline-flex"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-zinc-300 bg-zinc-900/80 border border-white/10 shadow-sm">
              <Shield className="w-3.5 h-3.5 text-zinc-400" />
              <span>Zero telemetry · Ephemeral student network</span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.08]"
          >
            Study together.
            <br />
            <span className="gradient-text">Completely anonymously.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-base sm:text-lg text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Connect with peers based on what you are studying right now. Join focus rooms,
            compete in real-time knowledge battles, and get answers — with zero accounts,
            zero email, and zero tracking.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <button
              id="enter-anonymous-btn"
              onClick={handleEnter}
              className="btn-primary text-sm px-6 py-3 w-full sm:w-auto"
            >
              <EyeOff className="w-4 h-4" />
              <span>Launch Anonymous Session</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
            <button
              onClick={() => navigate('/auth?mode=register')}
              className="btn-secondary text-sm px-5 py-3 w-full sm:w-auto border-neon-cyan/40 hover:border-neon-cyan text-white shadow-lg shadow-neon-cyan/5"
            >
              <GraduationCap className="w-4 h-4 text-neon-cyan" />
              <span>Create Student Account</span>
            </button>
          </motion.div>

          <div className="mt-8 flex items-center justify-center gap-6 text-xs font-mono text-zinc-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" /> No signup required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" /> Client-side encrypted
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-zinc-400" /> Ephemeral memory
            </span>
          </div>
        </div>

        {/* Live Interface Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="rounded-2xl border border-white/10 bg-[#121215]/80 backdrop-blur-xl p-4 sm:p-6 mb-28 shadow-2xl relative"
        >
          {/* Mock Window Header */}
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/[0.06] text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              <span className="ml-2 text-zinc-500">onymr://focus-session/dsa-grind</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>E2E Encrypted</span>
            </div>
          </div>

          {/* Mock Window Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl border border-white/[0.06] bg-zinc-900/50 p-4">
              <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">Sync Timer</div>
              <div className="text-3xl font-mono font-bold text-white tracking-tight">21:45</div>
              <div className="text-xs text-zinc-400 mt-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Deep Focus Mode · Cycle 2/4
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-zinc-900/50 p-4">
              <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">Active Participants</div>
              <div className="text-3xl font-mono font-bold text-white tracking-tight">7 Online</div>
              <div className="text-xs text-zinc-400 mt-1">
                Silent study · Dynamic DSA problems
              </div>
            </div>

            <div className="rounded-xl border border-white/[0.06] bg-zinc-900/50 p-4">
              <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mb-2">Cryptographic Key</div>
              <div className="text-xs font-mono text-zinc-300 truncate bg-zinc-950 p-2 rounded border border-white/5">
                ed25519:9f1b7b8d3f04276d...
              </div>
              <div className="text-[11px] text-zinc-500 mt-1.5">No identity linked</div>
            </div>
          </div>
        </motion.div>

        {/* Capabilities Section */}
        <div className="mb-28">
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
              Engineered for friction-free focus
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Every feature is built around user anonymity and cognitive momentum.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CAPABILITIES.map((cap, i) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * i }}
                className="rounded-xl border border-white/[0.07] bg-[#121215]/60 hover:bg-[#16161a] hover:border-white/[0.15] p-5 transition-all duration-200 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300 group-hover:text-white group-hover:border-white/20 transition-colors">
                      <cap.icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono font-medium text-zinc-500 tracking-wider">
                      {cap.tag}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-zinc-100 mb-2 tracking-tight">
                    {cap.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-zinc-900/80 to-zinc-950 p-8 sm:p-12 text-center max-w-3xl mx-auto relative overflow-hidden shadow-xl">
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
              Ready to begin?
            </h3>
            <p className="text-sm text-zinc-400 max-w-md mx-auto mb-6">
              Launch an anonymous session in one click. No registration, credentials, or tracking.
            </p>
            <button
              onClick={handleEnter}
              className="btn-primary text-sm px-6 py-2.5 mx-auto"
            >
              <EyeOff className="w-4 h-4" />
              <span>Launch Session Now</span>
            </button>
          </div>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-20 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <div>
            Onymr © 2026 · Anonymous Student Collaboration Protocol
          </div>
          <div className="flex items-center gap-4 font-mono text-[11px]">
            <span className="flex items-center gap-1.5 text-zinc-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> All systems nominal
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
