import { motion } from "framer-motion";

interface SectionHeaderProps {
  label: string;
  title: string;
  highlight: string;
  description?: string;
}

const SectionHeader = ({ label, title, highlight, description }: SectionHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="text-center mb-20"
    >
      <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-5 font-body font-light">
        {label}
      </p>
      <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-6 text-balance leading-[1.15]">
        {title}{" "}
        <span className="italic text-primary font-elegant font-medium">{highlight}</span>
      </h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "6rem" }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        className="h-px mx-auto mb-8 bg-gradient-to-r from-transparent via-gold to-transparent"
      />
      {description && (
        <p className="text-base sm:text-lg text-muted-foreground font-body font-light max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
