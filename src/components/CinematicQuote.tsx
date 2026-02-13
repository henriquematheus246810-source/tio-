import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface CinematicQuoteProps {
  quote: string;
  author?: string;
}

const CinematicQuote = ({ quote, author }: CinematicQuoteProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [60, 0, 0, -60]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.95, 1, 1, 0.95]);

  return (
    <section
      ref={ref}
      className="relative py-32 sm:py-44 px-6 bg-foreground overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gold/5 blur-[120px]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>

      <motion.div
        style={{ opacity, y, scale }}
        className="relative max-w-4xl mx-auto text-center"
      >
        {/* Decorative marks */}
        <div className="text-6xl sm:text-7xl font-elegant text-gold/20 leading-none mb-6 select-none">
          ❝
        </div>

        <blockquote className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-elegant italic text-primary-foreground/80 leading-[1.4] mb-8">
          {quote}
        </blockquote>

        {author && (
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-gold/40" />
            <p className="text-sm font-body tracking-[0.3em] uppercase text-gold-light/60">
              {author}
            </p>
            <div className="w-12 h-px bg-gold/40" />
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default CinematicQuote;
