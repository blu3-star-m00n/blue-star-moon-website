import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Moon, Music, BookOpen, User, Sparkles, Zap, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", label: "Home", icon: Moon },
    { href: "/story", label: "The Indigo Echo", icon: BookOpen },
    { href: "/tarot", label: "Tarot Deck", icon: Sparkles },
    { href: "/music", label: "Arcana Noir", icon: Music },
    { href: "/author", label: "Author", icon: User },
    { href: "/neon-haze", label: "Neon Haze", icon: Zap },
    { href: "/uneven-stars", label: "Uneven Stars", icon: Star },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary selection:text-primary-foreground">
      {/* Background Ambient Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-chart-2/10 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] bg-chart-3/5 rounded-full blur-[100px]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container flex items-center justify-between h-16">
          <Link href="/">
            <a className="flex items-center gap-2 font-heading text-xl font-bold tracking-wider hover:text-primary transition-colors">
              <Moon className="w-6 h-6 text-primary" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">BLUE STAR-MOON</span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const isActive = location === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <a className={cn(
                    "relative flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}>
                    {isActive && (
                      <motion.div
                        layoutId="nav-glow"
                        className="absolute inset-0 bg-primary/20 blur-lg rounded-full"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2">
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </span>
                  </a>
                </Link>
              );
            })}
          </div>

          {/* Mobile Nav Toggle (Simplified for now) */}
          <div className="md:hidden flex items-center gap-4">
            {/* Mobile menu implementation would go here */}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-16 min-h-screen flex flex-col">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 bg-black/20 py-12 mt-auto">
        <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <h3 className="font-heading text-lg font-bold text-primary">Blue Star-Moon</h3>
            <p className="text-sm text-muted-foreground">Weaving magic into the digital void.</p>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/story">The Story</Link>
            <Link href="/tarot">Tarot</Link>
            <Link href="/music">Music</Link>
          </div>
          <div className="text-xs text-muted-foreground/50">
            © 2026 Blue Star-Moon. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
