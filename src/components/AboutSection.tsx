import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section id="sobre" className="py-28 relative">
      <div className="absolute inset-0 dot-grid opacity-10" />
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-8">
            <span className="font-mono text-primary text-sm">01.</span>
            <h2 className="text-3xl font-bold">Sobre mim</h2>
            <div className="flex-1 h-px bg-border ml-4" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Iniciei minha carreira em <span className="text-foreground font-medium">2015</span> na área de Fotografia e Design, adquirindo sólida experiência em edição e manipulação de imagens. Atuei como <span className="text-foreground font-medium">Gerente de Produção</span>, coordenando equipes e implementando melhorias contínuas.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Como <span className="text-foreground font-medium">Desenvolvedor Front-end</span> freelancer, desenvolvi interfaces responsivas e funcionais, aplicando conceitos de UX e boas práticas de desenvolvimento.
              </p>
            </div>

            <div className="glass rounded-xl p-5">
              <p className="font-mono text-xs text-muted-foreground mb-3">// tech_profile.json</p>
              <pre className="font-mono text-xs leading-relaxed">
                <span className="text-muted-foreground">{"{"}</span>{"\n"}
                <span className="text-primary">  "formação"</span>: <span className="text-foreground">"ADS - Estácio"</span>,{"\n"}
                <span className="text-primary">  "foco"</span>: <span className="text-foreground">"Front-end + UX/UI"</span>,{"\n"}
                <span className="text-primary">  "local"</span>: <span className="text-foreground">"Goiânia, GO"</span>,{"\n"}
                <span className="text-primary">  "background"</span>: <span className="text-foreground">"Design & Foto"</span>,{"\n"}
                <span className="text-primary">  "soft_skills"</span>: [{"\n"}
                <span className="text-foreground">    "Liderança"</span>,{"\n"}
                <span className="text-foreground">    "Gestão de pessoas"</span>,{"\n"}
                <span className="text-foreground">    "Comunicação"</span>{"\n"}
                <span className="text-muted-foreground">  ]</span>{"\n"}
                <span className="text-muted-foreground">{"}"}</span>
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
