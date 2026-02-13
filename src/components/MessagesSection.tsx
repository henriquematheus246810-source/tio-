import { motion } from "framer-motion";
import { MessageCircleHeart, Quote } from "lucide-react";
import SectionHeader from "./SectionHeader";

const messages = [
  {
    author: "Sobrinho(a)",
    role: "Com todo amor",
    text: "Tio, você é muito mais do que um tio pra mim. Você é meu herói, meu exemplo, meu porto seguro. Cada risada, cada conselho, cada abraço seu ficou guardado no meu coração pra sempre.",
    featured: true,
  },
  {
    author: "Família",
    role: "Com gratidão",
    text: "Obrigado por ser a alegria das nossas reuniões, o primeiro a ajudar e o último a desistir de quem ama. Você faz da nossa família algo muito especial.",
    featured: false,
  },
  {
    author: "Irmã / Irmão",
    role: "Com orgulho",
    text: "Ver você cuidando dos meus filhos como se fossem seus me enche de orgulho. Você é o melhor tio que eles poderiam ter, e o melhor irmão que eu poderia pedir.",
    featured: false,
  },
  {
    author: "Amigos",
    role: "Com admiração",
    text: "Poucas pessoas têm a capacidade de amar tão genuinamente. Você é prova de que família vai além do sangue — é sobre estar presente, sempre.",
    featured: true,
  },
];

const MessagesSection = () => {
  return (
    <section id="mensagens" className="relative py-28 sm:py-36 px-6 bg-background overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Mensagens"
          title="Palavras do"
          highlight="Coração"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {messages.map((msg, index) => (
            <motion.div
              key={msg.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className={`group rounded-2xl p-8 sm:p-10 border relative overflow-hidden card-hover ${
                msg.featured
                  ? "bg-foreground text-primary-foreground border-foreground/80"
                  : "bg-card border-border"
              }`}
            >
              {/* Subtle glow on featured */}
              {msg.featured && (
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--gold)/0.06)_0%,_transparent_60%)] pointer-events-none" />
              )}

              <Quote className={`w-12 h-12 absolute top-6 right-6 ${
                msg.featured ? "text-gold/10" : "text-gold-light/15"
              }`} />

              <p className={`font-elegant text-lg sm:text-xl leading-[1.8] mb-8 ${
                msg.featured ? "text-primary-foreground/75" : "text-foreground/70"
              }`}>
                "{msg.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center ${
                  msg.featured ? "bg-gold/15 ring-1 ring-gold/20" : "bg-secondary ring-1 ring-border"
                }`}>
                  <MessageCircleHeart className={`w-4 h-4 ${
                    msg.featured ? "text-gold-light" : "text-primary"
                  }`} />
                </div>
                <div>
                  <p className={`text-sm font-display font-semibold ${
                    msg.featured ? "text-primary-foreground" : "text-foreground"
                  }`}>
                    {msg.author}
                  </p>
                  <p className={`text-[11px] font-body tracking-wider uppercase ${
                    msg.featured ? "text-primary-foreground/40" : "text-muted-foreground/60"
                  }`}>
                    {msg.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MessagesSection;
