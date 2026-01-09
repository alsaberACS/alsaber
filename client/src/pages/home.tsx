import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Award, Users, Mail, Linkedin, Globe, ChevronRight, FileText, BarChart3, Database, Code } from "lucide-react";
import profileImage from "@assets/AUK-Faculty-KFAS-Grant-Policymaking-Landscape_2_Nero_AI_Image__1767984468744.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background paper-texture">
      <header className="border-b border-border bg-background/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <nav className="flex items-center justify-between">
            <div className="font-display text-xl font-semibold tracking-wide text-primary">
              Dr. Ahmad R. Alsaber
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
              <a href="#about" className="hover:text-foreground transition-colors" data-testid="nav-about">About</a>
              <a href="#education" className="hover:text-foreground transition-colors" data-testid="nav-education">Education</a>
              <a href="#research" className="hover:text-foreground transition-colors" data-testid="nav-research">Research</a>
              <a href="#expertise" className="hover:text-foreground transition-colors" data-testid="nav-expertise">Expertise</a>
              <a href="#contact" className="hover:text-foreground transition-colors" data-testid="nav-contact">Contact</a>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <section className="py-16 md:py-24">
          <div className="max-w-5xl mx-auto px-6">
            <div className="journal-border bg-card p-8 md:p-12 rounded-sm">
              <div className="grid md:grid-cols-[280px_1fr] gap-10 items-start">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="relative"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-sm border border-border shadow-lg">
                    <img 
                      src={profileImage} 
                      alt="Dr. Ahmad R. Alsaber"
                      className="w-full h-full object-cover object-top"
                      data-testid="img-profile"
                    />
                  </div>
                  <div className="absolute -bottom-3 -right-3 w-full h-full border-2 border-primary/20 rounded-sm -z-10" />
                </motion.div>

                <div className="space-y-6">
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <p className="text-sm font-medium tracking-[0.2em] uppercase text-accent mb-2">
                      Academic Portfolio
                    </p>
                    <h1 className="font-display text-4xl md:text-5xl font-semibold text-foreground leading-tight mb-3">
                      Ahmad R. Alsaber, Ph.D.
                    </h1>
                    <p className="font-serif text-xl text-muted-foreground italic">
                      Statistician & Data Scientist
                    </p>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-wrap gap-3"
                  >
                    {["Statistics", "Data Science", "Applied Research", "Healthcare Analytics"].map((tag) => (
                      <span 
                        key={tag}
                        className="px-3 py-1 text-xs font-medium tracking-wide uppercase bg-primary/10 text-primary border border-primary/20 rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="pt-4 border-t border-border"
                  >
                    <p className="font-serif text-base leading-relaxed text-foreground/90">
                      Accomplished Statistician and Data Scientist with over <strong>15 years of progressive experience</strong> in quantitative analysis, statistical modeling, and applied research across academia, healthcare, and industry.
                    </p>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-16 bg-muted/30">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Abstract</h2>
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto"
            >
              <div className="font-serif text-lg leading-relaxed text-foreground/85 space-y-6 text-justify">
                <p>
                  Recognized for expertise in assessing data reliability, delivering actionable insights, and documenting complex technical processes with clarity. Skilled in advanced statistical tools and programming languages including <em>SPSS, R, STATA, and Python</em>, with a strong foundation in multivariate analysis, machine learning, and predictive modeling.
                </p>
                <p>
                  Proven track record of leading research offices and securing competitive grants, building cross-sector partnerships, and aligning research agendas with institutional strategy, national priorities, and the <strong>UN Sustainable Development Goals (SDGs)</strong>. Adept at managing multidisciplinary teams, mentoring faculty and students, and fostering innovation through capacity-building programs and data-driven decision-making.
                </p>
                <p>
                  Known for exceeding expectations, handling multiple priorities with resilience, and consistently driving impactful outcomes in high-stakes research environments.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="education" className="py-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Education</h2>
            </div>

            <div className="space-y-8">
              {[
                {
                  degree: "Doctor of Philosophy (Ph.D.)",
                  field: "Statistics and Data Science",
                  institution: "University of Strathclyde",
                  location: "16 Richmond St, Glasgow G1 1XQ, UK",
                  faculty: "Faculty of Science",
                  year: "2022"
                },
                {
                  degree: "Master of Science (M.Sc.)",
                  field: "Statistics",
                  institution: "Kuwait University",
                  location: "Kuwait",
                  faculty: "Faculty of Science",
                  year: "2007"
                },
                {
                  degree: "Bachelor of Science (B.Sc.)",
                  field: "Mathematics",
                  institution: "Kuwait University",
                  location: "Kuwait",
                  faculty: "Faculty of Science",
                  year: "2002"
                }
              ].map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="section-marker"
                  data-testid={`education-${index}`}
                >
                  <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-4 mb-2">
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {edu.degree}
                    </h3>
                    <span className="text-accent font-serif italic">
                      {edu.field}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 text-muted-foreground">
                    <GraduationCap className="w-4 h-4" />
                    <span className="font-medium">{edu.institution}</span>
                    <span className="hidden md:inline">•</span>
                    <span>{edu.faculty}</span>
                    <span className="hidden md:inline">•</span>
                    <span>{edu.location}</span>
                    <span className="hidden md:inline">•</span>
                    <span className="font-semibold text-primary">{edu.year}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="research" className="py-16 bg-primary/5">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Research Agenda</h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card journal-border p-8 rounded-sm mb-10"
            >
              <p className="font-serif text-lg leading-relaxed text-foreground/85 text-justify">
                My research agenda addresses pressing social challenges in Kuwait and beyond, focusing on <strong>data analytics, sustainability, digital transformation, and the social and health sciences</strong>. These projects bridge theory with practice, contributing to both academic scholarship and evidence-based solutions for national priorities such as <em>Kuwait Vision 2035</em>.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: BarChart3,
                  title: "Data Analytics & Visualization",
                  description: "Advanced statistical modeling and data visualization for complex datasets across multiple domains."
                },
                {
                  icon: Globe,
                  title: "Sustainability Research",
                  description: "Aligning research outcomes with UN SDGs and national development priorities."
                },
                {
                  icon: FileText,
                  title: "Published Scholarship",
                  description: "Publications in reputable peer-reviewed journals with high citation impact."
                },
                {
                  icon: Award,
                  title: "Grant Acquisition",
                  description: "Successful track record in securing competitive research funding from major institutions."
                }
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group bg-card border border-border p-6 rounded-sm hover:shadow-md transition-all duration-300"
                  data-testid={`research-area-${index}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-sm group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="expertise" className="py-16">
          <div className="max-w-5xl mx-auto px-6">
            <div className="academic-divider mb-12">
              <h2 className="font-display text-2xl font-semibold text-foreground px-4">Technical Expertise</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Code className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-lg font-semibold">Programming</h3>
                </div>
                <div className="space-y-2">
                  {["R", "Python", "SPSS", "STATA", "SQL"].map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-muted-foreground">
                      <ChevronRight className="w-4 h-4 text-accent" />
                      <span className="font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3 mb-4">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-lg font-semibold">Statistical Methods</h3>
                </div>
                <div className="space-y-2">
                  {["Multivariate Analysis", "Machine Learning", "Predictive Modeling", "Bayesian Statistics", "Time Series Analysis"].map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-muted-foreground">
                      <ChevronRight className="w-4 h-4 text-accent" />
                      <span className="font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Database className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-lg font-semibold">Domains</h3>
                </div>
                <div className="space-y-2">
                  {["Healthcare Analytics", "Public Health", "Social Sciences", "Policy Research", "Academic Leadership"].map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-muted-foreground">
                      <ChevronRight className="w-4 h-4 text-accent" />
                      <span className="font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 bg-primary text-primary-foreground">
          <div className="max-w-5xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <h2 className="font-display text-3xl font-semibold mb-4">
                Collaboration & Correspondence
              </h2>
              <p className="font-serif text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Open to research collaborations, consultations, and academic partnerships in statistics, data science, and applied research.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <a 
                  href="mailto:contact@ahmadalsaber.com"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-background text-foreground rounded-sm font-medium hover:shadow-lg transition-all duration-300"
                  data-testid="button-email"
                >
                  <Mail className="w-4 h-4" />
                  Email Correspondence
                </a>
                <a 
                  href="#"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-primary-foreground/30 text-primary-foreground rounded-sm font-medium hover:bg-primary-foreground/10 transition-all duration-300"
                  data-testid="button-linkedin"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn Profile
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 bg-card">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="font-serif italic">
              © 2026 Dr. Ahmad R. Alsaber. All rights reserved.
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Academic Portfolio</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
