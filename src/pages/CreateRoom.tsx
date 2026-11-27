import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { TOPICS, cn, generateRoomId } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Plus, BookOpen, Clock, Users, ArrowLeft, Check, Sparkles } from 'lucide-react';

export default function CreateRoom() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('');
  const [description, setDescription] = useState('');
  const [pomDuration, setPomDuration] = useState(25);
  const [maxParticipants, setMaxParticipants] = useState(10);

  const handleCreate = () => {
    if (!name || !topic) return;
    const roomId = generateRoomId();
    navigate(`/rooms/${roomId}`);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto space-y-6">
      <button onClick={() => navigate('/rooms')} className="btn-ghost text-sm flex items-center gap-1">
        <ArrowLeft className="w-4 h-4" /> Back to Rooms
      </button>

      <div className="rounded-xl border border-white/[0.08] bg-[#121215]/90 p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/[0.06]">
          <div className="w-10 h-10 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300">
            <Plus className="w-5 h-5 text-zinc-300" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">Initialize Room</h1>
            <p className="text-xs font-mono text-zinc-400">Configure an ephemeral peer study lounge</p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <label className="text-xs font-mono font-medium text-zinc-400 mb-2 block">Room Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Distributed Systems & Raft" className="input-field" />
          </div>

          <div>
            <label className="text-xs font-mono font-medium text-zinc-400 mb-2 block">Topic Domain</label>
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.slice(0, 12).map((t) => (
                <button key={t} onClick={() => setTopic(t)}
                  className={cn('px-3 py-1.5 rounded-lg text-xs font-mono transition-all border', topic === t ? 'bg-white text-zinc-950 font-medium border-white' : 'bg-zinc-900/60 border-white/[0.06] text-zinc-400 hover:text-white hover:border-white/[0.14]')}>
                  {topic === t && <Check className="w-3 h-3 inline mr-1" />}{t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-mono font-medium text-zinc-400 mb-2 block">Focus Objective</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Briefly describe what participants will be working on..." className="input-field resize-none h-20" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono font-medium text-zinc-400 mb-2 flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> Pomodoro (minutes)</label>
              <input type="number" value={pomDuration} onChange={(e) => setPomDuration(Number(e.target.value))} min={5} max={60} className="input-field font-mono" />
            </div>
            <div>
              <label className="text-xs font-mono font-medium text-zinc-400 mb-2 flex items-center gap-1.5"><Users className="w-3.5 h-3.5" /> Capacity Cap</label>
              <input type="number" value={maxParticipants} onChange={(e) => setMaxParticipants(Number(e.target.value))} min={2} max={50} className="input-field font-mono" />
            </div>
          </div>

          <button onClick={handleCreate} disabled={!name || !topic}
            className={cn('w-full btn-primary py-3 text-sm flex items-center justify-center gap-2 mt-4', (!name || !topic) && 'opacity-50 cursor-not-allowed')}>
            <span>Launch Lounge</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
