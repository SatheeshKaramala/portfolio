import React from "react";

export default function Portfolio() {
  const name = "Satheesh Karamala";
  const title = "Automation Engineer & Test Architect";
  const intro = `Automation engineer with ~11 years' experience in QA, test automation, and test management. I build reliable test suites, CI integrations, and help teams adopt automation best practices.`;

  const experience = [
    {
      role: "Senior Automation Engineer",
      company: "Confidential",
      period: "2020 - Present",
      summary:
        "Led automation initiatives, integrated tests with GitHub Actions, and improved test reliability and coverage."
    },
    {
      role: "QA Engineer",
      company: "Confidential",
      period: "2016 - 2020",
      summary: "Built and maintained regression suites, API tests, and worked closely with dev teams on testability."
    }
  ];

  const projects = [
    {
      name: "CI Test Runner",
      desc: "GitHub Actions pipeline to run prioritized tests and publish reports.",
      link: "#"
    },
    {
      name: "Test Data Framework",
      desc: ".properties-driven test data loader used across projects.",
      link: "#"
    }
  ];

  const skills = [
    "Test Automation (Katalon, Selenium)",
    "GitHub Actions & CI/CD",
    "Java, Groovy, JavaScript, Python",
    "API Testing, Postman, REST",
    "Test Strategy & Test Architecture",
    "Basic Cloud (AWS)"
  ];

  return (
    <div className="min-h-screen bg-neutral-50 text-slate-900">
      <header className="max-w-4xl mx-auto p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{name}</h1>
          <p className="text-sm text-slate-600">{title}</p>
        </div>
        <nav className="space-x-4 text-sm">
          <a href="#about" className="hover:underline">About</a>
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#experience" className="hover:underline">Experience</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <section className="bg-white shadow-md rounded-2xl p-8 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-3xl font-extrabold">{name}</h2>
              <p className="mt-2 text-slate-700">{intro}</p>

              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="/resume.pdf"
                  className="inline-block px-4 py-2 rounded-lg border border-slate-200 text-sm hover:bg-slate-100"
                  download
                >
                  Download Resume
                </a>
                <a
                  href="mailto:satheesh@example.com"
                  className="inline-block px-4 py-2 rounded-lg bg-slate-900 text-white text-sm hover:opacity-90"
                >
                  Email Me
                </a>
              </div>
            </div>

            <div className="w-40 h-40 bg-gradient-to-br from-slate-200 to-slate-100 rounded-xl flex items-center justify-center">
              <div className="text-center text-sm text-slate-600">Profile Photo</div>
            </div>
          </div>
        </section>

        <section id="about" className="mb-8">
          <h3 className="text-xl font-semibold mb-3">Skills</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {skills.map((s) => (
              <div key={s} className="bg-white p-4 rounded-xl shadow-sm text-sm">
                {s}
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="mb-8">
          <h3 className="text-xl font-semibold mb-3">Selected Projects</h3>
          <div className="space-y-3">
            {projects.map((p) => (
              <a
                key={p.name}
                href={p.link}
                className="block bg-white p-4 rounded-xl shadow-sm hover:shadow-md"
              >
                <h4 className="font-medium">{p.name}</h4>
                <p className="text-sm text-slate-600 mt-1">{p.desc}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="experience" className="mb-8">
          <h3 className="text-xl font-semibold mb-3">Experience</h3>
          <div className="space-y-4">
            {experience.map((e) => (
              <div key={e.role} className="bg-white p-4 rounded-xl shadow-sm">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-medium">{e.role}</div>
                    <div className="text-sm text-slate-600">{e.company}</div>
                  </div>
                  <div className="text-sm text-slate-500">{e.period}</div>
                </div>
                <p className="mt-2 text-sm text-slate-700">{e.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mb-8">
          <h3 className="text-xl font-semibold mb-3">Contact</h3>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <p className="text-sm text-slate-700 mb-4">Want to work together? Send a message.</p>
            <form action="mailto:satheesh@example.com" method="get" className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input placeholder="Your name" className="p-3 rounded-lg border border-slate-200 text-sm" />
                <input placeholder="Your email" className="p-3 rounded-lg border border-slate-200 text-sm" />
              </div>
              <textarea placeholder="Message" className="w-full p-3 rounded-lg border border-slate-200 text-sm h-28" />
              <button type="submit" className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm">Send</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="max-w-4xl mx-auto p-6 text-sm text-slate-500">
        <div className="flex items-center justify-between">
          <div>© {new Date().getFullYear()} Satheesh Karamala</div>
          <div className="space-x-3">
            <a href="#" className="hover:underline">LinkedIn</a>
            <a href="#" className="hover:underline">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
