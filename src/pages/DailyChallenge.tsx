import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Trophy, Flame, Clock, Check, X, Star, ArrowRight, Sparkles } from 'lucide-react';

const CHALLENGES = [
  {
    id: 'c1', question: 'What is the space complexity of a recursive fibonacci implementation?',
    topic: 'DSA', difficulty: 'Medium', points: 20,
    options: ['O(1)', 'O(n)', 'O(2^n)', 'O(log n)'], answer: 1,
    explanation: 'The recursive call stack can go at most n levels deep, so space complexity is O(n).'
  },
  {
    id: 'c2', question: 'In React, what hook replaces componentDidMount in functional components?',
    topic: 'React', difficulty: 'Easy', points: 10,
    options: ['useState', 'useEffect', 'useRef', 'useMemo'], answer: 1,
    explanation: 'useEffect with an empty dependency array [] runs once after mount, similar to componentDidMount.'
  },
  {
    id: 'c3', question: 'Which design pattern ensures only one instance of a class exists?',
    topic: 'System Design', difficulty: 'Easy', points: 10,
    options: ['Factory', 'Singleton', 'Observer', 'Strategy'], answer: 1,
    explanation: 'The Singleton pattern restricts instantiation to a single instance and provides global access.'
  },
];

export default function DailyChallenge() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [totalScore, setTotalScore] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);

  const challenge = CHALLENGES[currentIdx];

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === challenge.answer) {
      setTotalScore((s) => s + challenge.points);
    }
    setCompleted((c) => [...c, currentIdx]);
  };

  const nextChallenge = () => {
    if (currentIdx < CHALLENGES.length - 1) {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
    }
  };

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
  const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-2xl mx-auto space-y-6">
      <motion.div variants={item} className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300">
          <Trophy className="w-5 h-5 text-zinc-300" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-white">Daily Problem</h1>
          <p className="text-xs font-mono text-zinc-400">Daily conceptual checks to maintain problem-solving momentum</p>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-3 gap-3">
        {[
          { label: 'Score', value: totalScore, icon: Star, color: 'text-zinc-200' },
          { label: 'Streak', value: '3 days', icon: Flame, color: 'text-zinc-200' },
          { label: 'Completed', value: `${completed.length}/${CHALLENGES.length}`, icon: Check, color: 'text-emerald-400' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-white/[0.06] bg-[#121215]/80 p-3.5 text-center">
            <s.icon className={`w-4 h-4 mx-auto mb-1 ${s.color}`} />
            <div className={`text-lg font-mono font-bold ${s.color}`}>{s.value}</div>
            <div className="text-[11px] font-mono text-zinc-500">{s.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Progress */}
      <motion.div variants={item} className="flex gap-1.5">
        {CHALLENGES.map((_, i) => (
          <div key={i} className={cn('flex-1 h-1 rounded-full transition-all',
            completed.includes(i) ? 'bg-white' : i === currentIdx ? 'bg-zinc-600' : 'bg-zinc-800'
          )} />
        ))}
      </motion.div>

      {/* Challenge Card */}
      <motion.div key={challenge.id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="glass rounded-2xl p-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="badge badge-cyan">{challenge.topic}</span>
          <span className={cn('badge', challenge.difficulty === 'Easy' ? 'badge-emerald' : challenge.difficulty === 'Medium' ? 'badge-amber' : 'badge-pink')}>
            {challenge.difficulty}
          </span>
          <span className="badge badge-violet flex items-center gap-1"><Star className="w-3 h-3" />{challenge.points} pts</span>
        </div>

        <h2 className="text-lg font-bold mb-6">{challenge.question}</h2>

        <div className="space-y-3">
          {challenge.options.map((opt, i) => (
            <button key={i} onClick={() => handleAnswer(i)} disabled={selected !== null}
              className={cn('w-full text-left px-4 py-3 rounded-lg text-xs font-mono transition-all duration-150 flex items-center gap-3 border',
                selected === null ? 'border-white/[0.06] bg-zinc-900/50 hover:bg-zinc-800 hover:border-white/[0.12] text-zinc-300'
                : i === challenge.answer ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : selected === i ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'border-white/[0.04] bg-zinc-900/20 opacity-40 text-zinc-500')}>
              <span className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center font-mono text-xs text-zinc-400">{String.fromCharCode(65 + i)}</span>
              {opt}
              {selected !== null && i === challenge.answer && <Check className="w-4 h-4 ml-auto text-emerald-400" />}
              {selected === i && i !== challenge.answer && <X className="w-4 h-4 ml-auto text-red-400" />}
            </button>
          ))}
        </div>

        {selected !== null && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5">
            <div className={cn('p-3 rounded-lg text-xs font-mono mb-4 border',
              selected === challenge.answer ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' : 'bg-red-500/10 border-red-500/20 text-red-400')}>
              <p>
                {selected === challenge.answer ? 'Correct.' : 'Incorrect.'} {challenge.explanation}
              </p>
            </div>
            {currentIdx < CHALLENGES.length - 1 && (
              <button onClick={nextChallenge} className="btn-primary w-full text-xs py-2.5">
                Next Problem <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
            {currentIdx === CHALLENGES.length - 1 && (
              <div className="text-center p-3 text-xs font-mono text-zinc-400">
                All daily problems completed for this cycle.
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
