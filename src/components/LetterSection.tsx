import { motion } from "framer-motion";

const LetterSection = () => {
  return (
    <section className="relative py-28 sm:py-36 px-6 bg-background overflow-hidden">
      {/* Decorative corner elements */}
      <div className="absolute top-12 left-12 w-20 h-20 border-l border-t border-gold/10 pointer-events-none hidden md:block" />
      <div className="absolute bottom-12 right-12 w-20 h-20 border-r border-b border-gold/10 pointer-events-none hidden md:block" />

      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-5 font-body font-light">
            Uma carta aberta
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
            Querido{" "}
            <span className="italic text-primary font-elegant font-medium">Tio</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "6rem" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-px mx-auto mb-12 bg-gradient-to-r from-transparent via-gold to-transparent"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Paper-like card */}
          <div className="bg-card rounded-2xl border border-border p-8 sm:p-12 md:p-16 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] relative">
            {/* Subtle paper texture effect */}
            <div className="absolute inset-0 rounded-2xl opacity-[0.015]" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            }} />

            <div className="relative space-y-6 font-elegant text-lg sm:text-xl leading-[1.9] text-foreground/70">
              <p>
                Se eu pudesse escolher alguém para ser meu herói, escolheria você de novo, 
                sem pensar duas vezes. Você não é apenas meu tio — é a pessoa que me ensinou 
                o que significa amor de verdade.
              </p>
              <p>
                Lembro de cada momento em que você apareceu quando eu mais precisava. Das 
                brincadeiras no chão da sala, dos conselhos sussurrados com paciência, dos 
                abraços que pareciam dizer <span className="italic text-primary">"tudo vai ficar bem"</span> — 
                e sempre ficava.
              </p>
              <p>
                Você me mostrou que ser forte não é esconder o que se sente, mas ter coragem 
                de amar sem medo. Que a verdadeira grandeza está nos gestos pequenos: no café 
                feito com carinho, na ligação só pra saber se está tudo bem, no sorriso que 
                ilumina qualquer sala.
              </p>
              <p className="text-foreground/90 font-medium">
                Obrigado por existir. Obrigado por ser você. Obrigado por ser o melhor tio 
                que o mundo já conheceu.
              </p>
            </div>

            <div className="mt-12 pt-8 border-t border-border/50">
              <p className="font-elegant italic text-2xl text-primary">
                Com todo meu amor,
              </p>
              <p className="font-body text-sm text-muted-foreground mt-2 tracking-wider uppercase">
                Seu sobrinho(a) que te ama infinitamente
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LetterSection;
