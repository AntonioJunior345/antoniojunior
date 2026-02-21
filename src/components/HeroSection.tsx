import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import profileImg from "@/assets/antonio-profile.jpeg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Dot grid background */}
      <div className="absolute inset-0 dot-grid opacity-30" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/5 blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-accent/5 blur-[120px] animate-pulse-slow" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto px-6 lg:px-16 py-20 relative z-10">
        <div className="grid lg:grid-cols-5 gap-12 items-center">
          {/* Text - 3 cols */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-glow bg-secondary/50 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="font-mono text-xs text-primary">Disponível para oportunidades</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
              <span className="text-foreground">Antônio</span>
              <br />
              <span className="text-foreground">Carlos </span>
              <span className="text-gradient-cyan glow-text-cyan">Jr.</span>
            </h1>

            {/* Terminal-style subtitle */}
            <div className="font-mono text-sm mb-8 space-y-1">
              <p className="text-muted-foreground">
                <span className="text-primary">const</span> <span className="text-accent">role</span> = <span className="text-foreground">"Desenvolvedor Front-end"</span>;
              </p>
              <p className="text-muted-foreground">
                <span className="text-primary">const</span> <span className="text-accent">stack</span> = [<span className="text-foreground">"React"</span>, <span className="text-foreground">"TypeScript"</span>, <span className="text-foreground">"UX/UI"</span>];
              </p>
              <p className="text-muted-foreground">
                <span className="text-primary">const</span> <span className="text-accent">location</span> = <span className="text-foreground">"Goiânia, GO"</span>;
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="#contato"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-mono text-sm font-medium hover:opacity-90 transition-opacity glow-cyan"
              >
                <Mail className="w-4 h-4" />
                Contato
              </a>
              <a
                href="#experiencia"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-glow text-foreground font-mono text-sm hover:bg-secondary transition-colors"
              >
                Ver trajetória
              </a>
              <a
                href="https://www.linkedin.com/in/ant%C3%B4nio-carlos-j%C3%BAnior-478a36196/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-glow transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              {/* <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border text-muted-foreground hover:text-primary hover:border-glow transition-colors"
              >
                <Github className="w-4 h-4" />
              </a> */}
            </div>
          </motion.div>

          {/* Photo - 2 cols */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-2 flex justify-center"
          >
            <div className="relative animate-float">
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-primary/40 via-accent/20 to-transparent blur-sm" />
              <img
                src={profileImg}
                alt="Antônio Carlos Júnior"
                className="relative w-64 h-64 md:w-80 md:h-80 object-cover object-top rounded-2xl"
              />
              {/* Decorative corner elements */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-primary rounded-tl-lg" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-primary rounded-br-lg" />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a href="#sobre" className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
            <span className="font-mono text-xs">scroll</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
