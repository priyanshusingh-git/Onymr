import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Swords, Trophy, Zap, Clock, Users, Play, Crown, Check, X, Star } from 'lucide-react';

interface Question {
  id: string; question: string; options: string[]; answer: number; topic: string;
}

const QUIZ_QUESTIONS: Question[] = [
  { id: 'q1', question: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Transfer Markup Language', 'Home Tool Markup Language'], answer: 0, topic: 'Web Dev' },
  { id: 'q2', question: 'Which sorting algorithm has the best average time complexity?', options: ['Bubble Sort O(n²)', 'Merge Sort O(n log n)', 'Insertion Sort O(n²)', 'Selection Sort O(n²)'], answer: 1, topic: 'DSA' },
  { id: 'q3', question: 'What is the output of: typeof null in JavaScript?', options: ['"null"', '"undefined"', '"object"', '"boolean"'], answer: 2, topic: 'JavaScript' },
  { id: 'q4', question: 'Which protocol is used for secure web communication?', options: ['HTTP', 'FTP', 'HTTPS', 'SMTP'], answer: 2, topic: 'Networks' },
  { id: 'q5', question: 'What is a closure in programming?', options: ['A function with no return', 'A function + its lexical scope', 'A class method', 'A recursive function'], answer: 1, topic: 'JavaScript' },
];

const MOCK_BATTLES = [
  { id: 'b1', name: 'DSA Showdown', topic: 'DSA', players: 4, maxPlayers: 6, status: 'waiting' },
  { id: 'b2', name: 'JS Brain Teaser', topic: 'JavaScript', players: 2, maxPlayers: 4, status: 'waiting' },
  { id: 'b3', name: 'System Design Arena', topic: 'System Design', players: 3, maxPlayers: 4, status: 'in-progress' },
];

export default function MindBattles() {
  const [mode, setMode] = useState<'lobby' | 'battle' | 'results'>('lobby');
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(15);

  const startBattle = () => {
    setMode('battle');
    setCurrentQ(0);
    setScore(0);
    setAnswers([]);
    setSelectedAnswer(null);
  };

  const submitAnswer = (idx: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(idx);
    const correct = idx === QUIZ_QUESTIONS[currentQ].answer;
    if (correct) setScore((s) => s + 100 + timeLeft * 5);
    setAnswers((a) => [...a, idx]);

    setTimeout(() => {
      if (currentQ < QUIZ_QUESTIONS.length - 1) {
        setCurrentQ((q) => q + 1);
        setSelectedAnswer(null);
        setTimeLeft(15);
      } else {
        setMode('results');
      }
    }, 1500);
  };

  const q = QUIZ_QUESTIONS[currentQ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto space-y-6">
      {mode === 'lobby' && (
        <>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300">
              <Swords className="w-5 h-5 text-zinc-300" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">Mind Battles</h1>
              <p className="text-xs font-mono text-zinc-400">Real-time synchronized concept duels and problem sprints</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/[0.07] bg-[#121215]/80 p-5 hover:border-white/[0.14] cursor-pointer group transition-all" onClick={startBattle}>
              <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center mb-3 text-zinc-300 group-hover:text-white transition-colors">
                <Play className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-semibold text-zinc-100 mb-1">Quick Battle Sprint</h3>
              <p className="text-xs text-zinc-400 mb-4">5 timed questions across algorithms and core concepts.</p>
              <button className="btn-primary w-full text-xs py-2.5">
                <Play className="w-3.5 h-3.5" /> Start Duel
              </button>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-[#121215]/80 p-5">
              <h3 className="text-sm font-semibold text-zinc-100 mb-3 flex items-center gap-2"><Trophy className="w-4 h-4 text-zinc-400" /> Standings</h3>
              <div className="space-y-1.5 font-mono text-xs">
                {['CosmicOwl42', 'NeonFox88', 'SilentWolf11', 'BrightEagle7'].map((name, i) => (
                  <div key={name} className="flex items-center gap-3 p-2 rounded-lg bg-zinc-900/50 border border-white/[0.04]">
                    <span className="text-xs text-zinc-500 w-4">{i + 1}.</span>
                    <span className="flex-1 text-zinc-200">{name}</span>
                    <span className="font-bold text-zinc-300">{(1500 - i * 280)} pts</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <h2 className="section-title mt-8">Open Battles</h2>
          <div className="space-y-3">
            {MOCK_BATTLES.map((b) => (
              <div key={b.id} className="glass glass-hover rounded-xl p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-neon-violet/20 flex items-center justify-center"><Swords className="w-5 h-5 text-neon-violet" /></div>
                  <div>
                    <h3 className="font-semibold text-sm">{b.name}</h3>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="badge badge-cyan">{b.topic}</span>
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" />{b.players}/{b.maxPlayers}</span>
                    </div>
                  </div>
                </div>
                <button onClick={startBattle} className={cn('btn-primary px-4 py-2 text-xs', b.status === 'in-progress' && 'opacity-50')} disabled={b.status === 'in-progress'}>
                  {b.status === 'waiting' ? 'Join' : 'In Progress'}
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {mode === 'battle' && q && (
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <span className="badge badge-cyan">Question {currentQ + 1}/{QUIZ_QUESTIONS.length}</span>
            <span className="badge badge-amber">{q.topic}</span>
            <span className="badge badge-violet flex items-center gap-1"><Star className="w-3 h-3" />{score} pts</span>
          </div>
          <div className="w-full h-1 rounded-full bg-zinc-800 mb-8 overflow-hidden">
            <div className="h-full rounded-full bg-white transition-all" style={{ width: `${((currentQ) / QUIZ_QUESTIONS.length) * 100}%` }} />
          </div>
          <motion.div key={q.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-xl border border-white/[0.08] bg-[#121215]/90 p-6">
            <h2 className="text-base font-semibold text-white mb-5">{q.question}</h2>
            <div className="space-y-2.5">
              {q.options.map((opt, i) => (
                <button key={i} onClick={() => submitAnswer(i)} disabled={selectedAnswer !== null}
                  className={cn('w-full text-left px-4 py-3 rounded-lg text-xs font-mono transition-all duration-150 flex items-center gap-3 border',
                    selectedAnswer === null ? 'border-white/[0.06] bg-zinc-900/50 hover:bg-zinc-800 hover:border-white/[0.12] text-zinc-300'
                    : i === q.answer ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                    : selectedAnswer === i ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'border-white/[0.04] bg-zinc-900/20 opacity-40 text-zinc-500')}>
                  <span className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center text-xs text-zinc-400">{String.fromCharCode(65 + i)}</span>
                  <span className="flex-1 text-zinc-200">{opt}</span>
                  {selectedAnswer !== null && i === q.answer && <Check className="w-4 h-4 text-emerald-400" />}
                  {selectedAnswer === i && i !== q.answer && <X className="w-4 h-4 text-red-400" />}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {mode === 'results' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-md mx-auto text-center rounded-xl border border-white/[0.08] bg-[#121215]/90 p-8">
          <div className="text-4xl mb-3">⚡</div>
          <h2 className="text-2xl font-bold tracking-tight text-white mb-1">Session Complete</h2>
          <p className="text-xs font-mono text-zinc-400 mb-6">Score calculated from accuracy and velocity</p>
          <div className="text-4xl font-mono font-bold text-white mb-6">{score} <span className="text-sm font-normal text-zinc-500">pts</span></div>
          <div className="flex justify-center gap-6 mb-8 font-mono">
            <div className="text-center">
              <div className="text-xl font-bold text-emerald-400">{answers.filter((a, i) => a === QUIZ_QUESTIONS[i].answer).length}</div>
              <div className="text-[11px] text-zinc-500">Correct</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold text-red-400">{answers.filter((a, i) => a !== QUIZ_QUESTIONS[i].answer).length}</div>
              <div className="text-[11px] text-zinc-500">Incorrect</div>
            </div>
          </div>
          <button onClick={() => setMode('lobby')} className="btn-primary w-full py-2.5 text-xs">Back to Lobby</button>
        </motion.div>
      )}
    </motion.div>
  );
}
