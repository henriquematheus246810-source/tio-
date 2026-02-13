import { motion } from "framer-motion";
import { Camera } from "lucide-react";

const placeholderPhotos = [
  { id: 1, caption: "Primeiro dia de escola", aspect: "aspect-square" },
  { id: 2, caption: "Férias em família", aspect: "aspect-[4/5]" },
  { id: 3, caption: "Aniversário especial", aspect: "aspect-square" },
  { id: 4, caption: "Brincando no parque", aspect: "aspect-[4/5]" },
  { id: 5, caption: "Natal em família", aspect: "aspect-square" },
  { id: 6, caption: "Momento de carinho", aspect: "aspect-square" },
];

const GallerySection = () => {
  return (
    <section id="galeria" className="py-24 px-6 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground mb-4 font-body">
            Galeria
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
            Momentos <span className="italic text-primary">Inesquecíveis</span>
          </h2>
          <div className="section-divider mb-8" />
          <p className="text-muted-foreground font-body font-light max-w-2xl mx-auto">
            Cada foto conta uma história de amor, alegria e união. Esses são alguns
            dos momentos que guardamos no coração.
          </p>
        </motion.div>

        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {placeholderPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="break-inside-avoid group relative overflow-hidden rounded-lg bg-card border border-border"
            >
              <div className={`${photo.aspect} flex items-center justify-center bg-secondary`}>
                <div className="text-center p-6">
                  <Camera className="w-8 h-8 mx-auto mb-3 text-muted-foreground/40" />
                  <p className="text-xs text-muted-foreground/60 font-body">
                    Adicione uma foto
                  </p>
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-primary-foreground text-sm font-body font-light">
                  {photo.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10 text-sm text-muted-foreground font-body italic"
        >
          💡 Substitua os placeholders por fotos reais da família!
        </motion.p>
      </div>
    </section>
  );
};

export default GallerySection;
