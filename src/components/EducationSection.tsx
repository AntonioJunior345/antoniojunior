import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const EducationSection = () => {
  return (
    <section id="formacao" className="py-28 bg-card/50">
      <div className="container mx-auto px-6 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-primary text-sm">04.</span>
            <h2 className="text-3xl font-bold">Formação</h2>
            <div className="flex-1 h-px bg-border ml-4" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-xl p-6"
          >
            <GraduationCap className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-1">Análise e Desenvolvimento de Sistemas</h3>
            <p className="font-mono text-sm text-muted-foreground">Estácio</p>
            <p className="font-mono text-xs text-muted-foreground mt-1">Mar 2017 – Nov 2020</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass rounded-xl p-6"
          >
            <Award className="w-8 h-8 text-primary mb-4" />
            <h3 className="font-semibold text-lg mb-1">Certificações em TI</h3>
            <p className="text-sm text-muted-foreground">Diversos certificados na área de Tecnologia da Informação, reforçando comprometimento com aprendizado contínuo.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
