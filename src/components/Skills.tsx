import type { ReactNode } from "react";

type Skill = { label: string; href: string; icon?: string | ReactNode };
type SkillGroup = { category: string; skills: Skill[]; wide?: boolean };

const SqlIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="8" ry="3" />
    <path d="M4 5v5c0 1.657 3.582 3 8 3s8-1.343 8-3V5" />
    <path d="M4 10v5c0 1.657 3.582 3 8 3s8-1.343 8-3v-5" />
  </svg>
);

const RestIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 9h14" />
    <polyline points="14 5 18 9 14 13" />
    <path d="M19 15H5" />
    <polyline points="10 11 6 15 10 19" />
  </svg>
);

const WebSocketIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 4.5 13 11 13 10 22 20.5 11 14 11 13 2" />
  </svg>
);

const GitOpsIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 2v6h-6" />
    <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
    <path d="M3 22v-6h6" />
    <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
  </svg>
);

const FeatureFlagIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 22V3" />
    <path d="M5 4h11l-2.5 4L16 12H5" />
  </svg>
);

const CanaryIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12h7" />
    <path d="M10 12c3 0 4-6 8-6h3" />
    <path d="M10 12c3 0 4 6 8 6h3" />
    <polyline points="18 3 21 6 18 9" />
    <polyline points="18 15 21 18 18 21" />
  </svg>
);

const ModelTrainingIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="5" cy="6" r="2" />
    <circle cx="5" cy="18" r="2" />
    <circle cx="12" cy="12" r="2" />
    <circle cx="19" cy="6" r="2" />
    <circle cx="19" cy="18" r="2" />
    <path d="M7 7l3.3 3.6M7 17l3.3-3.6M13.7 10.6L17 7M13.7 13.4L17 17" />
  </svg>
);

const devicon = (name: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`;

const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: [
      { label: "Python",     href: "https://www.python.org",                                  icon: "python" },
      { label: "Java",       href: "https://www.java.com",                                    icon: devicon("java") },
      { label: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", icon: devicon("javascript") },
      { label: "TypeScript", href: "https://www.typescriptlang.org",                          icon: "typescript" },
      { label: "C",          href: "https://devdocs.io/c/",                                   icon: "c/6885A6" },
      { label: "SQL",        href: "https://www.w3schools.com/sql/",                          icon: <SqlIcon /> },
      { label: "HTML/CSS",   href: "https://developer.mozilla.org/en-US/docs/Web/HTML",       icon: "html5" },
    ],
  },
  {
    category: "Frameworks & APIs",
    skills: [
      { label: "React",        href: "https://react.dev",                                               icon: "react/058FB4" },
      { label: "Next.js",      href: "https://nextjs.org",                                              icon: "nextdotjs" },
      { label: "Node.js",      href: "https://nodejs.org",                                              icon: "nodedotjs/579247" },
      { label: "Spring Boot",  href: "https://spring.io/projects/spring-boot",                          icon: "springboot/589133" },
      { label: "FastAPI",      href: "https://fastapi.tiangolo.com",                                    icon: "fastapi" },
      { label: "Tailwind CSS", href: "https://tailwindcss.com",                                         icon: "tailwindcss/0590A7" },
      { label: "Pytest",       href: "https://pytest.org",                                              icon: "pytest/098CC4" },
      { label: "REST APIs",    href: "https://developer.mozilla.org/en-US/docs/Glossary/REST",          icon: <RestIcon /> },
      { label: "WebSockets",   href: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API", icon: <WebSocketIcon /> },
    ],
  },
  {
    category: "DevOps & Tools",
    skills: [
      { label: "Git",          href: "https://git-scm.com",                        icon: "git" },
      { label: "GitHub",       href: "https://github.com",                         icon: "github" },
      { label: "Jenkins",      href: "https://www.jenkins.io",                     icon: "jenkins" },
      { label: "Artifactory",  href: "https://jfrog.com/artifactory/",             icon: "jfrog/329437" },
      { label: "GitOps",       href: "https://www.gitops.tech",                    icon: <GitOpsIcon /> },
      { label: "Flux",         href: "https://fluxcd.io/",                         icon: "flux" },
      { label: "Flagger",      href: "https://flagger.app",                        icon: <CanaryIcon /> },
      { label: "LaunchDarkly", href: "https://launchdarkly.com",                   icon: <FeatureFlagIcon /> },
      { label: "Jira",         href: "https://www.atlassian.com/software/jira",    icon: "jira" },
    ],
  },
  {
    category: "Cloud, Data & Infrastructure",
    wide: true,
    skills: [
      { label: "AWS",        href: "https://aws.amazon.com",           icon: devicon("amazonwebservices") },
      { label: "SageMaker",  href: "https://aws.amazon.com/sagemaker/", icon: <ModelTrainingIcon /> },
      { label: "Kubernetes", href: "https://kubernetes.io",            icon: "kubernetes" },
      { label: "Docker",     href: "https://www.docker.com",           icon: "docker" },
      { label: "Podman",     href: "https://podman.io",                icon: "podman" },
      { label: "Helm",       href: "https://helm.sh",                  icon: "helm" },
      { label: "Istio",      href: "https://istio.io",                 icon: "istio" },
      { label: "Terraform",  href: "https://www.terraform.io",         icon: "terraform" },
      { label: "Prometheus", href: "https://prometheus.io",            icon: "prometheus" },
      { label: "Grafana",    href: "https://grafana.com",              icon: "grafana/DA5D00" },
      { label: "Linux",      href: "https://www.linux.org",            icon: devicon("linux") },
      { label: "PostgreSQL", href: "https://www.postgresql.org",       icon: "postgresql" },
      { label: "Supabase",   href: "https://supabase.com",             icon: "supabase/259361" },
      { label: "Vercel",     href: "https://vercel.com",               icon: "vercel" },
    ],
  },
];

function MedalIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="5" />
      <path d="M8.5 12.5 7 22l5-2.5 5 2.5-1.5-9.5" />
      <path d="M10 7l.75 2H13l-1.5 1.1.6 1.9L10.5 11l-1.6 1 .6-1.9L8 9h1.75z" fill="currentColor" strokeWidth="0" />
    </svg>
  );
}

function SkillBadge({ label, href, icon }: { label: string; href: string; icon?: string | ReactNode }) {
  const iconContent =
    typeof icon === "string" ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={icon.startsWith("http") ? icon : `https://cdn.simpleicons.org/${icon}`}
        alt=""
        height={16}
        loading="lazy"
        decoding="async"
        className="h-4 w-auto max-w-8"
      />
    ) : (
      icon
    );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors duration-200 border-black/40 text-stone-800 hover:border-[brown] hover:text-[brown]"
    >
      {iconContent && (
        <span aria-hidden="true" className="flex shrink-0 items-center [&>svg]:h-4 [&>svg]:w-4">
          {iconContent}
        </span>
      )}
      {label}
    </a>
  );
}

