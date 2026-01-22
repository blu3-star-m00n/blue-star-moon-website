import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward, Volume2, Download } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

export default function Music() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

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

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center py-24 relative overflow-hidden">
        {/* Background Ambience */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/arcana-noir-cover.png" 
            alt="Background" 
            className="w-full h-full object-cover opacity-20 blur-2xl scale-110"
          />
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        </div>

        <div className="container relative z-10 max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Album Art */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(124,58,237,0.2)] border border-white/10 group"
            >
              <img 
                src="/images/arcana-noir-cover.png" 
                alt="Arcana Noir Album Cover" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Vinyl Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-50 pointer-events-none" />
            </motion.div>

            {/* Player Controls */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col gap-8"
            >
              <div>
                <h1 className="font-heading text-5xl md:text-6xl font-bold mb-2 text-glow">Arcana Noir</h1>
                <p className="text-2xl text-primary font-medium">Blue Star-Moon</p>
                <p className="text-muted-foreground mt-4 leading-relaxed">
                  A sonic journey through the neon-lit streets and the ethereal fae realm. Dark, atmospheric, and magical.
                </p>
              </div>

              {/* Audio Player UI */}
              <div className="bg-card/50 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-xl">
                <audio ref={audioRef} src="/ArcanaNoir.mp3" />
                
                {/* Progress Bar */}
                <div className="mb-6">
                  <Slider 
                    value={[currentTime]} 
                    max={duration || 100} 
                    step={1} 
                    onValueChange={handleSeek}
                    className="cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2 font-mono">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-6">
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                    <SkipBack className="w-6 h-6" />
                  </Button>
                  
                  <Button 
                    onClick={togglePlay}
                    size="icon" 
                    className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(124,58,237,0.4)] transition-all hover:scale-105"
                  >
                    {isPlaying ? (
                      <Pause className="w-8 h-8 fill-current" />
                    ) : (
                      <Play className="w-8 h-8 fill-current ml-1" />
                    )}
                  </Button>
                  
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                    <SkipForward className="w-6 h-6" />
                  </Button>
                </div>

                {/* Volume & Download */}
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Volume2 className="w-4 h-4" />
                    <div className="w-24 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="w-3/4 h-full bg-primary/50" />
                    </div>
                  </div>
                  
                  <a href="/ArcanaNoir.mp3" download>
                    <Button variant="ghost" size="sm" className="text-xs gap-2 hover:text-primary">
                      <Download className="w-3 h-3" />
                      Download MP3
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
