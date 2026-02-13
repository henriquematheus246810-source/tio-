import { motion } from "framer-motion";

interface DecorativeOrbsProps {
  variant?: "hero" | "section";
}

const DecorativeOrbs = ({ variant = "section" }: DecorativeOrbsProps) => {
  if (variant === "hero") {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-16 left-[10%] w-80 h-80 rounded-full bg-gold/10 blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-16 right-[10%] w-96 h-96 rounded-full bg-gold/5 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-warm-rose/5 blur-[100px]"
        />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-gold/5 blur-[80px]" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-gold/3 blur-[80px]" />
    </div>
  );
};

export default DecorativeOrbs;
