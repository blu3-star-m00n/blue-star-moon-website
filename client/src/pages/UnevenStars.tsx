import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Play, Pause, Star, CloudRain, HeartCrack } from "lucide-react";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";

export default function UnevenStars() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30">
        {/* Atmospheric Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950" />
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/images/stars-texture.png')] opacity-30" />
        </div>

        <div className="container relative z-10 pt-24 pb-24">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/3 max-w-sm mx-auto shadow-2xl shadow-indigo-900/20 rounded-lg overflow-hidden"
            >
              <img 
                src="/images/uneven-stars-book-cover.png" 
                alt="Uneven Stars Book Cover" 
                className="w-full h-auto"
              />
            </motion.div>
            
            <div className="w-full md:w-2/3 text-center md:text-left space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h1 className="font-heading text-5xl md:text-7xl font-bold text-indigo-100 mb-2">Uneven Stars</h1>
                <div className="h-1 w-24 bg-indigo-500/50 mx-auto md:mx-0 rounded-full" />
              </motion.div>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-xl text-slate-400 font-light leading-relaxed max-w-2xl"
              >
                A story of love, shadows, and the spaces between us. When the city lights fade, only the uneven stars remain to guide us home.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap justify-center md:justify-start gap-4 pt-4"
              >
                <span className="px-4 py-2 rounded-full bg-indigo-950/50 border border-indigo-500/20 text-indigo-300 text-sm flex items-center gap-2">
                  <HeartCrack className="w-4 h-4" /> Melancholic Romance
                </span>
                <span className="px-4 py-2 rounded-full bg-indigo-950/50 border border-indigo-500/20 text-indigo-300 text-sm flex items-center gap-2">
                  <CloudRain className="w-4 h-4" /> Urban Fantasy
                </span>
                <span className="px-4 py-2 rounded-full bg-indigo-950/50 border border-indigo-500/20 text-indigo-300 text-sm flex items-center gap-2">
                  <Star className="w-4 h-4" /> Semi-Autobiographical
                </span>
              </motion.div>
            </div>
          </div>

          {/* Audio Player Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-32 bg-slate-900/50 border border-white/5 rounded-2xl p-8 backdrop-blur-sm"
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 rounded-lg overflow-hidden shadow-lg shrink-0">
                <img 
                  src="/images/capricorns-aftermath-cover.png" 
                  alt="Song Cover" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 text-center md:text-left space-y-2">
                <h3 className="text-2xl font-heading font-bold text-white">Capricorn's Aftermath</h3>
                <p className="text-indigo-400 font-mono text-sm">Official Soundtrack • Alt Version</p>
                <div className="w-full bg-slate-800 h-1 rounded-full mt-4 overflow-hidden">
                  <motion.div 
                    animate={isPlaying ? { width: ["0%", "100%"] } : { width: "0%" }}
                    transition={isPlaying ? { duration: 180, ease: "linear" } : { duration: 0 }}
                    className="h-full bg-indigo-500"
                  />
                </div>
              </div>

              <div className="shrink-0">
                <audio ref={audioRef} src="/capricorns-aftermath.mp3" loop />
                <Button 
                  onClick={togglePlay}
                  size="icon"
                  className="w-16 h-16 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/50 transition-all hover:scale-105"
                >
                  {isPlaying ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 fill-current ml-1" />}
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Story Content */}
          <div className="max-w-3xl mx-auto space-y-12 font-serif text-lg leading-loose text-slate-300">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="prose prose-invert prose-lg max-w-none"
            >
              <h2 className="font-heading text-3xl text-indigo-200 mb-8 text-center">The Uneven Stars</h2>
              
              <p>
                Blue, a Gemini with a whirlwind of ideas and a heart full of laughter, had fallen for JayJ, a Capricorn whose quiet strength anchored him. Their connection was electric, a blend of Blue's vibrant energy and JayJ's steady calm. However, their relationship was met with disapproval from Blue's tight-knit group of friends.
              </p>

              <h3 className="text-xl text-indigo-300 mt-12 mb-6 font-sans tracking-wide uppercase text-center">The Gathering</h3>
              <p>
                It was a typical Saturday night at their usual cafe. Tens, the meticulous Virgo, tapped her fingers impatiently. "Blue, you know JayJ isn't...your type."
              </p>
              <p>
                "What's my type, Tens?" Blue asked, a playful glint in his eyes.
              </p>
              <p>
                "Someone spontaneous, adventurous," Tens replied, "Not someone who schedules every hour of their day."
              </p>
              <p>
                Across the table, Blaise, the fiery Aries, scoffed. "He's too serious. Where's the fun?"
              </p>

              <div className="my-12 flex justify-center">
                <div className="w-1 h-16 bg-gradient-to-b from-transparent via-indigo-500/50 to-transparent" />
              </div>

              <h3 className="text-xl text-indigo-300 mt-12 mb-6 font-sans tracking-wide uppercase text-center">Solitude and Trepidation</h3>
              <p>
                The city's pulse was a distant hum, a stark contrast to the frantic beat of Blue's heart. Streetlights cast long, distorted shadows, turning the familiar into something menacing. Blue, a Gemini whose usual effervescence had been dimmed to a flicker, found themselves alone. JayJ, the Capricorn, had left without a second glance, disappearing into the night.
              </p>
              <p>
                Blue was left in a forgotten corner of the city, near a graveyard, its wrought-iron gates looming like skeletal fingers. The air was heavy with the scent of damp earth and decaying flowers. Every rustle of leaves sounded like a whispered threat.
              </p>
              <p>
                The uneven stars, which Blue usually found comforting, now felt distant and indifferent. They offered no guidance, no solace. Blue was left alone with their thoughts, the silence broken only by the occasional howl of a distant dog. The city, with all its lights and sounds, had never felt so empty.
              </p>

              <div className="p-8 my-12 bg-indigo-950/30 border-l-4 border-indigo-500 rounded-r-lg italic text-indigo-200">
                "The cards don't predict the future; they reveal the threads of fate that we are already weaving."
              </div>

              <h3 className="text-xl text-indigo-300 mt-12 mb-6 font-sans tracking-wide uppercase text-center">The Flickering Candle</h3>
              <p>
                The apartment was bathed in the soft, orange glow of the setting sun, but Blue found little comfort in its warmth. The rhythmic ticking of the grandfather clock on the mantel seemed to echo the anxious beat of his heart. He sat at the worn kitchen table, the flickering flame of a lone candle his only companion.
              </p>
              <p>
                Blue's hand trembled slightly as he reached for a pen and a crumpled piece of paper. He needed to find the right words, the words that would express his fears and longing without pushing JayJ away.
              </p>
              <p>
                "JayJ, I cherish the time we've spent together. You've brought so much joy into my life. But I need honesty, I need to know if your feelings are as deep as mine."
              </p>

              <div className="my-12 flex justify-center">
                <Star className="w-6 h-6 text-indigo-500/50" />
              </div>

              <p className="text-center text-slate-500 italic">
                To be continued...
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
