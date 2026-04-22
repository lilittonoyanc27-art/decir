import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  BookOpen, 
  Swords, 
  CheckCircle2, 
  XCircle, 
  User, 
  ArrowRight, 
  RotateCcw,
  MessageSquare,
  Mic2,
  Info,
  Flame
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Types ---

interface Question {
  id: number;
  sentence: string;
  options: string[];
  correct: string;
  explanation: string;
}

// --- Data ---

const QUESTIONS: Question[] = [
  { id: 1, sentence: "Yo ____ español e italiano.", options: ["hablo", "digo"], correct: "hablo", explanation: "Լեզուներին տիրապետելու կամ խոսելու համար օգտագործվում է 'hablar':" },
  { id: 2, sentence: "Él me ____ la verdad siempre.", options: ["habla", "dice"], correct: "dice", explanation: "Ինֆորմացիա հայտնելու կամ ասելու համար (ճշմարտություն, սուտ) օգտագործվում է 'decir':" },
  { id: 3, sentence: "Ellos ____ mucho por teléfono.", options: ["hablan", "dicen"], correct: "hablan", explanation: "Զրուցելու կամ խոսելու ընթացքի համար օգտագործվում է 'hablar':" },
  { id: 4, sentence: "¿Qué ____ tú sobre este tema?", options: ["hablas", "dices"], correct: "dices", explanation: "Կարծիք հայտնելու կամ ինչ-որ բան ասելու համար օգտագործվում է 'decir':" },
  { id: 5, sentence: "Nosotros ____ con el profesor.", options: ["hablamos", "decimos"], correct: "hablamos", explanation: "Ինչ-որ մեկի հետ զրուցելը 'hablar' է:" },
  { id: 6, sentence: "Ella ____ que está cansada.", options: ["habla", "dice"], correct: "dice", explanation: "Միտք հայտնելու կամ ասելու համար (քանի որ հաջորդում է 'que') օգտագործվում է 'decir':" },
  { id: 7, sentence: "Yo le ____ 'hola' a Marta.", options: ["hablo", "digo"], correct: "digo", explanation: "Կոնկրետ բառեր ասելու համար օգտագործվում է 'decir':" },
  { id: 8, sentence: "Tú ____ muy rápido.", options: ["hablas", "dices"], correct: "hablas", explanation: "Խոսելու ձևի կամ արագության մասին 'hablar' բայն է:" },
  { id: 9, sentence: "Juan ____ mentiras a veces.", options: ["habla", "dice"], correct: "dice", explanation: "Սուտ ասելը միշտ 'decir mentiras' է:" },
  { id: 10, sentence: "¿Puedo ____ contigo un momento?", options: ["hablar", "decir"], correct: "hablar", explanation: "Մեկի հետ զրուցել խնդրելը 'hablar' է:" },
  { id: 11, sentence: "Ellos me ____ que vendrán mañana.", options: ["hablan", "dicen"], correct: "dicen", explanation: "Ինֆորմացիա հայտնելիս (որ կգան) օգտագործվում է 'decir':" },
  { id: 12, sentence: "Ustedes ____ muy bien el francés.", options: ["hablan", "dicen"], correct: "hablan", explanation: "Լեզվով խոսելը 'hablar' է:" },
  { id: 13, sentence: "No ____ nada, por favor.", options: ["hables", "digas"], correct: "digas", explanation: "Ոչինչ չասելու հրամանը/խնդրանքը 'decir' բայով է:" },
  { id: 14, sentence: "Amo ____ con mi abuela.", options: ["hablar", "decir"], correct: "hablar", explanation: "Զրուցել սիրելը 'hablar' է:" },
  { id: 15, sentence: "¿Cómo se ____ esto en español?", options: ["habla", "dice"], correct: "dice", explanation: "«Ինչպե՞ս է ասվում» հարցը միշտ 'decir' բայով է:" }
];

