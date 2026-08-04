import { createFileRoute } from "@tanstack/react-router";
import socialMediaAnalysis from "../assets/social-media-analysis.jpg";
import ecommerceDashboard from "../assets/ecommerce-dashboard.jpg";
import portrait from "../assets/anuja-portrait.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Anuja Keshav Yedke — Data Analyst Intern" },
      {
        name: "description",
        content:
          "Portfolio of Anuja Keshav Yedke, a Data Analyst Intern in Pune, India. Skilled in SQL, Python, Power BI, Excel, and data-driven insights.",
      },
      { property: "og:title", content: "Anuja Keshav Yedke — Data Analyst Intern" },
      {
        property: "og:description",
        content:
          "Portfolio of Anuja Keshav Yedke, a Data Analyst Intern in Pune, India. Skilled in SQL, Python, Power BI, Excel, and data-driven insights.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground">
      <nav className="sticky top-0 z-50 border-b-2 border-border bg-background px-6 py-4 flex justify-between items-center">
        <span className="font-mono text-sm font-bold tracking-tighter">[ ANUJA.YEDKE ]</span>
        <div className="flex gap-6 md:gap-8 text-xs font-bold uppercase tracking-widest">
          <a href="#projects" className="hover:text-primary transition-colors">
            Projects
          </a>
          <a href="#skills" className="hover:text-primary transition-colors">
            Stack
          </a>
          <a href="#education" className="hover:text-primary transition-colors hidden md:block">
            Education
          </a>
          <a
            href="#contact"
            className="bg-foreground px-4 py-1 text-background hover:bg-primary transition-colors"
          >
            Hire
          </a>
        </div>
      </nav>

      <main>
        <section className="border-b-2 border-border px-6 py-20 md:py-32">
          <div className="mx-auto max-w-screen-xl">
            <div className="animate-reveal [animation-delay:100ms]">
              <span className="mb-4 block font-mono text-sm font-bold text-primary">
                // AVAILABLE FOR DATA ANALYST INTERNSHIPS
              </span>
              <h1 className="mb-8 font-display text-[clamp(3rem,12vw,10rem)] leading-[0.85] uppercase tracking-tighter">
                Anuja
                <br />
                Yedke
              </h1>
            </div>
            <div className="grid animate-reveal items-end gap-12 [animation-delay:300ms] md:grid-cols-[1fr_auto_1fr]">
              <p className="text-xl font-bold leading-tight text-balance md:text-3xl">
                MCA postgraduate seeking a Data Analyst Internship. Strong knowledge of SQL, Python,
                Power BI, Excel, and foundational Gen AI & ML.
              </p>
              <div className="relative mx-auto w-full max-w-[280px]">
                <div className="absolute inset-0 translate-x-3 translate-y-3 bg-primary" />
                <img
                  src={portrait.url}
                  alt="Portrait of Anuja Keshav Yedke, Data Analyst Intern"
                  width={640}
                  height={853}
                  loading="eager"
                  className="relative aspect-[3/4] w-full border-2 border-border object-cover grayscale transition-all duration-500 hover:grayscale-0"
                />
                <span className="absolute -bottom-3 left-3 bg-foreground px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-background">
                  Anuja K. Yedke
                </span>
              </div>
              <div className="flex flex-col gap-4 font-mono text-sm uppercase">
                <div className="flex justify-between border-b border-border/10 pb-2">
                  <span className="text-muted-foreground">Location</span>
                  <span>Pune, India</span>
                </div>
                <div className="flex justify-between border-b border-border/10 pb-2">
                  <span className="text-muted-foreground">Focus</span>
                  <span>Data Analysis</span>
                </div>
                <div className="flex flex-col gap-1 border-b border-border/10 pb-2">
                  <span className="text-muted-foreground">Contact</span>
                  <span className="break-all lowercase">anujayedke2002@gmail.com</span>
                </div>
              </div>
            </div>
          </div>


        </section>

        <section id="skills" className="border-b-2 border-border">
          <div className="grid grid-cols-2 md:grid-cols-4">
            <div className="animate-reveal border-b-2 border-r-2 border-border p-6 md:border-b-0 md:p-8 [animation-delay:400ms]">
              <h3 className="mb-6 font-mono text-xs uppercase text-muted-foreground">Programming</h3>
              <ul className="space-y-2 font-bold">
                <li>Python</li>
                <li>Pandas & NumPy</li>
                <li>Matplotlib / Seaborn</li>
                <li>SQL (Joins, Aggregations)</li>
              </ul>
            </div>
            <div className="animate-reveal border-b-2 border-r-0 border-border p-6 md:border-r-2 md:border-b-0 md:p-8 [animation-delay:500ms]">
              <h3 className="mb-6 font-mono text-xs uppercase text-muted-foreground">Visualization</h3>
              <ul className="space-y-2 font-bold">
                <li>Power BI Dashboards</li>
                <li>KPI Reporting</li>
                <li>Excel Pivot Tables</li>
                <li>Chart Design</li>
              </ul>
            </div>
            <div className="animate-reveal border-r-2 border-border p-6 md:p-8 [animation-delay:600ms]">
              <h3 className="mb-6 font-mono text-xs uppercase text-muted-foreground">Data Practice</h3>
              <ul className="space-y-2 font-bold">
                <li>Data Cleaning</li>
                <li>Sentiment Analysis</li>
                <li>Trend Analysis</li>
                <li>Regional Filtering</li>
              </ul>
            </div>
            <div className="animate-reveal p-6 md:p-8 [animation-delay:700ms]">
              <h3 className="mb-6 font-mono text-xs uppercase text-muted-foreground">Emerging</h3>
              <ul className="space-y-2 font-bold">
                <li>Generative AI</li>
                <li>Machine Learning Basics</li>
                <li>Predictive Modeling</li>
                <li>Continuous Learning</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" className="bg-foreground px-6 py-24 text-background">
          <div className="mx-auto max-w-screen-xl">
            <div className="mb-16 flex items-end justify-between">
              <h2 className="font-display text-5xl uppercase leading-none md:text-7xl">
                Selected
                <br />
                Analysis
              </h2>
              <span className="font-mono text-primary">[ 001 — 002 ]</span>
            </div>

            <div className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
              <div className="group bg-foreground p-6 transition-colors duration-500 hover:bg-primary md:p-8">
                <div className="mb-8 font-mono text-xs">PROJECT_01</div>
                <div className="mb-8 aspect-video w-full overflow-hidden border border-white/10 bg-white/5 group-hover:border-white/40">
                  <img
                    src={socialMediaAnalysis}
                    alt="Social media comments analysis dashboard with network graph and sentiment metrics"
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mb-4 text-2xl font-bold md:text-3xl">Social Media Comments Analysis</h3>
                <p className="mb-8 text-white/60 group-hover:text-white">
                  Cleaned Reddit comment data, handled missing values, and analyzed sentiment across
                  positive, negative, and neutral categories. Identified trending topics and built
                  visual charts to show engagement patterns and overall sentiment distribution.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="border border-white/20 px-3 py-1 font-mono text-[10px]">PYTHON</span>
                  <span className="border border-white/20 px-3 py-1 font-mono text-[10px]">SENTIMENT ANALYSIS</span>
                  <span className="border border-white/20 px-3 py-1 font-mono text-[10px]">DATA CLEANING</span>
                </div>
              </div>

              <div className="group bg-foreground p-6 transition-colors duration-500 hover:bg-primary md:p-8">
                <div className="mb-8 font-mono text-xs">PROJECT_02</div>
                <div className="mb-8 aspect-video w-full overflow-hidden border border-white/10 bg-white/5 group-hover:border-white/40">
                  <img
                    src={ecommerceDashboard}
                    alt="E-commerce sales dashboard with regional filters, KPIs, and product performance charts"
                    width={1024}
                    height={768}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mb-4 text-2xl font-bold md:text-3xl">E-commerce Sales Dashboard</h3>
                <p className="mb-8 text-white/60 group-hover:text-white">
                  Built an interactive Power BI dashboard to track sales, profit, and product
                  performance. Used region and category filters to identify top-selling products and
                  areas with lower sales, enabling targeted decision-making.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="border border-white/20 px-3 py-1 font-mono text-[10px]">POWER BI</span>
                  <span className="border border-white/20 px-3 py-1 font-mono text-[10px]">KPI REPORTING</span>
                  <span className="border border-white/20 px-3 py-1 font-mono text-[10px]">EXCEL</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="education" className="border-b-2 border-border px-6 py-24">
          <div className="mx-auto max-w-screen-xl">
            <div className="mb-16 flex items-end justify-between">
              <h2 className="font-display text-5xl uppercase leading-none md:text-7xl">
                Education
                <br />
                & Certs
              </h2>
              <span className="font-mono text-primary">[ ACADEMIC ]</span>
            </div>

            <div className="grid gap-px border border-border bg-border md:grid-cols-2">
              <div className="bg-background p-6 md:p-8">
                <h3 className="mb-6 font-mono text-xs uppercase text-muted-foreground">Degrees</h3>
                <div className="space-y-8">
                  <div>
                    <h4 className="text-xl font-bold">Master of Computer Applications (MCA)</h4>
                    <p className="mt-1 font-mono text-sm text-muted-foreground">
                      Bharati Vidyapeeth IMED, Pune • 2023—2025 • CGPA 8.86/10
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">Bachelor of Computer Applications (BCA)</h4>
                    <p className="mt-1 font-mono text-sm text-muted-foreground">
                      Indrayani Mahavidyalaya • 2020—2023 • CGPA 8.29/10
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-background p-6 md:p-8">
                <h3 className="mb-6 font-mono text-xs uppercase text-muted-foreground">Certifications</h3>
                <div className="space-y-6">
                  <div className="flex items-center gap-4 border-b border-border/10 pb-4">
                    <div className="size-4 shrink-0 bg-primary" />
                    <div>
                      <span className="block font-bold">Certified Course in Python Programming</span>
                      <span className="font-mono text-sm text-muted-foreground">Udemy</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t-2 border-border px-6 py-24 md:py-32">
          <div className="mx-auto max-w-screen-xl text-center">
            <h2 className="mb-8 font-display text-[clamp(2.5rem,9vw,7rem)] leading-none uppercase">
              Let's turn
              <br />
              data into action
            </h2>
            <p className="mx-auto mb-10 max-w-xl text-lg text-muted-foreground">
              I'm currently open to Data Analyst Internship opportunities. Reach out to discuss how
              I can contribute to your team.
            </p>
            <a
              href="mailto:anujayedke2002@gmail.com"
              className="inline-block bg-primary px-10 py-5 font-display text-2xl uppercase text-primary-foreground transition-transform hover:-rotate-1 hover:bg-foreground active:scale-95 md:px-12 md:py-6 md:text-4xl"
            >
              GET_IN_TOUCH
            </a>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 font-mono text-sm uppercase md:flex-row md:gap-8">
              <a href="mailto:anujayedke2002@gmail.com" className="hover:text-primary transition-colors">
                anujayedke2002@gmail.com
              </a>
              <span className="hidden md:block text-muted-foreground">|</span>
              <a href="tel:+917620641225" className="hover:text-primary transition-colors">
                +91 76206 41225
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col justify-between gap-4 border-t-2 border-border p-6 font-mono text-xs uppercase text-muted-foreground md:flex-row">
        <div>© 2026 Anuja Keshav Yedke — Data Analyst Intern</div>
        <div className="flex gap-6">
          <a href="mailto:anujayedke2002@gmail.com" className="hover:text-foreground transition-colors">
            Email
          </a>
          <a href="tel:+917620641225" className="hover:text-foreground transition-colors">
            Phone
          </a>
          <a href="#" className="hover:text-foreground transition-colors">
            Resume.PDF
          </a>
        </div>
      </footer>
    </div>
  );
}
