import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WeeklyReview, Profile, Settings } from '../types';
import { GlassCard } from '../components/GlassCard';
import { SystemWindow } from '../components/SystemWindow';
import { Calendar, TrendingUp, CheckCircle2, ChevronRight, ChevronLeft, Award, Sparkles } from 'lucide-react';

interface WeeklyReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
  settings: Settings;
  onSaveWeeklyReview: (review: WeeklyReview) => void;
}

export const WeeklyReviewModal: React.FC<WeeklyReviewModalProps> = ({
  isOpen,
  onClose,
  profile,
  settings,
  onSaveWeeklyReview,
}) => {
  const [step, setStep] = useState(1);
  const [weight, setWeight] = useState(profile.weight);
  const [problems, setProblems] = useState<string[]>([]);
  const [energy, setEnergy] = useState(4);
  const [sleep, setSleep] = useState(4);
  const [soreness, setSoreness] = useState(2);
  const [notes, setNotes] = useState('');
  const [aiAnalysis, setAiAnalysis] = useState('Your weekly consistency was strong. Minor fatigue detected mid-week, but stamina attribute growth compensated effectively.');
  const [nextWeekPlan, setNextWeekPlan] = useState('Increase push-up volume by 2 reps per set. Introduce progressive overload on core exercises.');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const problemOptions = ['Time constraints', 'Fatigue', 'Low motivation', 'Injury/Pain', 'Too hard', 'Too easy'];

  const handleNextStep = async () => {
    if (step === 2) {
      setIsAnalyzing(true);
      try {
        if (settings.apiKey) {
          const res = await fetch('/api/gemini/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              apiKey: settings.apiKey,
              model: settings.model,
              prompt: `Analyze weekly hunter performance: Weight: ${weight}kg, Problems: ${problems.join(', ')}, Energy: ${energy}/5, Sleep: ${sleep}/5, Soreness: ${soreness}/5. Notes: ${notes}.
Return a JSON object with:
- aiAnalysis (string, what went well, causes, fixes)
- nextWeekPlan (string, next week's routine/quests adjusted difficulty)`,
              responseSchema: {
                type: 'OBJECT',
                properties: {
                  aiAnalysis: { type: 'STRING' },
                  nextWeekPlan: { type: 'STRING' },
                },
              },
            }),
          });
          const data = await res.json();
          if (data.text) {
            const parsed = JSON.parse(data.text);
            setAiAnalysis(parsed.aiAnalysis);
            setNextWeekPlan(parsed.nextWeekPlan);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsAnalyzing(false);
      }
    }
    setStep(step + 1);
  };

  const handleComplete = () => {
    const review: WeeklyReview = {
      id: `wr-${Date.now()}`,
      weekStart: new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0],
      completedQuests: 18,
      missedQuests: 2,
      totalMinutes: 315,
      xpGained: 2100,
      statGrowth: { strength: 4, agility: 3, stamina: 4 },
      weight,
      feedback: {
        problems,
        energy,
        sleep,
        soreness,
        bestQuest: 'Daily Conditioning Protocol',
        worstQuest: 'Boss Challenge Gate',
        notes,
      },
      aiAnalysis,
      nextWeekPlan,
      status: 'completed',
    };
    onSaveWeeklyReview(review);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="system-window w-full max-w-md rounded-2xl overflow-hidden flex flex-col p-6 space-y-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-cyan-500/30 pb-3">
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-cyan-400" />
                <span className="font-orbitron font-bold text-cyan-300 text-sm tracking-wider">
                  [ WEEKLY EVALUATION: STEP {step} / 4 ]
                </span>
              </div>
              <span className="text-xs font-orbitron text-slate-400">{Math.round((step / 4) * 100)}%</span>
            </div>

            {/* Step 1: Auto Summary & Weight Check-in */}
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="font-orbitron font-bold text-lg text-white">Weight Check-in & Summary</h2>
                <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/30 space-y-2 font-orbitron text-xs">
                  <div className="text-cyan-400 font-bold">WEEKLY SUMMARY</div>
                  <div className="text-slate-300">Quests Completed: <span className="text-white font-bold">18 / 20</span></div>
                  <div className="text-slate-300">Total Training Time: <span className="text-white font-bold">315 Minutes</span></div>
                  <div className="text-slate-300">XP Gained: <span className="text-cyan-300 font-bold">+2,100 XP</span></div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-orbitron">Current Weight (kg): {weight} kg</label>
                  <input
                    type="range"
                    min="40"
                    max="150"
                    step="0.1"
                    value={weight}
                    onChange={(e) => setWeight(Number(e.target.value))}
                    className="w-full accent-cyan-400 mt-1"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-orbitron">
                    <span>Diff vs Last Week: <span className="text-emerald-400">-0.7 kg</span></span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Feedback Questions */}
            {step === 2 && (
              <div className="space-y-4">
                <h2 className="font-orbitron font-bold text-lg text-white">System Feedback</h2>
                <p className="text-xs text-slate-400">Did you encounter any obstacles this week?</p>
                <div className="grid grid-cols-2 gap-2">
                  {problemOptions.map((prob) => {
                    const selected = problems.includes(prob);
                    return (
                      <div
                        key={prob}
                        onClick={() => {
                          const newProbs = selected ? problems.filter((p) => p !== prob) : [...problems, prob];
                          setProblems(newProbs);
                        }}
                        className={`p-2.5 rounded-xl border cursor-pointer text-xs font-orbitron text-center transition-all ${
                          selected ? 'border-cyan-400 bg-cyan-500/20 text-cyan-300 box-glow-cyan' : 'border-slate-800 bg-slate-900/60 text-slate-400'
                        }`}
                      >
                        {prob}
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="text-xs text-slate-400 font-orbitron">Energy Level (1-5): {energy}</label>
                    <input type="range" min="1" max="5" value={energy} onChange={(e) => setEnergy(Number(e.target.value))} className="w-full accent-cyan-400" />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 font-orbitron">Sleep Quality (1-5): {sleep}</label>
                    <input type="range" min="1" max="5" value={sleep} onChange={(e) => setSleep(Number(e.target.value))} className="w-full accent-cyan-400" />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: AI Analysis */}
            {step === 3 && (
              <div className="space-y-4">
                <h2 className="font-orbitron font-bold text-lg text-white flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
                  <span>AI System Analysis</span>
                </h2>
                {isAnalyzing ? (
                  <div className="text-center py-10 font-orbitron text-cyan-400 text-xs animate-pulse">
                    Analyzing hunter vitals and generating evaluation...
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-500/40 text-xs text-slate-200 leading-relaxed space-y-2 box-glow-cyan">
                    <p>{aiAnalysis}</p>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Next-Week Plan & Approval */}
            {step === 4 && (
              <div className="space-y-4">
                <h2 className="font-orbitron font-bold text-lg text-white">Next Week's System Routine</h2>
                <p className="text-xs text-slate-400">Review and tweak the AI-generated quest plan for next week:</p>
                <textarea
                  value={nextWeekPlan}
                  onChange={(e) => setNextWeekPlan(e.target.value)}
                  rows={4}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-cyan-500/40 text-xs text-slate-200 font-orbitron focus:outline-none resize-none"
                />
              </div>
            )}

            {/* Footer Navigation */}
            <div className="flex items-center justify-between pt-4 border-t border-cyan-500/20">
              {step > 1 ? (
                <button
                  onClick={() => setStep(step - 1)}
                  className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 font-orbitron text-xs flex items-center space-x-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  onClick={handleNextStep}
                  disabled={isAnalyzing}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-orbitron font-bold text-xs flex items-center space-x-1 box-glow-cyan"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleComplete}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-500 text-black font-orbitron font-bold text-xs flex items-center space-x-1 box-glow-cyan"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Approve & Complete Review</span>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
