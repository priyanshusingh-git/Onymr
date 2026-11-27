import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import api from '@/lib/api';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import {
  User, Mail, Sparkles, RefreshCw, Shield, Flame, Timer,
  Swords, Lightbulb, Trophy, ArrowRight, BookOpen, Brain,
  LogOut, CheckCircle2, Edit3, KeyRound
} from 'lucide-react';
import { getReputationTier } from '@/lib/utils';

export default function StudentProfile() {
  const { user, login, token, logout, updateUser } = useAuthStore();
  const navigate = useNavigate();

  const [isEditingAlias, setIsEditingAlias] = useState(false);
  const [customAlias, setCustomAlias] = useState(user?.alias || user?.nickname || '');
  const [updating, setUpdating] = useState(false);

  if (!user) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-xl font-bold text-white mb-2">No Active Session</h2>
        <p className="text-sm text-slate-400 mb-4">Please create an account or sign in to view your Student Hub.</p>
        <Link to="/auth" className="btn-primary">Go to Sign In</Link>
      </div>
    );
  }

  const tier = getReputationTier(user.reputation || 0);

  const handleShuffleAlias = async () => {
    setUpdating(true);
    try {
      const res = await api.get('/auth/generate-alias');
      const newAlias = res.data.alias;
      const newAvatar = res.data.avatar;

      // Persist to Neon DB
      const updateRes = await api.put('/auth/profile', {
        alias: newAlias,
        avatar: newAvatar,
      });

      if (updateRes.data?.user) {
        updateUser(updateRes.data.user);
      } else {
        updateUser({ alias: newAlias, nickname: newAlias, avatar: newAvatar });
      }

      setCustomAlias(newAlias);
      toast.success(`Generated new public alias: ${newAlias}`);
    } catch (err: any) {
      toast.error('Failed to update alias. Please try again.');
    } finally {
      setUpdating(false);
    }
  };

  const handleSaveCustomAlias = async () => {
    if (!customAlias.trim()) return;
    setUpdating(true);
    try {
      const updateRes = await api.put('/auth/profile', {
        alias: customAlias.trim(),
      });

      if (updateRes.data?.user) {
        updateUser(updateRes.data.user);
      } else {
        updateUser({ alias: customAlias.trim(), nickname: customAlias.trim() });
      }

      setIsEditingAlias(false);
      toast.success('Alias updated successfully');
    } catch {
      toast.error('Failed to save alias.');
    } finally {
      setUpdating(false);
    }
  };

  const handleSignOut = () => {
    logout();
    toast.info('Signed out of Student Hub');
    navigate('/');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      {/* Hero Student Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6 sm:p-8 border border-white/10 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-neon-cyan/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-neon-violet/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-xl border-2"
              style={{
                backgroundColor: (user.avatar?.color || '#06b6d4') + '25',
                borderColor: user.avatar?.color || '#06b6d4',
              }}
            >
              {user.avatar?.emoji || '🦊'}
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-2xl sm:text-3xl font-black text-white">
                  {user.name || user.alias || 'Student'}
                </h1>
                {user.email ? (
                  <span className="badge badge-emerald text-xs flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Student
                  </span>
                ) : (
                  <span className="badge badge-cyan text-xs">Guest Session</span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                {user.email && (
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Mail className="w-3.5 h-3.5 text-slate-500" />
                    <span>{user.email}</span>
                  </div>
                )}
                <span>•</span>
                <span style={{ color: tier.color }} className="font-semibold">
                  {tier.emoji} {tier.label} ({user.reputation || 0} Rep)
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/rooms"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-violet text-white text-xs font-semibold hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg shadow-neon-cyan/20"
            >
              <BookOpen className="w-4 h-4" />
              <span>Enter Study Room</span>
            </Link>
            <button
              onClick={handleSignOut}
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/5 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Grid: Public Anonymous Identity Card & Privacy Architecture */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Public Anonymous Identity Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 border border-neon-cyan/20 relative"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <Sparkles className="w-4 h-4 text-neon-cyan" />
              <span>Your Public Study Alias</span>
            </div>
            <button
              onClick={handleShuffleAlias}
              disabled={updating}
              className="text-xs text-neon-cyan hover:text-neon-violet transition-colors inline-flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${updating ? 'animate-spin' : ''}`} />
              <span>Shuffle Alias</span>
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/80 border border-white/5 mb-4">
            <div className="flex items-center gap-4">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl shrink-0"
                style={{
                  backgroundColor: (user.avatar?.color || '#06b6d4') + '20',
                  border: `2px solid ${user.avatar?.color || '#06b6d4'}`,
                }}
              >
                {user.avatar?.emoji || '🦊'}
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                  Visible to Peers in Study Rooms
                </span>
                {isEditingAlias ? (
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="text"
                      value={customAlias}
                      onChange={(e) => setCustomAlias(e.target.value)}
                      className="bg-slate-950 border border-neon-cyan/50 rounded-lg px-2.5 py-1 text-sm text-white font-mono w-full"
                    />
                    <button
                      onClick={handleSaveCustomAlias}
                      className="text-xs px-2.5 py-1 rounded bg-neon-cyan text-slate-950 font-bold"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xl font-bold font-mono text-neon-cyan truncate">
                      {user.alias || user.nickname}
                    </span>
                    <button
                      onClick={() => setIsEditingAlias(true)}
                      className="text-slate-500 hover:text-slate-300"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed">
            Whenever you participate in live Pomodoro study rooms, post thought drops, or join Mind Battles,
            peers will only see <strong className="text-white">{user.alias || user.nickname}</strong>.
          </p>
        </motion.div>

        {/* Private Student Identity (Vault) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6 border border-neon-violet/20"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-white mb-4">
            <Shield className="w-4 h-4 text-neon-violet" />
            <span>Private Student Data (Encrypted Vault)</span>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between text-xs">
              <span className="text-slate-400">Student Legal / Real Name</span>
              <span className="font-semibold text-white">{user.name || 'Not specified'}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between text-xs">
              <span className="text-slate-400">Account Email</span>
              <span className="font-semibold text-white">{user.email || 'Anonymous Guest'}</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between text-xs">
              <span className="text-slate-400">Database Storage</span>
              <span className="font-semibold text-neon-emerald flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Neon PostgreSQL Cloud
              </span>
            </div>
          </div>

          <p className="text-xs text-slate-400 mt-4 leading-relaxed">
            This private data is stored exclusively in your PostgreSQL database and is never shared across rooms or sockets.
          </p>
        </motion.div>
      </div>

      {/* Focus & Cognitive Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-2xl p-6 border border-white/5"
      >
        <h3 className="text-base font-bold text-white mb-6 flex items-center gap-2">
          <Trophy className="w-5 h-5 text-neon-amber" />
          <span>Your Academic & Focus Metrics</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 text-center">
            <div className="w-10 h-10 rounded-xl bg-neon-amber/10 text-neon-amber flex items-center justify-center mx-auto mb-2">
              <Flame className="w-5 h-5" />
            </div>
            <p className="text-2xl font-black text-white">{user.studyStreak || 0}</p>
            <p className="text-xs text-slate-400 mt-0.5">Day Streak</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 text-center">
            <div className="w-10 h-10 rounded-xl bg-neon-cyan/10 text-neon-cyan flex items-center justify-center mx-auto mb-2">
              <Timer className="w-5 h-5" />
            </div>
            <p className="text-2xl font-black text-white">{user.totalFocusMinutes || 0}m</p>
            <p className="text-xs text-slate-400 mt-0.5">Focus Time</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 text-center">
            <div className="w-10 h-10 rounded-xl bg-neon-emerald/10 text-neon-emerald flex items-center justify-center mx-auto mb-2">
              <Lightbulb className="w-5 h-5" />
            </div>
            <p className="text-2xl font-black text-white">{user.doubtsResolved || 0}</p>
            <p className="text-xs text-slate-400 mt-0.5">Doubts Solved</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 text-center">
            <div className="w-10 h-10 rounded-xl bg-neon-violet/10 text-neon-violet flex items-center justify-center mx-auto mb-2">
              <Swords className="w-5 h-5" />
            </div>
            <p className="text-2xl font-black text-white">{user.battlesWon || 0}</p>
            <p className="text-xs text-slate-400 mt-0.5">Battles Won</p>
          </div>
        </div>
      </motion.div>

      {/* Quick Launchpad to study features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/rooms"
          className="glass-hover rounded-xl p-5 border border-white/5 group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-neon-violet/10 text-neon-violet flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <BookOpen className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-white text-sm">Study Rooms</h4>
            <p className="text-xs text-slate-400 mt-1">Join Pomodoro rooms with fellow students.</p>
          </div>
          <span className="text-xs text-neon-cyan font-medium inline-flex items-center gap-1 mt-4">
            Enter Rooms <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <Link
          to="/battles"
          className="glass-hover rounded-xl p-5 border border-white/5 group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-neon-amber/10 text-neon-amber flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Swords className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-white text-sm">Mind Battles</h4>
            <p className="text-xs text-slate-400 mt-1">Challenge other students to quiz face-offs.</p>
          </div>
          <span className="text-xs text-neon-amber font-medium inline-flex items-center gap-1 mt-4">
            Start Battle <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>

        <Link
          to="/ai"
          className="glass-hover rounded-xl p-5 border border-white/5 group flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-neon-emerald/10 text-neon-emerald flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Brain className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-white text-sm">AI Study Assistant</h4>
            <p className="text-xs text-slate-400 mt-1">Instant doubt explanations, quizzes & summaries.</p>
          </div>
          <span className="text-xs text-neon-emerald font-medium inline-flex items-center gap-1 mt-4">
            Ask Assistant <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>
    </div>
  );
}
