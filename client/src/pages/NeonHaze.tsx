import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Play, Pause, Zap, Cpu, Sparkles, CheckCircle, Loader2 } from "lucide-react";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function NeonHaze() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const joinWaitlist = trpc.waitlist.join.useMutation({
    onSuccess: (data) => {
      if (data.success) {
        setIsSubmitted(true);
        setEmail("");
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    },
    onError: (error) => {
      toast.error(error.message || "Something went wrong. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Please enter your email address");
      return;
    }
    joinWaitlist.mutate({ email, source: "neon-haze" });
  };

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
      <div className="min-h-screen relative overflow-hidden bg-black">
        {/* Background Video/Effect Placeholder */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
          <div className="absolute inset-0 bg-[url('/images/cyber-blue-collage.jpg')] bg-cover bg-center opacity-20 blur-sm scale-110" />
        </div>

        <div className="container relative z-10 pt-24 pb-12">
          {/* Hero Section */}
          <div className="flex flex-col items-center text-center mb-24">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-mono mb-6 backdrop-blur-md"
            >
              <Cpu className="w-4 h-4" />
              <span>SYSTEM_OVERRIDE_INITIATED</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="font-heading text-6xl md:text-8xl font-black tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]"
            >
              NEON HAZE
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-light tracking-wide"
            >
              Where high-tech meets ancient magic. A new saga begins.
            </motion.p>
          </div>

          {/* Character Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-32">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200" />
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 bg-black">
                <img 
                  src="/images/cyber-blue-portrait.png" 
                  alt="Cyber Blue" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="font-heading text-3xl font-bold text-white mb-1">Blue v2.0</h3>
                  <p className="text-cyan-400 font-mono text-sm">Magic-Infused Cybernetics</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="font-heading text-4xl font-bold text-white">The Glitch in the System</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  In a world dominated by neon lights and neural networks, magic was supposed to be a myth. Until Blue woke up with code in their veins and a spell on their lips.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Hunted by corporate mages and digital demons, they must navigate the treacherous underbelly of Neo-Arcadia to find the source of the Neon Haze.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <Zap className="w-8 h-8 text-yellow-400 mb-2" />
                  <h4 className="font-bold text-white">Tech-Magic</h4>
                  <p className="text-sm text-muted-foreground">Spells compiled into executable code.</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <Sparkles className="w-8 h-8 text-purple-400 mb-2" />
                  <h4 className="font-bold text-white">Astral Net</h4>
                  <p className="text-sm text-muted-foreground">Dive into the spirit realm via fiber optics.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Audio Teaser */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                <img 
                  src="/images/cyber-blue-action.png" 
                  alt="Neon Haze Cover" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="w-full md:w-2/3 text-center md:text-left">
                <h3 className="font-heading text-3xl font-bold text-white mb-2">Official Soundtrack</h3>
                <p className="text-cyan-400 font-mono mb-6">Track 01: Neon Haze</p>
                
                <audio ref={audioRef} src="/NeonHaze.mp3" loop />
                
                <div className="flex items-center justify-center md:justify-start gap-6">
                  <Button 
                    onClick={togglePlay}
                    size="lg"
                    className="h-16 px-8 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-lg shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all hover:scale-105"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="mr-2 w-6 h-6 fill-current" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 w-6 h-6 fill-current" /> Play Teaser
                      </>
                    )}
                  </Button>
                  
                  <div className="hidden md:flex gap-1 h-8 items-end">
                    {[...Array(12)].map((_, i) => (
                      <motion.div
                        key={i}
                        animate={isPlaying ? { height: [10, 32, 10] } : { height: 10 }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                        className="w-1 bg-cyan-500/50 rounded-full"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Gallery Preview */}
          <div className="mt-32">
            <h2 className="font-heading text-3xl font-bold text-center mb-12 text-white">Visual Database</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="aspect-video rounded-xl overflow-hidden border border-white/10 group cursor-pointer">
                <img src="/images/cyber-blue-collage.jpg" alt="Concept Art 1" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="aspect-video rounded-xl overflow-hidden border border-white/10 group cursor-pointer">
                <img src="/images/cyber-blue-card.png" alt="Concept Art 2" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="aspect-video rounded-xl overflow-hidden border border-white/10 group cursor-pointer relative flex items-center justify-center bg-white/5">
                <p className="text-muted-foreground font-mono">More Loading...</p>
              </div>
            </div>
          </div>

          {/* Newsletter / CTA */}
          <div className="mt-32 text-center">
            <h2 className="font-heading text-4xl font-bold mb-6 text-white">Coming Soon</h2>
            <p className="text-muted-foreground mb-8">Join the waitlist to be notified when the system goes online.</p>
            
            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-center gap-3 text-cyan-400"
              >
                <CheckCircle className="w-6 h-6" />
                <span className="text-lg font-medium">You're on the list! We'll notify you when we launch.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex max-w-md mx-auto gap-2">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email" 
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  disabled={joinWaitlist.isPending}
                />
                <Button 
                  type="submit"
                  className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold"
                  disabled={joinWaitlist.isPending}
                >
                  {joinWaitlist.isPending ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    "Notify Me"
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