type Certification = {
  name: string;
  issuer: string;
  issued: string;
  logo: string;
  credentialHref: string;
  aboutHref: string;
};

const certifications: Certification[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "Jan 2026",
    logo: devicon("amazonwebservices"),
    credentialHref: "https://www.credly.com/badges/2660a2e7-9222-46c3-8947-e301e4d95b18/public_url",
    aboutHref: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
  },
  {
    name: "The Complete Web Development Bootcamp",
    issuer: "Udemy",
    issued: "Jul 2025",
    logo: "https://cdn.simpleicons.org/udemy",
    credentialHref: "https://www.udemy.com/certificate/UC-2bc5b133-607e-4fe5-af1c-032881ef86ca/",
    aboutHref: "https://www.udemy.com/course/the-complete-web-development-bootcamp/",
  },
];

function CertBadge({ logo }: { logo: string }) {
  return (
    <div aria-hidden="true" className="relative h-[72px] w-[64px] shrink-0">
      <svg viewBox="0 0 64 72" className="absolute inset-0 h-full w-full drop-shadow-[2px_2px_2px_rgba(0,0,0,0.35)]">
        <polygon points="32,2 61,18.5 61,53.5 32,70 3,53.5 3,18.5" fill="#fbf7f0" stroke="black" strokeWidth="2" />
        <polygon points="32,8 56,21.5 56,50.5 32,64 8,50.5 8,21.5" fill="none" stroke="rgb(0 0 0 / 0.25)" strokeWidth="1" strokeDasharray="3 2" />
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute left-1/2 top-1/2 h-6 w-auto max-w-9 -translate-x-1/2 -translate-y-1/2 brightness-0"
      />
    </div>
  );
}

function CertificationCard({ cert }: { cert: Certification }) {
  return (
    <div className="textured-card flex h-full items-stretch gap-5 rounded-[20px] border border-black p-5 card-shadow card-shadow-hover">
      <div className="flex shrink-0 items-center">
        <CertBadge logo={cert.logo} />
      </div>
      <div className="flex min-w-0 flex-col">
        <p className="text-xs text-stone-700">
          {cert.issuer}
          <span className="font-mono"> · {cert.issued}</span>
        </p>
        <h4 className="mt-1 font-semibold text-black leading-snug">{cert.name}</h4>
        <div className="mt-auto flex flex-wrap items-center gap-4 pt-3 text-sm font-medium">
          <a
            href={cert.credentialHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[brown] hover:opacity-80 transition-opacity duration-200"
          >
            <MedalIcon />
            View credential
          </a>
          <a
            href={cert.aboutHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-stone-700 hover:text-[brown] transition-colors duration-200"
          >
            About
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="mx-auto max-w-6xl">
        <h2
          className="font-display italic font-normal mb-12 text-center"
          style={{
            fontSize: "clamp(2rem, 3vw, 2.75rem)",
            textShadow: "1px 1px 1px rgba(0,0,0,0.1)",
          }}
        >
          Skills
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ category, skills, wide }) => (
            <div
              key={category}
              className={`textured-card rounded-[20px] border border-black p-5 card-shadow card-shadow-hover${wide ? " lg:col-span-3" : ""}`}
            >
              <h3 className="font-display italic text-lg mb-4 text-stone-800">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map(({ label, href, icon }) => (
                  <SkillBadge key={label} label={label} href={href} icon={icon} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <h3 className="font-display italic text-center mt-16 mb-8" style={{ fontSize: "clamp(1.5rem, 2.2vw, 2rem)" }}>
          Certifications
        </h3>
        <div className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
          {certifications.map((cert) => (
            <CertificationCard key={cert.name} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
