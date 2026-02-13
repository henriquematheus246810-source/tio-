import { motion } from "framer-motion";
import { Heart, Star, Shield, Users } from "lucide-react";
import SectionHeader from "./SectionHeader";

const qualities = [
  {
    icon: Heart,
    title: "Amor Incondicional",
    description: "Um carinho que vai além do sangue. Um amor que se sente em cada abraço, cada palavra e cada gesto de cuidado.",
    detail: "Presente em cada momento",
  },
  {
    icon: Star,
    title: "Exemplo de Vida",
    description: "Com sua integridade e bondade, ele ensina pelo exemplo que ser bom é a maior força que existe.",
    detail: "Inspiração diária",
  },
  {
    icon: Shield,
    title: "Proteção e Segurança",
    description: "Aquele que está sempre presente nos momentos difíceis, oferecendo seu ombro e sua sabedoria.",
    detail: "Porto seguro da família",
  },
  {
    icon: Users,
    title: "O Elo da Família",
    description: "Quem une todos com alegria, transformando cada encontro familiar em um momento inesquecível.",
    detail: "Alma das reuniões",
  },
];

const AboutSection = () => {
  return (
    <section id="sobre" className="relative py-28 sm:py-36 px-6 bg-background overflow-hidden">
      {/* Subtle top gradient transition */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-foreground/5 to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Sobre Ele"
          title="Um Tio"
          highlight="Extraordinário"
          description="Tem gente que nasce pra ser tio — e ele é a prova viva disso. Com um coração imenso e uma generosidade sem limites, ele assumiu um papel que vai muito além do parentesco: ele é amigo, conselheiro, protetor e, acima de tudo, alguém que ama como se fosse pai."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {qualities.map((quality, index) => (
            <motion.div
              key={quality.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-card rounded-xl p-7 sm:p-8 border border-border card-hover"
            >
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0 group-hover:bg-primary/10 transition-colors duration-500">
                  <quality.icon className="w-5 h-5 text-primary transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                    {quality.title}
                  </h3>
                  <p className="text-muted-foreground font-body font-light leading-relaxed text-sm mb-3">
                    {quality.description}
                  </p>
                  <span className="text-[11px] font-body text-gold/60 tracking-[0.2em] uppercase">
                    {quality.detail}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
