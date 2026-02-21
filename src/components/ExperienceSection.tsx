import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Designer",
    company: "Riccelli Fotografia",
    period: "Set 2024 – Presente",
    type: "Tempo integral",
    tags: ["Diagramação", "Trabalho em equipe", "Produção visual"],
    desc: "Diagramação e produção visual de materiais fotográficos profissionais.",
  },
  {
    role: "Editor",
    company: "Inedita Produções LTDA",
    period: "Mai 2024 – Jul 2024",
    type: "Tempo integral",
    tags: ["Photoshop", "Lightroom", "Smart Álbuns"],
    desc: "Edição e tratamento de imagens com Adobe Photoshop e Lightroom.",
  },
  {
    role: "Arte Finalista",
    company: "Studio M Fotografia",
    period: "Ago 2023 – Set 2023",
    type: "Tempo integral",
    tags: ["Photoshop", "Lightroom", "Edição"],
    desc: "Finalização profissional de imagens e álbuns fotográficos.",
  },
  {
    role: "Editor-chefe",
    company: "Santa Vica Fotografia",
    period: "Jan 2020 – Ago 2023",
    type: "Tempo integral · 3 anos 8 meses",
    tags: ["Liderança", "Photoshop", "Lightroom", "Photo Mechanic"],
    desc: "Liderança de equipe de edição, gerenciamento de mídias sociais e produção de álbuns fotográficos.",
  },
  {
    role: "Assistente de TI",
    company: "Autônomo",
    period: "Jan 2020 – Dez 2020",
    type: "Tempo integral",
    tags: ["Suporte técnico", "APIs", "Análise de sistemas"],
    desc: "Suporte técnico, diagnóstico de problemas, levantamento de requisitos e integração entre sistemas.",
  },
];

const ExperienceSection = () => {
  return (
    <section id="experiencia" className="py-28 relative">
      <div className="absolute inset-0 dot-grid opacity-10" />
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-primary text-sm">03.</span>
            <h2 className="text-3xl font-bold">Experiência</h2>
            <div className="flex-1 h-px bg-border ml-4" />
          </div>
        </motion.div>

        <div className="max-w-3xl space-y-4">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-xl p-6 hover:border-glow transition-all group"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{exp.role}</h3>
                  <p className="font-mono text-sm text-muted-foreground flex items-center gap-1.5">
                    <Briefcase className="w-3 h-3" />
                    {exp.company}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-muted-foreground font-mono text-xs shrink-0">
                  <Calendar className="w-3 h-3" />
                  {exp.period}
                </div>
              </div>

              <p className="text-muted-foreground text-sm mb-3">{exp.desc}</p>

              <div className="flex flex-wrap gap-1.5">
                {exp.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded text-[10px] font-mono bg-secondary text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
