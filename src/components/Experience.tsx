const companyLogo = (domain: string) =>
  `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

const experiences = [
  {
    role: "Software Developer Intern",
    company: "Coveo",
    companyHref: "https://www.coveo.com/",
    companyLogo: companyLogo("coveo.com"),
    period: "Sep 2026 – Dec 2026",
    location: "Montreal, QC",
    badge: { label: "Internship", style: "border border-black text-stone-800" },
    bullets: [
      "Maintaining Spring Boot services and Terraform-managed infrastructure on the ML Platform team, which owns model preparation and training behind Coveo's AI-powered search and recommendations.",
      "Overhauled error reporting across Java model-build microservices behind a LaunchDarkly flag, and built Quartz jobs that cleared a backlog of 500,000+ stale SageMaker training jobs across regions.",
    ],
    current: true,
  },
  {
    role: "Summer Technology Analyst",
    company: "Morgan Stanley",
    companyHref: "https://www.morganstanley.com/",
    companyLogo: companyLogo("morganstanley.com"),
    period: "May 2026 – Aug 2026",
    location: "Montreal, QC",
    badge: { label: "Internship", style: "border border-black text-stone-800" },
    bullets: [
      "Built a FastAPI service that aggregates Kubernetes resources across on-premises and public cloud clusters, deployed with Docker and Flux as the proof of concept for adopting Flagger for progressive delivery.",
      "Automated build, test and deployment with Jenkins, added Prometheus and Grafana monitoring, and covered the API with pytest as part of a 10-person Agile team.",
    ],
    current: false,
  },
  {
    role: "Power Platform Developer",
    company: "Pro Service 365",
    companyHref: "https://proservice365.com/",
    companyLogo: companyLogo("proservice365.com"),
    period: "Summers 2024 & 2025",
    location: "Saint-Laurent, QC",
    badge: { label: "Internship", style: "border border-black text-stone-800" },
    bullets: [
      "Built warehouse and transportation management apps on the Power Platform that handled 500+ transactions and drove $150K+ in gross profit for clients within 2 months.",
      "Synced Business Central with Dataverse in real time through custom AL extensions, and automated data migrations with Power Automate, saving 2+ hours a day of manual entry.",
    ],
    current: false,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <h2
          className="font-display italic font-normal mb-12 text-center"
          style={{
            fontSize: "clamp(2rem, 3vw, 2.75rem)",
            textShadow: "1px 1px 1px rgba(0,0,0,0.1)",
          }}
        >
          Experience
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-[7px] top-2 bottom-2 w-px bg-black/20" />

          <div className="space-y-0 md:space-y-8 md:pl-12">
            {experiences.map((exp, i) => (
              <div key={i} className="relative">
                {i > 0 && (
                  <div className="md:hidden flex justify-center">
                    <div className="w-px h-6 bg-black/30" />
                  </div>
                )}
                {/* Dot */}
                <div
                  className={`hidden md:block absolute -left-[41px] top-[20px] h-3.5 w-3.5 rounded-full border-2 ${
                    exp.current
                      ? "border-[brown] bg-[brown]/20"
                      : "border-black/40 bg-[bisque]"
                  }`}
                />

                <div className="textured-card rounded-[20px] border border-black p-5 card-shadow card-shadow-hover">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div className="flex items-start gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={exp.companyLogo}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="hidden md:block w-10 h-10 rounded-md mt-0.5 grayscale"
                      />
                      <div>
                        <h3 className="font-semibold text-black">{exp.role}</h3>
                        <a
                            href={exp.companyHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[brown] text-sm mt-0.5 font-medium hover:opacity-80 transition-opacity duration-200"
                          >
                            {exp.company}
                          </a>
                      </div>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-1.5 w-full sm:w-auto">
                      <span className="text-sm text-stone-800 font-mono">{exp.period}</span>
                      <div className="flex items-center justify-between sm:justify-start sm:gap-2 w-full sm:w-auto">
                        <span className="text-xs text-stone-800">{exp.location}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-sans ${exp.badge.style}`}>
                          {exp.badge.label}
                        </span>
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {exp.bullets.map((bullet, j) => (
                      <li key={j} className="flex gap-2 text-sm text-stone-800">
                        <span className="text-[brown] shrink-0">-</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
