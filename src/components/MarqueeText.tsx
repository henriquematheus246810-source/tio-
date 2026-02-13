import { motion } from "framer-motion";

interface MarqueeTextProps {
  text: string;
  speed?: number;
}

const MarqueeText = ({ text, speed = 30 }: MarqueeTextProps) => {
  const repeatedText = Array(6).fill(text);

  return (
    <section className="py-6 bg-foreground overflow-hidden border-y border-gold/10">
      <motion.div
        animate={{ x: [0, -50 * text.length] }}
        transition={{
          x: {
            duration: speed,
            repeat: Infinity,
            ease: "linear",
          },
        }}
        className="flex whitespace-nowrap gap-0"
      >
        {repeatedText.map((t, i) => (
          <span
            key={i}
            className="text-[10vw] sm:text-[8vw] md:text-[6vw] font-elegant italic text-primary-foreground/[0.04] leading-none select-none px-8 flex-shrink-0"
          >
            {t}
            <span className="inline-block mx-8 text-gold/10">✦</span>
          </span>
        ))}
      </motion.div>
    </section>
  );
};

export default MarqueeText;
