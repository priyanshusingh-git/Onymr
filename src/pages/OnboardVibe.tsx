import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { MOODS, TOPICS, MENTAL_STATES, cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, Sparkles, Check } from 'lucide-react';

export default function OnboardVibe() {
  const [step, setStep] = useState(0);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const { user, setVibe, setOnboarded } = useAuthStore();
  const navigate = useNavigate();

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const handleFinish = () => {
    if (selectedMood && selectedTopics.length > 0 && selectedState) {
      setVibe(selectedMood, selectedTopics, selectedState);
      setOnboarded(true);
      navigate('/dashboard');
    }
  };

  const canProceed = [
    selectedMood !== null,
    selectedTopics.length > 0,
    selectedState !== null,
  ];

  const steps = [
    {
      title: "What's your vibe right now?",
      subtitle: 'We\'ll match you with students in a similar mood',
      content: (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {MOODS.map((mood) => (
            <motion.button
              key={mood.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedMood(mood.id)}
              className={cn(
                'rounded-xl border p-5 text-center transition-all duration-150',
                selectedMood === mood.id
                  ? 'border-white/20 bg-zinc-800/90 shadow-sm'
                  : 'border-white/[0.06] bg-[#121215]/60 hover:border-white/[0.12] hover:bg-zinc-900/50'
              )}
            >
              <div className="text-3xl mb-2">{mood.emoji}</div>
              <div className="text-xs font-medium text-zinc-200">{mood.label}</div>
            </motion.button>
          ))}
        </div>
      ),
    },
    {
      title: 'What are you studying?',
      subtitle: 'Pick topics to find matching study rooms',
      content: (
        <div className="flex flex-wrap gap-3 justify-center max-w-2xl mx-auto">
          {TOPICS.map((topic) => (
            <motion.button
              key={topic}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleTopic(topic)}
              className={cn(
                'px-4 py-2 rounded-lg text-xs font-mono transition-all duration-150 border',
                selectedTopics.includes(topic)
                  ? 'bg-white text-zinc-950 font-medium border-white'
                  : 'bg-zinc-900/60 border-white/[0.06] text-zinc-400 hover:text-white hover:border-white/[0.12]'
              )}
            >
              {selectedTopics.includes(topic) && <Check className="w-3 h-3 inline mr-1" />}
              {topic}
            </motion.button>
          ))}
        </div>
      ),
    },
    {
      title: 'Current Mindset',
      subtitle: 'Optional status tag for peer matching',
      content: (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-xl mx-auto">
          {MENTAL_STATES.map((state) => (
            <motion.button
              key={state.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedState(state.id)}
              className={cn(
                'rounded-xl border p-4 text-center transition-all duration-150',
                selectedState === state.id
                  ? 'border-white/20 bg-zinc-800/90 shadow-sm'
                  : 'border-white/[0.06] bg-[#121215]/60 hover:border-white/[0.12] hover:bg-zinc-900/50'
              )}
            >
              <div className="text-2xl mb-1.5">{state.emoji}</div>
              <div className="text-xs font-medium text-zinc-200">{state.label}</div>
            </motion.button>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative bg-[#09090b]">
      {/* Background */}
      <div className="absolute inset-0 bg-grid bg-radial-fade opacity-50 pointer-events-none" />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="flex gap-2 mb-8">
          {steps.map((_, i) => (
            <div key={i} className="flex-1 h-1 rounded-full overflow-hidden bg-zinc-800">
              <motion.div
                className="h-full rounded-full bg-white"
                initial={{ width: '0%' }}
                animate={{ width: i <= step ? '100%' : '0%' }}
                transition={{ duration: 0.3 }}
              />
            </div>
          ))}
        </div>

        {/* Avatar Preview */}
        {user && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mb-6"
          >
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-2"
              style={{ backgroundColor: user.avatar.color + '25', border: `3px solid ${user.avatar.color}` }}
            >
              {user.avatar.emoji}
            </div>
            <p className="text-sm text-slate-400">
              You are <span className="text-white font-semibold">{user.nickname}</span>
            </p>
          </motion.div>
        )}

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-3xl font-bold text-center mb-2">{steps[step].title}</h2>
            <p className="text-slate-400 text-center mb-10">{steps[step].subtitle}</p>
            {steps[step].content}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-10">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className={cn('btn-ghost flex items-center gap-2', step === 0 && 'opacity-0 pointer-events-none')}
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          {step < steps.length - 1 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canProceed[step]}
              className={cn(
                'btn-primary flex items-center gap-2',
                !canProceed[step] && 'opacity-50 cursor-not-allowed'
              )}
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              disabled={!canProceed[step]}
              className={cn(
                'btn-primary flex items-center gap-2',
                !canProceed[step] && 'opacity-50 cursor-not-allowed'
              )}
            >
              <Sparkles className="w-4 h-4" /> Start Learning
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
