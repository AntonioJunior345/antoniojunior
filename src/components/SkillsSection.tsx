import { motion } from "framer-motion";
import { Code2, Palette, Monitor, Layout, Camera, Users, Database, Globe, Figma, GitBranch, Terminal as TerminalIcon, Smartphone } from "lucide-react";

const categories = [
  {
    title: "Front-end",
    icon: Code2,
    items: ["React.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Styled Components", "Responsividade"],
  },
  {
    title: "UX/UI Design",
    icon: Palette,
    items: ["Figma", "Wireframing", "Prototipação", "Design System", "Usabilidade", "Acessibilidade", "Design Responsivo"],
  },
  {
    title: "Ferramentas & Workflow",
    icon: GitBranch,
    items: ["Git & GitHub", "VS Code", "npm / yarn", "Vite", "Vercel", "Metodologias Ágeis"],
  },
  {
    title: "Fotografia & Edição",
    icon: Camera,
    items: ["Adobe Photoshop", "Adobe Lightroom", "Photo Mechanic", "Smart Álbuns", "Diagramação", "Tratamento de imagem"],
  },
  {
    title: "Análise & Sistemas",
    icon: Database,
    items: ["Levantamento de requisitos", "Integração de APIs", "Suporte técnico", "Diagnóstico de problemas", "Documentação"],
  },
  {
    title: "Gestão & Soft Skills",
    icon: Users,
    items: ["Liderança de equipes", "Gestão de produção", "Controle de metas", "Comunicação", "Organização", "Resolução de problemas"],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-28 bg-card/50 relative">
      <div className="container mx-auto px-6 lg:px-16 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="font-mono text-primary text-sm">02.</span>
            <h2 className="text-3xl font-bold">Skills</h2>
            <div className="flex-1 h-px bg-border ml-4" />
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-xl p-6 hover:border-glow transition-all group"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <cat.icon className="w-5 h-5 text-primary" />
                <h3 className="font-mono text-sm font-semibold group-hover:text-primary transition-colors">{cat.title}</h3>
              </div>
              <ul className="space-y-1.5">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
