import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import SectionHeader from "./SectionHeader";

const stories = [
  {
    number: "01",
    title: "O Tio que Virou Herói",
    text: "Desde o primeiro momento, ele soube que ser tio seria mais do que um título — seria uma missão de amor. Aquele que aparecia de surpresa com um presente, que inventava brincadeiras impossíveis, que transformava um dia chato em uma aventura inesquecível.",
  },
  {
    number: "02",
    title: "Presença que Aquece",
    text: "Nos dias difíceis, quando o mundo parecia grande demais, era ele quem aparecia com uma palavra de conforto e um abraço que resolvia tudo. Nos dias felizes, era o primeiro a comemorar, a rir mais alto, a se orgulhar mais que qualquer um.",
  },
  {
    number: "03",
    title: "Mais que um Tio — Um Segundo Pai",
    text: "Ele ensinou que coragem não é a ausência de medo, mas seguir em frente apesar dele. Ensinou que gentileza é força, que trabalho duro constrói caráter, e que amar sem medida é o segredo de uma vida plena.",
  },
];

const StoriesSection = () => {
  return (
    <section id="historias" className="relative py-28 sm:py-36 px-6 bg-secondary/20 overflow-hidden">
      {/* Corner decorations */}
      <div className="absolute top-12 right-12 w-20 h-20 border-r border-t border-gold/[0.06] pointer-events-none hidden md:block" />
      <div className="absolute bottom-12 left-12 w-20 h-20 border-l border-b border-gold/[0.06] pointer-events-none hidden md:block" />

      <div className="max-w-4xl mx-auto">
        <SectionHeader
          label="Histórias"
          title="Memórias que"
          highlight="Aquecem"
        />

        <div className="space-y-5">
          {stories.map((story, index) => (
            <motion.article
              key={story.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-card rounded-2xl border border-border card-hover overflow-hidden"
            >
              <div className="flex">
                {/* Number accent */}
                <div className="hidden sm:flex w-24 flex-shrink-0 items-center justify-center bg-secondary/30 relative">
                  <span className="text-4xl font-display font-bold text-primary/20 group-hover:text-primary/35 transition-colors duration-700">
                    {story.number}
                  </span>
                  <div className="absolute right-0 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-border to-transparent" />
                </div>

                <div className="flex-1 p-8 sm:p-10">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-500">
                      <BookOpen className="w-4 h-4 text-primary" />
                    </div>
                    <h3 className="text-xl font-display font-semibold text-foreground">
                      {story.title}
                    </h3>
                  </div>
                  <p className="text-foreground/60 font-body font-light leading-[1.9] text-[15px]">
                    {story.text}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoriesSection;
