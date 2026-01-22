import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";

export default function Story() {
  return (
    <Layout>
      <div className="relative min-h-screen pb-24">
        {/* Header */}
        <div className="relative h-[50vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="/images/13-death.png" 
              alt="Story Header" 
              className="w-full h-full object-cover opacity-40 blur-sm"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
          </div>
          <div className="container relative z-10 text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-heading text-5xl md:text-7xl font-bold mb-4 text-glow"
            >
              The Indigo Echo
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-muted-foreground font-story italic"
            >
              A tale of displacement, magic, and the journey home.
            </motion.p>
          </div>
        </div>

        {/* Story Content */}
        <div className="container max-w-3xl mx-auto px-6 md:px-0">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="prose prose-invert prose-lg md:prose-xl max-w-none font-story leading-relaxed"
          >
            <p className="first-letter:text-7xl first-letter:font-heading first-letter:text-primary first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px]">
              The scent of rain-soaked asphalt and stale cigarette smoke was a constant, unwelcome companion for Blue. It clung to the humid air of the city, a sharp contrast to the clean, vibrant aromas of their home realm—the sweet, earthy smell of moss on ancient stones, the metallic tang of unspilled magic, the dizzying perfume of moon-petals.
            </p>
            <p>
              Here, everything felt muted, a faded photograph of what life should be. Blue ran a hand through their disheveled, ink-blue hair, the color a startling splash against the grey backdrop of the world. They felt like a glitch in the urban landscape, a vibrant, out-of-place detail that nobody else seemed to notice.
            </p>
            
            <div className="my-12 flex justify-center">
              <Separator className="w-24 bg-primary/50" />
            </div>

            <p>
              Across the cramped, cluttered apartment, their best friend, Blaise, was a whirlwind of energy. Blaise, with his wild, curly chestnut hair pulled back in a tight bun and held in place by a dagger-shaped hairpin, was the one thing that felt real. He was a natural witch, his magic a raw, untamed force that often manifested in small, chaotic ways—a cup of coffee that brewed itself a little too strong, a phone that rang just as they thought about a specific person, a sudden gust of wind in an otherwise still room.
            </p>
            <p>
              Right now, he was pacing, a scowl deepening on his face as he muttered to himself. "I swear I put the keys right here," he grumbled, gesturing wildly at a pile of books. "It's always the last place you look, but I've looked everywhere!"
            </p>
            <p>
              Blue watched him with a detached kind of fondness. Blaise was an Aries to his core—impatient, passionate, and always, always in motion. He was the anchor that kept Blue from floating away completely. But even Blaise's vibrant presence couldn't quite dull the ache of displacement. That was a feeling only the familiar warmth of a substance could soothe, a temporary return to the euphoric hum of a world they no longer inhabited. The world that was once their own.
            </p>

            <div className="my-12 flex justify-center">
              <Separator className="w-24 bg-primary/50" />
            </div>

            <p>
              With a frustrated groan, Blaise threw a pillow off the bed. It landed with a soft thud on the floor, revealing a set of keys nestled right where he'd been searching. "Aha! Told you!" he exclaimed, grabbing them triumphantly. He didn't even notice the irony. "We're not late, but we should go. The Virgos will start a passive-aggressive group chat without us."
            </p>
            <p>
              He grabbed his jacket, a small leather pouch of spell components jingling faintly at his hip, and gestured for Blue to follow. Their destination was the home of their other friends: a married couple with a unique blend of supernatural genes. One, a lycanthrope, was a sarcastic and often abrasive Virgo, but fiercely loyal. The other, an undine, was his gentle, motherly Virgo wife, a calming presence to all who knew her.
            </p>
            
            <div className="my-16 p-8 bg-card/50 border border-white/5 rounded-2xl backdrop-blur-sm">
              <h3 className="font-heading text-2xl text-center mb-4 text-primary">To be continued...</h3>
              <p className="text-center text-muted-foreground text-base font-sans">
                The story continues as the group faces the threat of Alphonso, the vampire hunter, and seeks a way to open the portal home.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
