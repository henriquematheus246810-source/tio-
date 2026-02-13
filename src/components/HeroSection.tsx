import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import DecorativeOrbs from "./DecorativeOrbs";

const wordVariants = {
  hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: 0.5 + i * 0.15,
      duration: 1,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  }),
};

const HeroSection = () => {
  const line1Words = ["Para", "o", "Melhor"];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-foreground">
      <DecorativeOrbs variant="hero" />

      {/* Noise texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      }} />

      {/* Radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_0%,_hsl(var(--warm-brown))_70%)] pointer-events-none" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--gold-light)) 0.5px, transparent 0)`,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Vertical decorative lines */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute left-[12%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/[0.06] to-transparent" />
        <div className="absolute right-[12%] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/[0.06] to-transparent" />
        <div className="absolute left-[50%] top-0 h-24 w-px bg-gradient-to-b from-gold/10 to-transparent" />
        <div className="absolute left-[50%] bottom-0 h-24 w-px bg-gradient-to-t from-gold/10 to-transparent" />
      </div>

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-gold/[0.08] pointer-events-none hidden md:block" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r border-t border-gold/[0.08] pointer-events-none hidden md:block" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l border-b border-gold/[0.08] pointer-events-none hidden md:block" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-gold/[0.08] pointer-events-none hidden md:block" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-gold/10 bg-gold/[0.03] backdrop-blur-sm">
            <Sparkles className="w-3 h-3 text-gold-light/50" />
            <span className="text-[10px] font-body tracking-[0.5em] uppercase text-gold-light/50">
              Uma homenagem especial
            </span>
            <Sparkles className="w-3 h-3 text-gold-light/50" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.5, scale: 1 }}
          transition={{ delay: 0.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Heart className="w-7 h-7 mx-auto mb-12 text-gold-light animate-pulse-soft" />
        </motion.div>

        {/* Animated title - Line 1 */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 mb-3">
          {line1Words.map((word, i) => (
            <motion.span
              key={word}
              custom={i}
              variants={wordVariants}
              initial="hidden"
              animate="visible"
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-display font-bold text-primary-foreground inline-block"
            >
              {word}
            </motion.span>
          ))}
        </div>

        {/* Animated title - Line 2 */}
        <motion.div
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 1.1, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[7rem] font-elegant italic font-light text-gold-light leading-[1.05]">
            Tio do Mundo
          </h1>
        </motion.div>

        {/* Decorative divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "3rem" }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="h-px bg-gold/30"
          />
          <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "3rem" }}
            transition={{ delay: 1.6, duration: 0.8 }}
            className="h-px bg-gold/30"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="text-base sm:text-lg text-primary-foreground/40 font-body font-light max-w-md mx-auto leading-relaxed mb-3"
        >
          Mais do que um tio — um segundo pai, um herói, um amigo.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.1, duration: 0.8 }}
          className="text-xs sm:text-sm text-primary-foreground/20 font-body font-light max-w-sm mx-auto tracking-wide"
        >
          Uma homenagem cheia de amor, gratidão e admiração por tudo que você
          representa na minha vida.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.6, duration: 0.8 }}
          className="mt-24"
        >
          <a
            href="#sobre"
            className="inline-flex flex-col items-center gap-3 text-primary-foreground/20 hover:text-gold-light/40 transition-all duration-700 group"
          >
            <span className="text-[9px] font-body tracking-[0.6em] uppercase group-hover:tracking-[0.8em] transition-all duration-700">
              Descobrir
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.75} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
