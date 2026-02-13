import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const Footer = () => {
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = "Uma homenagem especial ao melhor tio do mundo! ❤️";

  const shareLinks = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
  };

  return (
    <footer className="relative py-28 sm:py-36 px-6 bg-foreground text-primary-foreground overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-gold/[0.03] blur-[150px]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      </div>

      {/* Corner decoration */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l border-t border-gold/[0.06] pointer-events-none hidden md:block" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r border-b border-gold/[0.06] pointer-events-none hidden md:block" />

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Heart className="w-7 h-7 mx-auto mb-10 text-gold/60 animate-pulse-soft" />

          <p className="text-xs uppercase tracking-[0.4em] text-primary-foreground/25 mb-5 font-body">
            Espalhe esse amor
          </p>

          <h3 className="text-3xl sm:text-4xl md:text-5xl font-elegant italic font-light mb-5 text-primary-foreground/80">
            Compartilhe esse amor
          </h3>

          <p className="text-primary-foreground/30 font-body font-light mb-12 max-w-md mx-auto text-sm leading-relaxed">
            Ajude a espalhar essa homenagem e mostrar ao mundo o quanto um tio
            dedicado faz a diferença na vida de quem ama.
          </p>

          <div className="flex items-center justify-center gap-3 mb-20 flex-wrap">
            {[
              { label: "WhatsApp", href: shareLinks.whatsapp },
              { label: "Facebook", href: shareLinks.facebook },
              { label: "Twitter", href: shareLinks.twitter },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-2.5 rounded-full border border-primary-foreground/[0.07] bg-primary-foreground/[0.03] hover:bg-primary-foreground/[0.08] hover:border-gold/20 text-primary-foreground/50 hover:text-primary-foreground/80 font-body text-sm transition-all duration-500"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Bottom branding */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-gold/20" />
            <div className="w-1 h-1 rounded-full bg-gold/30" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-gold/20" />
          </div>

          <p className="text-[10px] text-primary-foreground/20 font-body tracking-[0.3em] uppercase">
            Feito com amor ❤️ para o melhor tio do mundo
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
