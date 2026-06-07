import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RefreshCcw, ScrollText } from 'lucide-react';

// --- Types & Data ---

type Fortune = {
  rank: string;
  advice: string;
  love: string;
  wish: string;
  color: string;
  description: string;
  number: string;
};

const FORTUNES: Fortune[] = [
  {
    number: "第一番",
    rank: "大吉",
    description: "天の加護が厚く、すべてにおいて最高潮の運勢です。",
    advice: "謙虚さを忘れなければ、さらなる高みへと上り詰めるでしょう。",
    love: "運命の糸が目の前に。迷わず手を取ってください。",
    wish: "願わずとも叶うほどの勢いがあります。",
    color: "text-red-600"
  },
  {
    number: "第二番",
    rank: "大吉",
    description: "雲一つない晴天のような運勢。これまでの努力が花開きます。",
    advice: "新しいプロジェクトを始めるなら今が最適です。",
    love: "深い愛情に包まれます。感謝を言葉にしましょう。",
    wish: "高く望めば、その通りに成就します。",
    color: "text-red-600"
  },
  {
    number: "第五番",
    rank: "中吉",
    description: "順風満帆な時期です。足元を固めることでさらに安定します。",
    advice: "整理整頓が運気をさらに引き寄せます。",
    love: "誠実な態度が相手の心を動かします。",
    wish: "時間はかかりますが、確実に叶います。",
    color: "text-orange-600"
  },
  {
    number: "第七番",
    rank: "中吉",
    description: "知恵が冴え渡る時。直感に従って行動するのが吉です。",
    advice: "読書や学びが大きな財産となるでしょう。",
    love: "共通の趣味から仲が深まる予感。",
    wish: "具体的な計画を立てることで道が開けます。",
    color: "text-orange-600"
  },
  {
    number: "第十番",
    rank: "小吉",
    description: "日々のささやかな喜びが、あなたの心を豊かにします。",
    advice: "身近な人への親切が、巡り巡って自分を助けます。",
    love: "穏やかな時間が流れます。急がず育んで。",
    wish: "半分は叶いますが、欲を出しすぎないこと。",
    color: "text-yellow-600"
  },
  {
    number: "第十二番",
    rank: "小吉",
    description: "平穏無味が一番の幸せ。今は現状を楽しみましょう。",
    advice: "季節の食事を楽しみ、英気を養ってください。",
    love: "友人の紹介から良い縁がありそうです。",
    wish: "身の丈に合った願いなら叶います。",
    color: "text-yellow-600"
  },
  {
    number: "第十五番",
    rank: "吉",
    description: "安定した運気。何事も卒なくこなせる時期です。",
    advice: "ルーチンを大切にすることで、大きな失敗を防げます。",
    love: "自然体でいることが、あなたの魅力を引き立てます。",
    wish: "粘り強く取り組めば道は拓けます。",
    color: "text-green-600"
  },
  {
    number: "第十八番",
    rank: "吉",
    description: "周囲との調和が取れています。協力者に恵まれるでしょう。",
    advice: "チームワークを重んじ、感謝の気持ちを伝えて。",
    love: "信頼関係がより強固なものになります。",
    wish: "協力者を得ることで成就を早めます。",
    color: "text-green-600"
  },
  {
    number: "第二十二番",
    rank: "末吉",
    description: "夜明け前の静けさ。今はじっと耐え、力を溜める時です。",
    advice: "目先の利益よりも、長期的な視点を持ってください。",
    love: "少し距離を置くことで、大切さに気づけます。",
    wish: "今はまだ準備不足。基礎を磨きましょう。",
    color: "text-blue-600"
  },
  {
    number: "第二十五番",
    rank: "末吉",
    description: "小さな一歩が未来を変えます。焦らず、腐らずに進んで。",
    advice: "不要なものを断捨離すると、新しい風が入ります。",
    love: "自分磨きに最適な時期です。",
    wish: "小さな継続が大きな実りとなります。",
    color: "text-blue-600"
  },
  {
    number: "第三十番",
    rank: "吉",
    description: "意外な場所での幸運あり。探究心を大切に。",
    advice: "普段通らない道を通ってみると発見があります。",
    love: "旅先や外出先での出会いに注目。",
    wish: "想定外の形で叶うかもしれません。",
    color: "text-green-600"
  },
  {
    number: "第三十三番",
    rank: "凶",
    description: "少し波風が立ちやすい時。冷静沈着を心がけてください。",
    advice: "言葉遣いに気をつけることで災難を避けられます。",
    love: "意固地にならず、相手の意見も尊重して。",
    wish: "今はまだ困難が多い。時期を待ちましょう。",
    color: "text-gray-600"
  },
  {
    number: "第三十六番",
    rank: "凶",
    description: "無理な計画は破綻の元。一旦立ち止まる勇気を。",
    advice: "しっかり休息を取り、自分を癒してあげて。",
    love: "自分一人で抱え込まず、信頼できる人に相談を。",
    wish: "初心に帰ることで解決の糸口が見つかります。",
    color: "text-gray-600"
  },
  {
    number: "第四十二番",
    rank: "大凶",
    description: "最悪の事態は回避できます。不屈の精神で挑みましょう。",
    advice: "守りに徹することで、被害を最小限に抑えられます。",
    love: "今は試練の時。自分の内面を見つめ直して。",
    wish: "険しい道のりですが、諦めなければ光は見えます。",
    color: "text-slate-900"
  },
  {
    number: "第四十五番",
    rank: "大吉",
    description: "天命を知り、己を信じる時。万事順調に進みます。",
    advice: "大志を抱き、迷わず突き進んでください。",
    love: "最高の出会いがあります。運命を感じるでしょう。",
    wish: "天が味方しています。確信を持って。",
    color: "text-red-700"
  }
];

