import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn, TOPICS } from '@/lib/utils';
import { BookOpen, Users, Search, Plus, Timer, Zap, Globe, MapPin, Filter } from 'lucide-react';

const ROOMS = [
  { id: 'room-1', name: 'DSA Grind Session', topic: 'DSA', desc: 'LeetCode daily problems', count: 5, max: 10, pomodoro: true, active: true },
  { id: 'room-2', name: 'React Deep Dive', topic: 'React', desc: 'Advanced hooks & patterns', count: 3, max: 8, pomodoro: true, active: true },
  { id: 'room-3', name: 'AI/ML Study Group', topic: 'AI/ML', desc: 'Transformers & attention', count: 7, max: 15, pomodoro: false, active: true },
  { id: 'room-4', name: 'Java OOP Basics', topic: 'Java', desc: 'Inheritance & polymorphism', count: 4, max: 8, pomodoro: true, active: true },
  { id: 'room-5', name: 'System Design Prep', topic: 'System Design', desc: 'FAANG interview prep', count: 6, max: 12, pomodoro: true, active: true },
  { id: 'room-6', name: 'IoT Project Lab', topic: 'IoT', desc: 'Arduino & Raspberry Pi', count: 2, max: 6, pomodoro: false, active: false },
  { id: 'room-7', name: 'Python Beginners', topic: 'Python', desc: 'Learn Python from scratch', count: 8, max: 20, pomodoro: true, active: true },
  { id: 'room-8', name: 'Database Mastery', topic: 'Database', desc: 'SQL optimization & NoSQL', count: 3, max: 10, pomodoro: false, active: true },
];

export default function BrowseRooms() {
  const [search, setSearch] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [scope, setScope] = useState<'global' | 'local'>('global');

  const filtered = ROOMS.filter((r) => {
    if (search && !r.name.toLowerCase().includes(search.toLowerCase()) && !r.topic.toLowerCase().includes(search.toLowerCase())) return false;
    if (selectedTopic && r.topic !== selectedTopic) return false;
    return true;
  });

  const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
  const item = { hidden: { opacity: 0, y: 15 }, show: { opacity: 1, y: 0 } };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item} className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-zinc-400" /> Focus Rooms
          </h1>
          <p className="text-xs font-mono text-zinc-400 mt-1">Join an active peer lounge or initialize your own</p>
        </div>
        <Link to="/rooms/create" className="btn-primary flex items-center gap-2"><Plus className="w-4 h-4" /> Create Room</Link>
      </motion.div>

      {/* Filters */}
      <motion.div variants={item} className="rounded-xl border border-white/[0.07] bg-[#121215]/80 p-3.5 space-y-3">
        <div className="flex gap-2.5">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Filter by room name or concept..." className="input-field pl-9 text-xs" />
          </div>
          <div className="flex gap-1 p-1 bg-zinc-900/80 border border-white/5 rounded-lg">
            <button onClick={() => setScope('global')} className={cn('px-2.5 py-1 rounded text-xs font-mono transition-all flex items-center gap-1', scope === 'global' ? 'bg-zinc-800 text-white font-medium border border-white/10' : 'text-zinc-400 hover:text-zinc-200')}>
              <Globe className="w-3 h-3" /> Global
            </button>
            <button onClick={() => setScope('local')} className={cn('px-2.5 py-1 rounded text-xs font-mono transition-all flex items-center gap-1', scope === 'local' ? 'bg-zinc-800 text-white font-medium border border-white/10' : 'text-zinc-400 hover:text-zinc-200')}>
              <MapPin className="w-3 h-3" /> Local
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button onClick={() => setSelectedTopic(null)} className={cn('tag', !selectedTopic && 'tag-active')}>All Topics</button>
          {TOPICS.slice(0, 10).map((t) => (
            <button key={t} onClick={() => setSelectedTopic(selectedTopic === t ? null : t)} className={cn('tag', selectedTopic === t && 'tag-active')}>{t}</button>
          ))}
        </div>
      </motion.div>

      {/* Room Grid */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {filtered.map((room) => (
          <Link key={room.id} to={`/rooms/${room.id}`} className="rounded-xl border border-white/[0.07] bg-[#121215]/70 hover:bg-[#16161a] hover:border-white/[0.15] p-4 group block transition-all duration-150">
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-white transition-colors">
                <BookOpen className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px]">
                {room.active && <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />}
                <span className={room.active ? 'text-emerald-400' : 'text-zinc-500'}>{room.active ? 'Live' : 'Idle'}</span>
              </div>
            </div>
            <h3 className="font-medium text-sm text-zinc-200 group-hover:text-white transition-colors mb-1">{room.name}</h3>
            <p className="text-xs text-zinc-400 mb-3.5 line-clamp-2">{room.desc}</p>
            <div className="flex items-center justify-between pt-2 border-t border-white/[0.04]">
              <div className="flex gap-1.5">
                <span className="badge badge-cyan">{room.topic}</span>
                {room.pomodoro && <span className="badge badge-violet flex items-center gap-1"><Timer className="w-3 h-3" />Sync</span>}
              </div>
              <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-500"><Users className="w-3 h-3" />{room.count}/{room.max}</div>
            </div>
          </Link>
        ))}
      </motion.div>
    </motion.div>
  );
}