export default function GorGayaneCompetition() {
  const [view, setView] = useState<'intro' | 'theory' | 'play' | 'result'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [scores, setScores] = useState({ Gor: 0, Gayane: 0 });
  const [turn, setTurn] = useState<'Gor' | 'Gayane'>('Gor');
  const [feedback, setFeedback] = useState<{ correct: boolean; msg: string } | null>(null);

  const startCompetition = () => {
    setCurrentIdx(0);
    setScores({ Gor: 0, Gayane: 0 });
    setTurn('Gor');
    setFeedback(null);
    setView('play');
  };

  const handleAnswer = (option: string) => {
    if (feedback) return;
    
    const isCorrect = option === QUESTIONS[currentIdx].correct;
    if (isCorrect) {
      setScores(prev => ({ ...prev, [turn]: prev[turn] + 1 }));
    }
    setFeedback({ correct: isCorrect, msg: QUESTIONS[currentIdx].explanation });
  };

  const nextStep = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setTurn(turn === 'Gor' ? 'Gayane' : 'Gor');
      setFeedback(null);
    } else {
      setView('result');
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans p-6 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute inset-x-0 bottom-0 top-0 pointer-events-none opacity-20">
         <div className="absolute top-[10%] left-[10%] w-[40%] h-[40%] bg-orange-600 rounded-full blur-[120px]" />
         <div className="absolute bottom-[10%] right-[10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[120px]" />
      </div>

      <AnimatePresence mode="wait">
        
        {/* INTRO VIEW */}
        {view === 'intro' && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.1 }}
            className="text-center z-10 max-w-lg space-y-10"
          >
            <div className="space-y-6">
               <div className="flex justify-center gap-4">
                  <div className="w-20 h-20 bg-orange-500 rounded-3xl flex items-center justify-center shadow-xl rotate-[-6deg]">
                    <User size={40} className="text-white" />
                  </div>
                  <div className="w-20 h-20 bg-blue-500 rounded-3xl flex items-center justify-center shadow-xl rotate-[6deg]">
                    <User size={40} className="text-white" />
                  </div>
               </div>
               <h1 className="text-5xl font-black italic tracking-tighter uppercase leading-none">
                 Գոռ <span className="text-stone-500">vs</span> Գայանե
               </h1>
               <p className="text-stone-400 font-medium italic">
                 Մրցույթ **Decir** և **Hablar** բայերի շուրջ։ Ո՞վ ավելի լավ գիտի իսպաներեն։
               </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
               <button 
                 onClick={() => setView('theory')}
                 className="w-full py-5 bg-stone-900 border border-stone-800 rounded-full font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-stone-800 transition-all"
               >
                 <BookOpen size={16} /> Կարդալ Տեսությունը
               </button>
               <button 
                 onClick={startCompetition}
                 className="w-full py-6 bg-orange-600 rounded-full font-black text-2xl uppercase italic tracking-tighter group flex items-center justify-center gap-3 active:scale-95 transition-all shadow-2xl"
               >
                 Uկսել Մրցույթը <Swords size={24} className="group-hover:rotate-12 transition-transform" />
               </button>
            </div>
          </motion.div>
        )}

        {/* THEORY VIEW */}
        {view === 'theory' && (
          <motion.div 
            key="theory"
            initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
            className="z-10 max-w-3xl w-full bg-stone-900/80 backdrop-blur-xl border border-stone-800 p-8 md:p-12 rounded-[50px] space-y-12 shadow-3xl"
          >
            <div className="text-center space-y-2">
               <h2 className="text-4xl font-black italic tracking-tighter uppercase text-orange-500">Decir vs Hablar</h2>
               <p className="text-stone-400 italic">Իմացե՛ք տարբերությունը նախքան մրցույթը սկսելը։</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-4 bg-orange-500/5 p-8 rounded-3xl border border-orange-500/10">
                  <h3 className="text-xl font-black italic text-orange-500 flex items-center gap-2 underline decoration-orange-500/30">
                    <MessageSquare size={20} /> HABLAR
                  </h3>
                  <p className="text-sm leading-relaxed opacity-80">
                    Օգտագործվում է, երբ խոսքը **խոսելու ընթացքի**, **զրուցելու** կամ **լեզուներին տիրապետելու** մասին է։
                  </p>
                  <ul className="text-xs space-y-2 italic text-stone-400">
                    <li>• Hablo con mi amigo.</li>
                    <li>• ¿Hablas español?</li>
                    <li>• El bebe ya habla.</li>
                  </ul>
               </div>

               <div className="space-y-4 bg-blue-500/5 p-8 rounded-3xl border border-blue-500/10">
                  <h3 className="text-xl font-black italic text-blue-500 flex items-center gap-2 underline decoration-blue-500/30">
                    <Mic2 size={20} /> DECIR
                  </h3>
                  <p className="text-sm leading-relaxed opacity-80">
                    Օգտագործվում է, երբ **ինֆորմացիա ենք հայտնում**, **կոնկրետ բան ենք ասում** կամ մեջբերում անում։
                  </p>
                  <ul className="text-xs space-y-2 italic text-stone-400">
                    <li>• Te digo la verdad.</li>
                    <li>• Ella dice que sí.</li>
                    <li>• Dime tu nombre.</li>
                  </ul>
               </div>
            </div>

            <div className="bg-stone-950 p-6 rounded-2xl border border-stone-800 italic text-xs text-stone-500 flex items-start gap-3">
               <Info size={16} className="text-orange-500 shrink-0" />
               Հուշում. Եթե նախադասության մեջ կա "que" (որ), հիմնականում օգտագործվում է "decir": Եթե խոսում եք լեզվով՝ "hablar":
            </div>

            <button 
              onClick={() => setView('intro')}
              className="w-full py-5 bg-white text-stone-900 rounded-full font-black text-xl uppercase italic tracking-tighter"
            >
              Վերադառնալ
            </button>
          </motion.div>
        )}

        {/* PLAY VIEW */}
        {view === 'play' && (
          <motion.div 
            key="play"
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            className="z-10 w-full max-w-4xl space-y-8"
          >
            {/* SCOREBOARD */}
            <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
               <div className={`p-6 rounded-[32px] border-4 transition-all ${turn === 'Gor' ? 'bg-orange-600 border-white scale-105 shadow-2xl' : 'bg-stone-900 border-stone-800 opacity-50'}`}>
                  <div className="flex items-center justify-between">
                     <span className="font-black italic uppercase tracking-tighter text-xl">Գոռ</span>
                     <Flame size={24} className={turn === 'Gor' ? 'text-white animate-pulse' : 'text-stone-700'} />
                  </div>
                  <span className="text-4xl font-black italic leading-none">{scores.Gor}</span>
               </div>
               <div className={`p-6 rounded-[32px] border-4 transition-all ${turn === 'Gayane' ? 'bg-blue-600 border-white scale-105 shadow-2xl' : 'bg-stone-900 border-stone-800 opacity-50'}`}>
                  <div className="flex items-center justify-between">
                     <span className="font-black italic uppercase tracking-tighter text-xl">Գայանե</span>
                     <Flame size={24} className={turn === 'Gayane' ? 'text-white animate-pulse' : 'text-stone-700'} />
                  </div>
                  <span className="text-4xl font-black italic leading-none">{scores.Gayane}</span>
               </div>
            </div>

            {/* QUESTION CARD */}
            <div className="bg-stone-900 border border-stone-800 p-10 md:p-16 rounded-[60px] shadow-3xl space-y-12 text-center relative overflow-hidden">
               <div className="text-center space-y-4">
                  <span className="text-[10px] font-black uppercase tracking-[0.5em] text-stone-600">Հարց {currentIdx + 1} / {QUESTIONS.length}</span>
                  <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter leading-tight text-white px-4">
                    {QUESTIONS[currentIdx].sentence.split('____').map((p, i) => (
                      <React.Fragment key={i}>
                        {p} {i === 0 && <span className="text-orange-500 underline decoration-orange-500/20 underline-offset-8">____</span>}
                      </React.Fragment>
                    ))}
                  </h2>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-md mx-auto w-full">
                 {QUESTIONS[currentIdx].options.map(opt => (
                   <button 
                    key={opt}
                    disabled={!!feedback}
                    onClick={() => handleAnswer(opt)}
                    className={`py-8 rounded-[35px] font-black text-3xl uppercase tracking-tighter transition-all ${
                      feedback ? (opt === QUESTIONS[currentIdx].correct ? 'bg-green-500 text-white' : 'bg-stone-950 opacity-20')
                      : 'bg-stone-950 hover:bg-stone-800 border-b-8 border-black active:scale-95 active:border-b-4'
                    }`}
                   >
                     {opt}
                   </button>
                 ))}
               </div>

               <AnimatePresence>
                 {feedback && (
                   <motion.div 
                     initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                     className={`p-6 rounded-[32px] flex items-center justify-between border-4 bg-stone-950/50 ${feedback.correct ? 'border-green-500' : 'border-red-500'}`}
                   >
                      <div className="flex items-center gap-4 text-left">
                         {feedback.correct ? <CheckCircle2 className="text-green-500" size={32} /> : <XCircle className="text-red-500" size={32} />}
                         <div className="space-y-1">
                            <p className={`font-black uppercase tracking-widest text-[10px] ${feedback.correct ? 'text-green-400' : 'text-red-400'}`}>
                               {feedback.correct ? 'Ճիշտ է' : 'Սխալ է'}
                            </p>
                            <p className="text-stone-300 font-bold italic text-sm leading-tight max-w-sm">{feedback.msg}</p>
                         </div>
                      </div>
                      <button onClick={nextStep} className="bg-white text-stone-950 p-5 rounded-2xl hover:scale-110 active:scale-90 transition-transform">
                         <ArrowRight size={24} />
                      </button>
                   </motion.div>
                 )}
               </AnimatePresence>
            </div>
          </motion.div>
        )}

        {/* RESULT VIEW */}
        {view === 'result' && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            className="z-10 text-center space-y-10 max-w-lg w-full"
          >
            <Trophy size={120} className="mx-auto text-yellow-500 drop-shadow-[0_0_50px_rgba(234,179,8,0.4)]" />
            
            <div className="space-y-4">
               <h2 className="text-5xl font-black italic tracking-tighter uppercase leading-none">Մրցույթն ավարտվեց</h2>
               <div className="bg-stone-900 border border-stone-800 p-8 rounded-[40px] space-y-6">
                  <div className="flex justify-between items-center bg-orange-600 p-5 rounded-3xl border-b-4 border-orange-800">
                     <span className="font-black italic uppercase text-xl">Գոռ</span>
                     <span className="text-3xl font-black">{scores.Gor}</span>
                  </div>
                  <div className="flex justify-between items-center bg-blue-600 p-5 rounded-3xl border-b-4 border-blue-800">
                     <span className="font-black italic uppercase text-xl">Գայանե</span>
                     <span className="text-3xl font-black">{scores.Gayane}</span>
                  </div>
               </div>
               <p className="text-xl font-bold text-stone-400 mt-6 italic">
                  {scores.Gor > scores.Gayane ? "Հաղթեց Գոռը։ Գերազանց է։" : scores.Gayane > scores.Gor ? "Հաղթեց Գայանեն։ Փայլուն է։" : "Ոչ-ոքի։ Դուք երկուսդ էլ լավն եք:"}
               </p>
            </div>

            <button 
             onClick={() => setView('intro')}
             className="w-full py-8 bg-white text-stone-950 rounded-full font-black text-2xl uppercase italic tracking-tighter active:scale-95 transition-transform flex items-center justify-center gap-3"
            >
              Նորից <RotateCcw size={28} />
            </button>
          </motion.div>
        )}

      </AnimatePresence>

      <footer className="fixed bottom-10 opacity-10 pointer-events-none text-center w-full">
         <p className="text-[10px] font-black uppercase tracking-[1em] text-stone-500 italic">Gor vs Gayane Spanish Battle</p>
      </footer>
    </div>
  );
}