// --- Components ---

export default function App() {
  const [phase, setPhase] = useState<'idle' | 'shaking' | 'drawing' | 'result'>('idle');
  const [fortune, setFortune] = useState<Fortune | null>(null);

  const drawFortune = useCallback(() => {
    if (phase !== 'idle') return;
    
    setPhase('shaking');
    setFortune(null);

    // 1.5秒間振る演出
    setTimeout(() => {
      setPhase('drawing');
      
      const randomIndex = Math.floor(Math.random() * FORTUNES.length);
      setFortune(FORTUNES[randomIndex]);

      // 1.2秒かけて棒が出てくる演出
      setTimeout(() => {
        setPhase('result');
      }, 1200);
    }, 1500);
  }, [phase]);

  const reset = () => {
    setPhase('idle');
    setFortune(null);
  };

  return (
    <div className="min-h-screen bg-[#F8F4F0] text-[#2D241E] font-sans selection:bg-red-100 selection:text-red-900 overflow-x-hidden relative flex flex-col">
      {/* Background Image with Overlay */}
      <div className="fixed inset-0 z-0">
        <img 
          src="/src/assets/images/shrine_background_1778978547044.png" 
          alt="Shrine Background" 
          className="w-full h-full object-cover opacity-20 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F8F4F0] via-transparent to-[#F8F4F0]" />
      </div>

      <main className="flex-1 max-w-md mx-auto w-full flex flex-col items-center p-6 relative z-10">
        {/* Header Section */}
        <div className="w-full pt-4 pb-8 flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full flex flex-col items-center"
          >
            {/* Simple Torii Representation */}
            <div className="w-32 h-16 relative mb-4">
              <div className="absolute top-0 left-0 w-full h-2 bg-[#D93526] rounded-sm shadow-sm" />
              <div className="absolute top-3 left-[10%] w-[80%] h-1 bg-[#D93526]" />
              <div className="absolute top-0 left-1/4 w-2 h-16 bg-[#D93526] rounded-sm shadow-sm" />
              <div className="absolute top-0 right-1/4 w-2 h-16 bg-[#D93526] rounded-sm shadow-sm" />
            </div>

            <h1 className="text-[10px] uppercase tracking-[0.5em] font-bold text-[#D93526] mb-1">Spirit Box</h1>
            <p className="text-3xl font-serif font-black tracking-tight leading-tight text-center">
              開運招福。<br /><span className="text-[#D93526]">デジタルおみくじ</span>
            </p>
          </motion.div>
        </div>

        <div className="relative w-full flex-1 flex flex-col items-center justify-center min-h-[400px] mb-8">
          <AnimatePresence mode="wait">
            {phase !== 'result' ? (
              <motion.div
                key="box-container"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1,
                  x: phase === 'shaking' ? [0, -10, 10, -10, 10, 0] : 0,
                  rotate: phase === 'shaking' ? [-2, 2, -2, 2, 0] : 0
                }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ 
                  duration: phase === 'shaking' ? 0.3 : 0.8,
                  repeat: phase === 'shaking' ? Infinity : 0,
                }}
                className="cursor-pointer"
                onClick={drawFortune}
              >
                <div className="relative group">
                  {/* Drawing animation */}
                  <AnimatePresence>
                    {phase === 'drawing' && (
                      <motion.div
                        initial={{ y: 0, opacity: 0 }}
                        animate={{ y: -160, opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-48 bg-[#F5D76E] border border-[#D4AF37] rounded-sm shadow-sm flex items-start justify-center pt-4 z-0"
                      >
                        <div className="[writing-mode:vertical-rl] font-serif font-bold text-[8px] text-[#5C4033] opacity-60">
                           {fortune?.number}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Main Box */}
                  <div className="w-48 h-64 bg-[#D93526] rounded-t-xl rounded-b-[32px] relative flex flex-col items-center border-[6px] border-[#8D1911] border-t-[14px] shadow-2xl z-10 transition-transform group-active:scale-95">
                    <div className="mt-8 bg-[#F5D76E] w-12 h-32 flex items-center justify-center border-2 border-[#5C4033] rounded-sm shadow-inner">
                      <p className="[writing-mode:vertical-rl] text-[#5C4033] font-serif font-black text-xl tracking-[0.5em]">おみくじ</p>
                    </div>
                    <div className="absolute top-0 w-8 h-2 bg-[#2D241E] rounded-b-full shadow-inner" />
                  </div>
                  
                  {phase === 'idle' && (
                    <motion.div 
                      className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div className="bg-[#D93526] text-[#F8F4F0] px-6 py-2 rounded-full shadow-lg text-sm font-bold tracking-widest flex items-center gap-2 whitespace-nowrap">
                        <Sparkles size={14} /> 振って占う
                      </div>
                    </motion.div>
                  )}
                </div>
                
                {(phase === 'shaking' || phase === 'drawing') && (
                  <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 text-[#D93526] font-black tracking-[0.2em] animate-pulse whitespace-nowrap bg-[#F8F4F0]/90 px-4 py-1 rounded-full text-xs">
                    {phase === 'shaking' ? '運気向上を祈念中...' : 'くじが授けられました！'}
                  </div>
                )}
              </motion.div>
            ) : (
              fortune && (
                <motion.div
                  key="result-container"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full flex flex-col items-center py-2"
                >
                  <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="w-4 h-32 bg-[#F5D76E] rounded-t-sm border border-[#D4AF37] shadow-lg mb-6 flex items-start justify-center pt-3"
                  >
                    <div className="[writing-mode:vertical-rl] font-serif font-bold text-[8px] text-[#5C4033]">{fortune.number}</div>
                  </motion.div>

                  <div className="bg-white p-1 w-full border-4 border-[#D93526] shadow-2xl relative">
                    <div className="bg-white border-2 border-[#D93526]/10 p-5 relative overflow-hidden">
                      <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/paper-fibers.png')]" />
                      
                      <div className="relative">
                        <div className="flex flex-col items-center border-b border-double border-[#D93526]/40 pb-4 mb-6 text-center">
                          <p className="text-[9px] tracking-[0.4em] text-[#D93526] font-black mb-2 uppercase">武蔵国一宮 氷川神社</p>
                          <h2 className={`text-6xl font-serif font-black ${fortune.color} tracking-[0.1em]`}>
                            {fortune.rank}
                          </h2>
                          <p className="mt-2 text-[10px] font-serif text-[#5C4033] opacity-50 italic">{fortune.number}</p>
                        </div>

                        <div className="space-y-6">
                          <section>
                            <h3 className="text-[9px] font-black text-[#D93526] uppercase tracking-[0.2em] mb-1">■ 運勢の概略</h3>
                            <p className="text-base font-serif leading-relaxed text-[#2D241E] font-medium">{fortune.description}</p>
                          </section>
                          
                          <div className="grid grid-cols-2 gap-4">
                            <section className="border-t border-[#D93526]/10 pt-3">
                              <h3 className="text-[9px] font-bold text-[#D93526]/50 uppercase tracking-[0.1em] mb-1">願望</h3>
                              <p className="text-xs font-serif text-[#5C4033] leading-relaxed">{fortune.wish}</p>
                            </section>
                            <section className="border-t border-[#D93526]/10 pt-3">
                              <h3 className="text-[9px] font-bold text-[#D93526]/50 uppercase tracking-[0.1em] mb-1">恋愛</h3>
                              <p className="text-xs font-serif text-[#5C4033] leading-relaxed">{fortune.love}</p>
                            </section>
                          </div>

                          <section className="bg-[#D93526]/5 p-4 border-l-4 border-[#D93526]">
                            <h3 className="text-[9px] font-black text-[#D93526] uppercase tracking-[0.2em] mb-1 flex items-center gap-1">
                              <ScrollText size={12} /> 神の教え
                            </h3>
                            <p className="text-sm font-serif leading-relaxed text-[#5C4033] italic font-bold">
                              「{fortune.advice}」
                            </p>
                          </section>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={reset}
                    className="mt-8 flex items-center gap-2 bg-[#2D241E] text-[#F8F4F0] px-8 py-3 rounded-sm font-bold tracking-widest hover:bg-[#D93526] transition-colors shadow-lg active:scale-95"
                  >
                    <RefreshCcw size={18} />
                    再び参拝する
                  </button>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>

        <footer className="mt-auto py-8 text-center border-t border-[#D93526]/10 w-full">
          <p className="text-[9px] uppercase tracking-[0.4em] font-bold text-[#D93526]/30">
            Musashi Digital Omikuji &bull; MMXXVI
          </p>
        </footer>
      </main>
    </div>
  );
}
