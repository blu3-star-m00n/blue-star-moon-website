import { useAuth } from "@/_core/hooks/useAuth";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, BookOpen, Music } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/10-wheel-of-fortune.png" 
            alt="Portal Background" 
            className="w-full h-full object-cover opacity-30 scale-110 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
        </div>

        <div className="container relative z-10 flex flex-col items-center text-center gap-8 max-w-4xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6 backdrop-blur-sm">
              <Sparkles className="w-3 h-3" />
              Welcome to the Void
            </span>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white/90 to-white/50 drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              THE INDIGO ECHO
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
              Step into a world where urban noir meets ancient fae magic. Follow Blue's journey through the cracks of reality, guided by the cards and the stars.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 mt-4"
          >
            <Link href="/story">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all hover:scale-105">
                <BookOpen className="mr-2 w-5 h-5" />
                Read the Story
              </Button>
            </Link>
            <Link href="/tarot">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-sm transition-all hover:scale-105">
                <Sparkles className="mr-2 w-5 h-5" />
                Explore Tarot
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Sections Grid */}
      <section className="py-24 relative">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Story Card */}
            <Link href="/story">
              <motion.div 
                whileHover={{ y: -10 }}
                className="group relative h-[400px] rounded-2xl overflow-hidden border border-white/10 bg-card cursor-pointer"
              >
                <div className="absolute inset-0">
                  <img 
                    src="/images/12-hanged-man.png" 
                    alt="The Story" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="font-heading text-2xl font-bold mb-2 text-white group-hover:text-primary transition-colors">The Story</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    Blue feels like a glitch in the urban landscape. Discover the tale of displacement, magic, and the journey home.
                  </p>
                  <span className="inline-flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform">
                    Read Chapter 1 <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            </Link>

            {/* Tarot Card */}
            <Link href="/tarot">
              <motion.div 
                whileHover={{ y: -10 }}
                className="group relative h-[400px] rounded-2xl overflow-hidden border border-white/10 bg-card cursor-pointer"
              >
                <div className="absolute inset-0">
                  <img 
                    src="/images/21-world.png" 
                    alt="Tarot Deck" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="font-heading text-2xl font-bold mb-2 text-white group-hover:text-chart-3 transition-colors">The Deck</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    A complete 22-card Major Arcana deck featuring characters and moments from The Indigo Echo.
                  </p>
                  <span className="inline-flex items-center text-chart-3 font-medium group-hover:translate-x-2 transition-transform">
                    View Gallery <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            </Link>

            {/* Music Card */}
            <Link href="/music">
              <motion.div 
                whileHover={{ y: -10 }}
                className="group relative h-[400px] rounded-2xl overflow-hidden border border-white/10 bg-card cursor-pointer"
              >
                <div className="absolute inset-0">
                  <img 
                    src="/images/arcana-noir-cover.png" 
                    alt="Music" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="font-heading text-2xl font-bold mb-2 text-white group-hover:text-chart-2 transition-colors">Arcana Noir</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    Listen to the official soundtrack. A blend of cyberpunk beats and mystical melodies.
                  </p>
                  <span className="inline-flex items-center text-chart-2 font-medium group-hover:translate-x-2 transition-transform">
                    Listen Now <Music className="ml-2 w-4 h-4" />
                  </span>
                </div>
              </motion.div>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
