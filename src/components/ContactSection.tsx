import { motion } from "framer-motion";
import { Mail, Linkedin, Github, MapPin, ArrowUpRight } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contato" className="py-28 relative">
      <div className="absolute inset-0 dot-grid opacity-10" />
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-primary text-sm">05.</span>
            <h2 className="text-3xl font-bold">Contato</h2>
            <div className="flex-1 h-px bg-border ml-4" />
          </div>

          <p className="text-muted-foreground max-w-lg text-lg">
            Estou aberto a novas oportunidades. Minha inbox está sempre aberta — vamos conversar!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl"
        >
          <a href="mailto:antonioc.designer@gmail.com" className="glass rounded-xl p-5 hover:border-glow transition-all group flex flex-col">
            <Mail className="w-5 h-5 text-primary mb-3" />
            <span className="font-mono text-xs text-muted-foreground mb-1">Email</span>
            <span className="text-sm group-hover:text-primary transition-colors flex items-center gap-1">
              Enviar email <ArrowUpRight className="w-3 h-3" />
            </span>
          </a>

          <a href="https://www.linkedin.com/in/ant%C3%B4nio-carlos-j%C3%BAnior-478a36196/" target="_blank" rel="noopener noreferrer" className="glass rounded-xl p-5 hover:border-glow transition-all group flex flex-col">
            <Linkedin className="w-5 h-5 text-primary mb-3" />
            <span className="font-mono text-xs text-muted-foreground mb-1">LinkedIn</span>
            <span className="text-sm group-hover:text-primary transition-colors flex items-center gap-1">
              Conectar <ArrowUpRight className="w-3 h-3" />
            </span>
          </a>

          {/* <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="glass rounded-xl p-5 hover:border-glow transition-all group flex flex-col">
            <Github className="w-5 h-5 text-primary mb-3" />
            <span className="font-mono text-xs text-muted-foreground mb-1">GitHub</span>
            <span className="text-sm group-hover:text-primary transition-colors flex items-center gap-1">
              Ver perfil <ArrowUpRight className="w-3 h-3" />
            </span>
          </a> */}

          <div className="glass rounded-xl p-5 flex flex-col">
            <MapPin className="w-5 h-5 text-primary mb-3" />
            <span className="font-mono text-xs text-muted-foreground mb-1">Localização</span>
            <span className="text-sm">Goiânia, GO</span>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="container mx-auto px-6 lg:px-16 mt-24 pt-8 border-t border-border">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} Antônio Carlos Júnior
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            Feito com <span className="text-primary">React</span> + <span className="text-primary">TypeScript</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
