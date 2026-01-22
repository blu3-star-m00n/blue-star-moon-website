import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Github, Twitter, Instagram, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Author() {
  return (
    <Layout>
      <div className="min-h-screen py-24 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-chart-2/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container max-w-4xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row gap-12 items-start"
          >
            {/* Profile Image */}
            <div className="w-full md:w-1/3 flex flex-col gap-6">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-2xl group">
                <img 
                  src="/images/author-portrait.png" 
                  alt="Blue Star-Moon" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h2 className="font-heading text-2xl font-bold text-white">Blue Star-Moon</h2>
                  <p className="text-primary font-medium">Author & Artist</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-4 justify-center">
                <Button variant="outline" size="icon" className="rounded-full border-white/10 hover:bg-primary/20 hover:text-primary hover:border-primary/50 transition-all">
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-white/10 hover:bg-primary/20 hover:text-primary hover:border-primary/50 transition-all">
                  <Instagram className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-white/10 hover:bg-primary/20 hover:text-primary hover:border-primary/50 transition-all">
                  <Github className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full border-white/10 hover:bg-primary/20 hover:text-primary hover:border-primary/50 transition-all">
                  <Mail className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Bio Content */}
            <div className="w-full md:w-2/3">
              <h1 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-glow">About the Creator</h1>
              
              <div className="prose prose-invert prose-lg font-story leading-relaxed text-muted-foreground">
                <p>
                  Blue Star-Moon is a multimedia artist and storyteller who weaves narratives across text, image, and sound. With a background in digital art and a passion for urban fantasy, Blue creates immersive worlds where the magical and the modern collide.
                </p>
                <p>
                  "The Indigo Echo" is their debut serial novel, exploring themes of displacement, identity, and the search for home. The accompanying tarot deck and soundtrack "Arcana Noir" serve as extensions of this universe, allowing readers to experience the story through multiple senses.
                </p>
                <p>
                  When not writing or drawing, Blue can be found exploring the city at night, looking for glitches in reality, or brewing tea that tastes like starlight.
                </p>
              </div>

              <div className="mt-12 p-8 bg-card/50 border border-white/10 rounded-2xl backdrop-blur-sm">
                <h3 className="font-heading text-2xl font-bold mb-4 text-primary">Join the Newsletter</h3>
                <p className="text-muted-foreground mb-6">
                  Get updates on new chapters, card releases, and music drops. No spam, just magic.
                </p>
                <div className="flex gap-4">
                  <input 
                    type="email" 
                    placeholder="your@email.com" 
                    className="flex-1 bg-background/50 border border-white/10 rounded-lg px-4 py-2 focus:outline-none focus:border-primary/50 transition-colors"
                  />
                  <Button className="bg-primary hover:bg-primary/90 text-white">
                    Subscribe
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
