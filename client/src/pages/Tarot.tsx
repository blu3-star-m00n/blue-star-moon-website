import Layout from "@/components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, Sparkles } from "lucide-react";

const tarotCards = [
  { id: "08-strength", title: "VIII - Strength", image: "/images/08-strength.png", desc: "Callan (Lycanthrope) - Inner strength, courage, control over primal nature." },
  { id: "09-hermit", title: "IX - The Hermit", image: "/images/09-hermit.png", desc: "Cora (Half-Fae) - Wisdom, guidance, solitude, inner light." },
  { id: "10-wheel", title: "X - Wheel of Fortune", image: "/images/10-wheel-of-fortune.png", desc: "The Portal - Cycles, fate, turning points between worlds." },
  { id: "11-justice", title: "XI - Justice", image: "/images/11-justice.png", desc: "Alphonso (Scarred) - Balance, consequence, karmic justice." },
  { id: "12-hanged", title: "XII - The Hanged Man", image: "/images/12-hanged-man.png", desc: "Blue - Suspension between worlds, sacrifice, new perspective." },
  { id: "13-death", title: "XIII - Death", image: "/images/13-death.png", desc: "Transformation - Endings and beginnings, crossing the portal." },
  { id: "14-temperance", title: "XIV - Temperance", image: "/images/14-temperance.png", desc: "Thalassa (Undine) - Balance, harmony, healing waters." },
  { id: "15-devil", title: "XV - The Devil", image: "/images/15-devil.png", desc: "Alphonso (Vampire) - Bondage, materialism, temptation, obsession." },
  { id: "16-tower", title: "XVI - The Tower", image: "/images/16-tower.png", desc: "The Apothecary Fire - Sudden change, upheaval, revelation." },
  { id: "17-star", title: "XVII - The Star", image: "/images/17-star.png", desc: "Blue (Fae Form) - Hope, inspiration, serenity, true self." },
  { id: "18-moon", title: "XVIII - The Moon", image: "/images/18-moon.png", desc: "Blaise - Illusion, intuition, subconscious, chaotic magic." },
  { id: "19-sun", title: "XIX - The Sun", image: "/images/19-sun.png", desc: "The Fae Realm - Joy, success, vitality, enlightenment." },
  { id: "20-judgement", title: "XX - Judgement", image: "/images/20-judgement.png", desc: "The Group - Reckoning, inner calling, absolution." },
  { id: "21-world", title: "XXI - The World", image: "/images/21-world.png", desc: "Homecoming - Completion, accomplishment, unity." },
];

