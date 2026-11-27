import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { useRoomStore } from '@/stores/roomStore';
import { motion } from 'framer-motion';
import { cn, MOODS, getReputationTier } from '@/lib/utils';
import {
  BookOpen, Brain, Swords, MessageCircle, Trophy, BarChart3,
  Plus, Users, Clock, Zap, TrendingUp, Flame, Target, ArrowRight, Sparkles
} from 'lucide-react';

const QUICK_ACTIONS = [
  { icon: Plus, label: 'Create Room', path: '/rooms/create', color: '#06b6d4' },
  { icon: BookOpen, label: 'Browse Rooms', path: '/rooms', color: '#8b5cf6' },
  { icon: Brain, label: 'AI Assistant', path: '/ai', color: '#10b981' },
  { icon: Swords, label: 'Mind Battle', path: '/battles', color: '#f59e0b' },
  { icon: MessageCircle, label: 'Thought Drops', path: '/thoughts', color: '#ec4899' },
  { icon: BarChart3, label: 'My Growth', path: '/progress', color: '#6366f1' },
];

const MOCK_ROOMS = [
  { id: 'room-1', name: 'DSA Grind Session', topic: 'DSA', desc: 'Solving LeetCode together', count: 5, max: 10 },
  { id: 'room-2', name: 'React Deep Dive', topic: 'React', desc: 'Advanced patterns & hooks', count: 3, max: 8 },
  { id: 'room-3', name: 'AI/ML Study Group', topic: 'AI/ML', desc: 'Neural networks & transformers', count: 7, max: 15 },
];

const CHALLENGE = {
  question: 'What is the time complexity of binary search on a sorted array?',
  topic: 'DSA', difficulty: 'Easy',
  options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'], answer: 1,
};

export default function Dashboard() {
  const { user } = useAuthStore();
  const [challengeAnswer, setChallengeAnswer] = useState<number | null>(null);
  const mood = MOODS.find((m) => m.id === user?.mood);
  const tier = user ? getReputationTier(user.reputation) : null;

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
  const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Welcome */}
      <motion.div variants={item} className="rounded-xl border border-white/[0.07] bg-[#121215]/80 p-6 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1.5">
              {mood && <span className="text-xl">{mood.emoji}</span>}
              <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">
                Session Active: <span className="font-mono text-zinc-300">{user?.isAnonymous ? 'Anonymous Peer' : user?.nickname}</span>
              </h1>
            </div>
            <p className="text-xs font-mono text-zinc-400">
              {mood ? `State: ${mood.label.toLowerCase()}` : 'Ready to study'} · Focus topics: {user?.interests.slice(0, 3).join(', ')}
            </p>
          </div>
          <div className="flex items-center gap-6">
            {[
              { val: user?.studyStreak || 0, label: 'Streak', icon: Flame, color: 'text-zinc-100' },
              { val: user?.totalFocusMinutes || 0, label: 'Minutes', icon: Clock, color: 'text-zinc-100' },
              { val: `${tier?.emoji || ''} ${user?.reputation || 0}`, label: 'Rep', icon: TrendingUp, color: 'text-emerald-400' },
            ].map((s) => (
              <div key={s.label} className="text-right">
                <div className={`text-xl font-mono font-bold ${s.color}`}>{s.val}</div>
                <div className="text-[11px] font-mono text-zinc-500 flex items-center justify-end gap-1"><s.icon className="w-3 h-3" /> {s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={item}>
        <h2 className="section-title flex items-center gap-2"><Zap className="w-4 h-4 text-zinc-400" /> Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {QUICK_ACTIONS.map((a) => (
            <Link key={a.path} to={a.path} className="rounded-xl border border-white/[0.06] bg-[#121215]/60 hover:bg-[#16161a] hover:border-white/[0.14] p-4 text-center group transition-all duration-150">
              <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center mx-auto mb-2 text-zinc-400 group-hover:text-white transition-colors">
                <a.icon className="w-4 h-4" />
              </div>
              <p className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">{a.label}</p>
            </Link>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Rooms */}
        <motion.div variants={item} className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="section-title mb-0 flex items-center gap-2"><Target className="w-4 h-4 text-zinc-400" /> Vibe-Matched Rooms</h2>
            <Link to="/rooms" className="btn-ghost text-xs flex items-center gap-1 font-mono">View All <ArrowRight className="w-3 h-3" /></Link>
          </div>
          <div className="space-y-2.5">
            {MOCK_ROOMS.map((room) => (
              <Link key={room.id} to={`/rooms/${room.id}`} className="rounded-xl border border-white/[0.06] bg-[#121215]/60 hover:bg-[#16161a] hover:border-white/[0.14] p-3.5 flex items-center gap-3.5 group block transition-all duration-150">
                <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center flex-shrink-0 text-zinc-400 group-hover:text-white">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm text-zinc-200 group-hover:text-white transition-colors">{room.name}</h3>
                  <p className="text-xs text-zinc-400 truncate">{room.desc}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="badge badge-cyan text-[11px] mb-1">{room.topic}</div>
                  <div className="flex items-center justify-end gap-1 text-[11px] font-mono text-zinc-500"><Users className="w-3 h-3" />{room.count}/{room.max}</div>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Daily Challenge */}
        <motion.div variants={item}>
          <h2 className="section-title flex items-center gap-2"><Trophy className="w-4 h-4 text-zinc-400" /> Daily Quiz</h2>
          <div className="rounded-xl border border-white/[0.07] bg-[#121215]/80 p-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="badge badge-amber">{CHALLENGE.topic}</span>
              <span className="badge badge-emerald">{CHALLENGE.difficulty}</span>
            </div>
            <p className="text-xs font-medium text-zinc-200 mb-3.5 leading-relaxed">{CHALLENGE.question}</p>
            <div className="space-y-1.5">
              {CHALLENGE.options.map((opt, i) => (
                <button key={i} onClick={() => setChallengeAnswer(i)} disabled={challengeAnswer !== null}
                  className={cn('w-full text-left px-3 py-2 rounded-lg text-xs font-mono transition-all duration-150 border',
                    challengeAnswer === null ? 'border-white/[0.06] bg-zinc-900/60 hover:bg-zinc-800 hover:border-white/[0.12] text-zinc-300'
                    : i === CHALLENGE.answer ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : challengeAnswer === i ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'border-white/[0.04] bg-zinc-900/30 opacity-40 text-zinc-500'
                  )}>
                  <span className="text-zinc-500 mr-2">{String.fromCharCode(65 + i)}.</span>{opt}
                </button>
              ))}
            </div>
            {challengeAnswer !== null && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
                className={cn('mt-3 p-2.5 rounded-lg text-xs font-mono',
                  challengeAnswer === CHALLENGE.answer ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20')}>
                {challengeAnswer === CHALLENGE.answer
                  ? <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5" /> Correct! +10 rep earned</span>
                  : <span>Correct answer: {CHALLENGE.options[CHALLENGE.answer]}</span>}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
