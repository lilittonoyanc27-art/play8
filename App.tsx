import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trophy, 
  User, 
  CheckCircle2, 
  AlertCircle, 
  BookOpen, 
  Info, 
  RotateCcw, 
  ArrowRight, 
  Sparkles,
  Swords,
  Crown,
  History,
  Languages,
  AlertTriangle
} from 'lucide-react';
import { GERUND_DATA, GERUND_THEORY, GerundQuestion } from './constants';

type GameState = 'start' | 'theory' | 'playing' | 'results';
type Player = 'Gor' | 'Gayane';

export default function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState({ Gor: 0, Gayane: 0 });
  const [currentPlayer, setCurrentPlayer] = useState<Player>('Gor');
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [shuffledQuests, setShuffledQuests] = useState<GerundQuestion[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);

  useEffect(() => {
    if (gameState === 'start') {
      setShuffledQuests([...GERUND_DATA].sort(() => 0.5 - Math.random()));
    }
  }, [gameState]);

  const startGame = () => {
    setGameState('playing');
    setCurrentIndex(0);
    setScores({ Gor: 0, Gayane: 0 });
    setCurrentPlayer('Gor');
    setFeedback(null);
    setShowExplanation(false);
  };

  const handleAnswer = (answer: string) => {
    if (feedback) return;
    
    const isCorrect = answer === shuffledQuests[currentIndex].correct;
    if (isCorrect) {
      setScores(prev => ({ ...prev, [currentPlayer]: prev[currentPlayer] + 1 }));
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }
    setShowExplanation(true);
  };

  const handleNext = () => {
    setFeedback(null);
    setShowExplanation(false);
    if (currentIndex < shuffledQuests.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setCurrentPlayer(prev => prev === 'Gor' ? 'Gayane' : 'Gor');
    } else {
      setGameState('results');
    }
  };

  const winner = scores.Gor > scores.Gayane ? 'Gor' : scores.Gayane > scores.Gor ? 'Gayane' : 'Draw';

  return (
    <div className="min-h-screen bg-[#111111] text-slate-100 font-sans flex flex-col overflow-hidden selection:bg-red-500 selection:text-white">
      {/* Spanish Flag Theme Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="h-1/3 bg-red-600" />
        <div className="h-1/3 bg-yellow-500" />
        <div className="h-1/3 bg-red-600" />
      </div>

      <header className="bg-black/80 backdrop-blur-md border-b-4 border-yellow-500 px-6 py-4 z-50 sticky top-0 shadow-2xl">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <PlayerScoreCard name="ԳՈՌ" score={scores.Gor} active={currentPlayer === 'Gor'} color="red" />
          
          <div className="flex flex-col items-center">
            <div className="bg-yellow-500 p-2 rounded-full border-2 border-red-600">
                <Languages className="text-black animate-pulse" size={24} />
            </div>
            <span className="text-[10px] font-black uppercase text-yellow-500 mt-1 tracking-widest bg-red-950 px-3 py-0.5 rounded-full border border-red-800">
              {currentIndex + 1} / {shuffledQuests.length || 10}
            </span>
          </div>

          <PlayerScoreCard name="ԳԱՅԱՆԵ" score={scores.Gayane} active={currentPlayer === 'Gayane'} color="yellow" textRight />
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto p-6 flex flex-col justify-center relative z-10">
        <AnimatePresence mode="wait">
          {gameState === 'start' && (
            <motion.div 
              key="start"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="text-center space-y-8"
            >
              <div className="space-y-4">
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="inline-block bg-yellow-500/10 p-8 rounded-full border-4 border-yellow-500/50 shadow-[0_0_50px_rgba(234,179,8,0.2)]"
                >
                  <Languages size={80} className="text-yellow-500" />
                </motion.div>
                <h2 className="text-5xl md:text-7xl font-black italic uppercase tracking-tighter text-white">
                   GERUNDIO <span className="text-red-600 block italic">VS -ING</span>
                </h2>
                <p className="text-yellow-500/80 font-bold uppercase text-sm tracking-[0.4em] max-w-2xl mx-auto">
                  Սովորեք իսպաներենի Gerundio-ն անգլերենի համեմատությամբ
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                <button 
                  onClick={() => setGameState('theory')}
                  className="px-10 py-5 bg-black border-2 border-yellow-500 text-yellow-500 rounded-2xl font-black text-xl uppercase tracking-widest hover:bg-yellow-500 hover:text-black transition-all flex items-center justify-center gap-3 shadow-xl"
                >
                  <BookOpen size={24} /> Տեսություն
                </button>
                <button 
                  onClick={startGame}
                  className="px-10 py-5 bg-red-600 text-white rounded-2xl font-black text-xl uppercase tracking-widest hover:bg-red-700 hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(220,38,38,0.3)]"
                >
                  <Swords size={24} /> Սկսել Մարտը
                </button>
              </div>
            </motion.div>
          )}

          {gameState === 'theory' && (
            <motion.div 
              key="theory"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-6 max-h-[80vh] overflow-y-auto pr-4 custom-scrollbar"
            >
              <div className="bg-zinc-900/90 border-2 border-yellow-500/30 p-8 rounded-[2.5rem] shadow-2xl">
                <h2 className="text-4xl font-black text-yellow-500 mb-8 uppercase italic tracking-tighter flex items-center gap-3 border-b-2 border-red-600 pb-4">
                  <Sparkles size={32} className="text-red-500" /> GERUNDIO (Իսպաներեն) VS -ING (Անգլերեն)
                </h2>
                
                <div className="space-y-10">
                  {GERUND_THEORY.map((section, idx) => (
                    <div key={idx} className="space-y-4">
                      <h3 className="text-2xl font-black text-red-500 uppercase italic">{section.title}</h3>
                      <p className="text-slate-300 font-medium leading-relaxed">{section.content}</p>
                      
                      {section.table && (
                        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-black/50">
                          <table className="w-full text-left">
                            <thead className="bg-red-950/30 text-red-500 text-[10px] items-center uppercase tracking-widest font-black ring-1 ring-red-900/50">
                               <tr>
                                 <th className="px-4 py-3">Իսպաներեն</th>
                                 <th className="px-4 py-3">Անգլերեն</th>
                                 <th className="px-4 py-3">Օրինակ</th>
                               </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800">
                              {section.table.map((row, i) => (
                                <tr key={i} className="hover:bg-zinc-800/30 transition-colors">
                                  <td className="px-4 py-3 font-bold text-yellow-500">{row.span}</td>
                                  <td className="px-4 py-3 text-slate-400">{row.eng}</td>
                                  <td className="px-4 py-3 italic text-sm">{row.example}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {section.examples && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {section.examples.map((ex, i) => (
                            <div key={i} className="p-4 bg-black/40 border border-zinc-800 rounded-xl">
                               <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-1">{ex.lang}</p>
                               <p className="text-white font-black text-lg">{ex.form}</p>
                               <p className="text-yellow-500/70 italic text-sm mt-1">{ex.ex}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {section.points && (
                        <div className="space-y-3">
                          {section.points.map((p, i) => (
                            <div key={i} className="flex gap-4 p-4 bg-red-950/20 border-l-4 border-red-600 rounded-r-xl">
                               <AlertTriangle className="text-red-500 shrink-0" size={20} />
                               <div>
                                 <p className="text-white font-black uppercase text-xs tracking-widest mb-1">{p.label}</p>
                                 <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
                               </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              
              <button 
                onClick={startGame}
                className="w-full py-6 bg-yellow-500 text-black rounded-3xl font-black text-xl uppercase tracking-widest hover:bg-yellow-400 transition-all shadow-xl shadow-yellow-500/20"
              >
                Սկսել Մրցույթը <ArrowRight className="inline ml-1" />
              </button>
            </motion.div>
          )}

          {gameState === 'playing' && (
            <motion.div 
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-12"
            >
              <div className="text-center space-y-10">
                <div className="relative inline-block max-w-4xl w-full">
                  <div className="bg-zinc-900/80 backdrop-blur-sm p-10 rounded-[3rem] border-4 border-yellow-500/20 shadow-2xl relative">
                    <div className="absolute top-0 right-0 p-4">
                       <History className="text-yellow-500/20" size={40} />
                    </div>
                    <p className="text-red-600 font-black uppercase text-xs tracking-[0.3em] mb-4">Թարգմանություն՝ {shuffledQuests[currentIndex]?.translation}</p>
                    <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase leading-tight italic">
                      {shuffledQuests[currentIndex]?.sentence.split('____').map((part, i) => (
                        <React.Fragment key={i}>
                          {part}
                          {i === 0 && (
                            <span className={`inline-block border-b-4 mx-2 transition-all duration-300 px-4 min-w-[140px] ${feedback ? (feedback === 'correct' ? 'text-green-500 border-green-500' : 'text-red-600 border-red-600') : 'text-yellow-500 border-yellow-500/30 border-dashed'}`}>
                              {feedback ? shuffledQuests[currentIndex].correct : '????'}
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto px-4">
                  {shuffledQuests[currentIndex]?.options.map((opt, i) => (
                    <button
                      key={i}
                      disabled={!!feedback}
                      onClick={() => handleAnswer(opt)}
                      className={`
                        py-6 px-4 rounded-2xl font-black text-2xl italic uppercase transition-all border-4
                        ${feedback && opt === shuffledQuests[currentIndex].correct 
                          ? 'bg-green-600 border-green-500 text-white scale-105 shadow-[0_0_20px_rgba(34,197,94,0.4)]' 
                          : feedback && opt !== shuffledQuests[currentIndex].correct
                            ? 'bg-zinc-900 border-zinc-800 text-zinc-700 opacity-50 grayscale pointer-events-none'
                            : 'bg-zinc-900 border-yellow-500/10 text-yellow-500 hover:border-yellow-500 hover:bg-zinc-800'
                        }
                      `}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                <AnimatePresence>
                  {showExplanation && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-8 bg-zinc-900 rounded-[2rem] border-4 border-red-600/20 max-w-2xl mx-auto shadow-2xl text-left relative overflow-hidden"
                    >
                       <div className="flex items-start gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${feedback === 'correct' ? 'bg-green-500/20 text-green-500' : 'bg-red-600/20 text-red-600'}`}>
                            <Info size={24} />
                          </div>
                          <div className="flex-1">
                            <p className="font-black text-yellow-500 uppercase text-xs tracking-widest mb-1 opacity-40">Բացատրություն</p>
                            <p className="text-slate-300 font-bold text-lg leading-relaxed">{shuffledQuests[currentIndex].explanation}</p>
                            <button 
                              onClick={handleNext}
                              className="mt-6 flex items-center justify-center gap-3 bg-red-600 text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-red-700 transition-all w-full md:w-auto shadow-lg"
                            >
                               ՀԱՋՈՐԴԸ <ArrowRight size={20} />
                            </button>
                          </div>
                       </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Feedback Overlay */}
              <AnimatePresence>
                {feedback && !showExplanation && (
                  <motion.div 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.5, opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none z-[100]"
                  >
                    {feedback === 'correct' ? (
                       <div className="flex flex-col items-center">
                          <CheckCircle2 size={160} className="text-green-500 drop-shadow-[0_0_40px_rgba(34,197,94,0.5)]" />
                          <motion.span 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="text-5xl font-black italic text-green-500 mt-6 tracking-tighter"
                          >
                             +10 ՄԻԱՎՈՐ
                          </motion.span>
                       </div>
                    ) : (
                       <div className="flex flex-col items-center">
                          <AlertCircle size={160} className="text-red-600 drop-shadow-[0_0_40px_rgba(220,38,38,0.5)]" />
                          <motion.span 
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="text-5xl font-black italic text-red-600 mt-6 uppercase tracking-tighter"
                          >
                             ՍԽԱԼ Է
                          </motion.span>
                       </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}

          {gameState === 'results' && (
            <motion.div 
              key="results"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center space-y-12"
            >
              <div className="relative inline-block">
                <div className={`w-64 h-64 rounded-[4rem] rotate-12 flex items-center justify-center mx-auto shadow-[0_30px_60px_rgba(0,0,0,0.5)] border-8 ${winner === 'Gor' ? 'border-red-600 bg-red-950' : winner === 'Gayane' ? 'border-yellow-500 bg-yellow-950' : 'border-zinc-500 bg-zinc-900'}`}>
                  {winner === 'Draw' ? (
                    <Trophy size={120} className="text-white -rotate-12" />
                  ) : (
                    <Crown size={120} className="text-white -rotate-12 animate-pulse" />
                  )}
                </div>
              </div>
              
              <div className="space-y-4">
                <h2 className="text-6xl md:text-8xl font-black italic uppercase text-white tracking-tighter leading-none">
                  {winner === 'Draw' ? "ՀԱՎԱՍԱՐ" : `${winner === 'Gor' ? 'ԳՈՌԸ' : 'ԳԱՅԱՆԵՆ'} ՀԱՂԹԵՑ`}
                </h2>
                <div className="flex justify-center gap-10 py-8">
                  <ResultStat name="ԳՈՌ" score={scores.Gor} color="text-red-500" />
                  <ResultStat name="ԳԱՅԱՆԵ" score={scores.Gayane} color="text-yellow-500" />
                </div>
              </div>

              <button 
                onClick={() => setGameState('start')}
                className="px-16 py-8 bg-yellow-500 text-black rounded-3xl font-black text-2xl uppercase tracking-widest hover:bg-yellow-400 shadow-2xl transition-all flex items-center justify-center gap-4 mx-auto"
              >
                <RotateCcw size={28} /> ՎԵՐԱՍԿՍԵԼ
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="px-8 py-10 text-center">
        <div className="max-w-xs mx-auto h-1 bg-yellow-500/20 rounded-full mb-4" />
        <p className="text-yellow-500/20 font-black italic uppercase tracking-[0.3em] text-[10px]">
          GERUNDIO VS -ING ENGINE • SPAIN EDITION • 2026
        </p>
      </footer>
    </div>
  );
}

function PlayerScoreCard({ name, score, active, color, textRight }: any) {
  const isRed = color === 'red';
  return (
    <div className={`flex items-center gap-4 transition-all duration-500 ${active ? 'scale-110 opacity-100' : 'opacity-30 grayscale'}`}>
      {!textRight && (
        <div className={`w-12 h-12 ${isRed ? 'bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.4)]' : 'bg-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.4)]'} rounded-xl flex items-center justify-center text-white ring-2 ring-white/10`}>
            <User size={24} className={!isRed ? 'text-black' : ''} />
        </div>
      )}
      <div className={textRight ? 'text-right' : 'text-left'}>
        <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest leading-none mb-1">{name}</p>
        <p className={`text-2xl font-black ${isRed ? 'text-red-500' : 'text-yellow-500'} leading-none`}>{score}</p>
      </div>
      {textRight && (
        <div className={`w-12 h-12 ${isRed ? 'bg-red-600 shadow-[0_0_20px_rgba(220,38,38,0.4)]' : 'bg-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.4)]'} rounded-xl flex items-center justify-center text-white ring-2 ring-white/10`}>
            <User size={24} className={!isRed ? 'text-black' : ''} />
        </div>
      )}
    </div>
  );
}

function ResultStat({ name, score, color }: any) {
  return (
    <div className="bg-zinc-900 p-6 rounded-3xl border-2 border-white/5 shadow-inner min-w-[120px]">
      <p className="text-[10px] font-black uppercase text-slate-500 mb-1">{name}</p>
      <p className={`text-5xl font-black ${color} italic`}>{score}</p>
    </div>
  );
}