export default function Tarot() {
  const [selectedCard, setSelectedCard] = useState<typeof tarotCards[0] | null>(null);
  const [isReadingMode, setIsReadingMode] = useState(false);
  const [drawnCard, setDrawnCard] = useState<typeof tarotCards[0] | null>(null);
  const [isShuffling, setIsShuffling] = useState(false);

  const drawCard = () => {
    setIsShuffling(true);
    setDrawnCard(null);
    setTimeout(() => {
      const randomCard = tarotCards[Math.floor(Math.random() * tarotCards.length)];
      setDrawnCard(randomCard);
      setIsShuffling(false);
    }, 2000);
  };

  return (
    <Layout>
      <div className="min-h-screen pb-24">
        {/* Header */}
        <div className="relative py-24 text-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
            <img src="/images/19-sun.png" alt="Background" className="w-full h-full object-cover opacity-20 blur-md" />
          </div>
          <div className="container relative z-10">
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-4 text-glow">The Major Arcana</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              A custom deck woven from the threads of The Indigo Echo. Each card represents a character, a moment, or a truth.
            </p>
            <div className="flex justify-center gap-4">
              <button 
                onClick={() => setIsReadingMode(false)}
                className={`px-6 py-2 rounded-full transition-all ${!isReadingMode ? 'bg-primary text-white shadow-[0_0_20px_rgba(124,58,237,0.4)]' : 'bg-white/5 hover:bg-white/10'}`}
              >
                Gallery View
              </button>
              <button 
                onClick={() => setIsReadingMode(true)}
                className={`px-6 py-2 rounded-full transition-all ${isReadingMode ? 'bg-primary text-white shadow-[0_0_20px_rgba(124,58,237,0.4)]' : 'bg-white/5 hover:bg-white/10'}`}
              >
                Daily Reading
              </button>
            </div>
          </div>
        </div>

        {/* Reading Mode */}
        {isReadingMode ? (
          <div className="container px-4 min-h-[60vh] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              {!drawnCard && !isShuffling ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center"
                >
                  <div 
                    onClick={drawCard}
                    className="w-64 h-96 bg-card border-2 border-white/10 rounded-xl mx-auto mb-8 cursor-pointer hover:border-primary/50 hover:shadow-[0_0_30px_rgba(124,58,237,0.2)] transition-all flex items-center justify-center relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-[url('/images/card-back-pattern.png')] opacity-20" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <Sparkles className="w-12 h-12 text-primary animate-pulse" />
                  </div>
                  <h2 className="text-2xl font-heading font-bold mb-2">Draw a Card</h2>
                  <p className="text-muted-foreground">Focus on your question and click the card to reveal your fate.</p>
                </motion.div>
              ) : isShuffling ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center"
                >
                  <motion.div 
                    animate={{ rotateY: [0, 180, 360] }}
                    transition={{ duration: 0.5, repeat: Infinity, ease: "linear" }}
                    className="w-64 h-96 bg-primary/20 border-2 border-primary rounded-xl mb-8 backdrop-blur-md"
                  />
                  <p className="text-xl font-heading animate-pulse">Shuffling the deck...</p>
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 50, rotateY: 90 }}
                  animate={{ opacity: 1, y: 0, rotateY: 0 }}
                  transition={{ type: "spring", damping: 20 }}
                  className="flex flex-col md:flex-row items-center gap-12 max-w-4xl mx-auto bg-card/50 p-8 rounded-2xl border border-white/10 backdrop-blur-md"
                >
                  <div className="w-full md:w-1/2">
                    <img 
                      src={drawnCard?.image} 
                      alt={drawnCard?.title} 
                      className="w-full rounded-xl shadow-2xl border border-white/10"
                    />
                  </div>
                  <div className="w-full md:w-1/2 text-left">
                    <h2 className="font-heading text-4xl font-bold mb-2 text-primary">{drawnCard?.title}</h2>
                    <div className="w-16 h-1 bg-primary/50 mb-6" />
                    <p className="text-xl text-white mb-6 leading-relaxed">{drawnCard?.desc}</p>
                    <div className="p-4 bg-primary/10 rounded-lg border border-primary/20 mb-8">
                      <h4 className="font-bold text-primary mb-2 text-sm uppercase tracking-wider">Interpretation</h4>
                      <p className="text-muted-foreground text-sm">
                        This card suggests a moment of {drawnCard?.desc.split('-')[1]?.toLowerCase() || "reflection"}. 
                        Consider how this energy manifests in your current path.
                      </p>
                    </div>
                    <button 
                      onClick={() => setDrawnCard(null)}
                      className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      Draw Another Card
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          /* Gallery Grid */
          <div className="container px-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
              {tarotCards.map((card, index) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedCard(card)}
                  className="group relative aspect-[2/3] rounded-xl overflow-hidden cursor-pointer border border-white/10 hover:border-primary/50 transition-colors shadow-lg hover:shadow-primary/20"
                >
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <h3 className="font-heading text-lg font-bold text-primary">{card.title}</h3>
                    <p className="text-xs text-white/80 line-clamp-2">{card.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedCard && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
              onClick={() => setSelectedCard(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-4xl w-full bg-card border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
                onClick={(e) => e.stopPropagation()}
              >
                <button 
                  onClick={() => setSelectedCard(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-primary transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                
                <div className="w-full md:w-1/2 aspect-[2/3] md:aspect-auto">
                  <img 
                    src={selectedCard.image} 
                    alt={selectedCard.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="w-full md:w-1/2 p-8 flex flex-col justify-center bg-card">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold mb-2 text-primary">{selectedCard.title}</h2>
                  <div className="w-16 h-1 bg-primary/50 mb-6" />
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {selectedCard.desc}
                  </p>
                  <div className="mt-8 p-4 bg-primary/5 rounded-lg border border-primary/10">
                    <p className="text-sm text-primary/80 italic">
                      "The cards don't predict the future; they reveal the threads of fate that we are already weaving."
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
