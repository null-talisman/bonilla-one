export type Job = {
  company: string;
  title: string;
  dates: string;
  summary: string;
  highlights: string[];
  accent: string;
};

export type Credential = {
  name: string;
  detail: string;
  dates: string;
};

export type Season = {
  years: string;
  record?: string;
  notes?: string;
};

export type CoachingRole = {
  team: string;
  role: string;
  years: string;
  summary: string;
  accent: string;
  seasons: Season[];
};

export type Project = {
  name: string;
  url: string;
  summary: string;
};

export const EMAIL = "tylerbonilla55@gmail.com";

export const LINKS = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/tyler-bonilla-862027142" },
  { label: "GitHub", url: "https://github.com/null-talisman" },
];

export const INTRO =
  "Welcome to my personal website. I bought this domain back in 2023 and built this website as a means to practice and improve my skills in web development, systems administration, and infrastructure. I have a passion for learning and improving my skills, and I'm always looking for new challenges and opportunities to grow in the tech space.\n\nI'm currently a Platform Engineer at Ketch Kloud, where I'm responsible for managing the internal developer platform, cloud infrastructure, performance, and security. I'm also the head coach for the Orchard Park High School JV Boys lacrosse team.";

export const SUMMARY =
  "Platform Engineer with experience building and supporting both on-premise and cloud-based infrastructure, from thousands of bare-metal RHEL hosts to multi-region AWS environments. Proficient in AWS and Terraform, with deep Kubernetes expertise: operating and upgrading EKS clusters, owning GitOps delivery with Flux, enforcing policy with Kyverno, and scaling the observability stack behind them. Known for building on-call and incident-management practices from scratch, automating remediation and security response, giving developers guardrailed self-service, and cutting infrastructure costs. Writes Go, Python, and shell for automation, and helps teams adopt AI tooling.";

export const JOBS: Job[] = [
  {
    company: "Ketch Kloud",
    title: "Platform Engineer",
    dates: "Jul ’22 – Present",
    summary: "I joined Ketch in the Summer of 2022 after the company's series A funding. I do whatever is asked me -- internal developer platform, infrastructure, CI/CD, observability, security, auditing, etc. I've learned a ton about Kubernetes, Terraform, GitOps, and a lot of other things in the process.",
    highlights: [
      "Architected and codified Ketch's AWS footprint with Terraform (Route 53, EC2, S3, RDS, IAM, KMS, VPC), making environments reproducible, auditable, and self-documenting.",
      "Operated multi-region EKS Kubernetes clusters — performed cluster upgrades and managed cluster and service access via Terraform. Leveraged Flux CI/CD for core infrastructure services and Ketch applications across all clusters, and rolled out KEDA for more granular auto-scaling.",
      "Drove GitOps adoption with Flux as primary owner: established cluster bootstrapping, migrated to the Flux Operator, implemented webhooks, tuned GOTK resources, and managed secrets with SOPS; built GitHub Actions CI for testing, linting, and builds.",
      "Automated on-call triage and remediation with Robusta, reducing remediation times by 50%. Later migrated to the Ketch SRE agent, leveraging AI to assist in alert investigation when prompted.",
      "Built guardrailed developer self-service with Kyverno policies and templated Helm patterns, letting teams deploy and manage their own alerts without violating security or reliability standards.",
      "Architected and scaled the observability platform (Prometheus, Thanos, Grafana, Loki, Tempo, Alertmanager); instrumented application code in Go with custom metrics, optimized label cardinality, and shipped self-service dashboards and alerting for engineers.",
      "Championed Ketch's incident-management practice and on-call culture from scratch — implemented paging (PagerDuty), led post-mortems, and served as incident manager for off-hours incidents.",
      "Re-architected ingress from per-service NLBs to Ingress-NGINX, then led the migration to Gateway API with zero downtime.",
      "Eliminated manual TLS certificate management by migrating to fully automated cert-manager, removing a recurring source of outages.",
      "Led a supply-chain security initiative spanning GitHub Actions pre-build scans and continuous container scanning, using AI to generate remediation PRs — reduced MTTR on high- and critical-severity vulnerabilities by 75%.",
      "Drove early AI adoption at Ketch — assisted in developing the Ketch Engineering plugin and its rules and skills, and provided mentorship to other employees on adoption.",
      "Identified cost opportunities across engineering platforms, reducing compute and network costs of the logging and metrics pipeline by over 30%.",
    ],
    accent: "#a63bd6",
  },
  {
    company: "Epic Systems",
    title: "DevOps Infrastructure Engineer",
    dates: "Mar ’21 – Jun ’22",
    summary: "Continued to improve my Linux knowledge and really cut my teeth on Kubernetes. Built out a maturing developer platform aimed at supporting Epic Hosting's core services.",
    highlights: [
      "Managed internal hosting platforms (GitLab, Artifactory, Puppet Enterprise) and administered Kubernetes clusters (Rancher, Flux, Helm), ensuring optimal performance and reliability.",
      "Enhanced internal microservices (Golang, Python) through code and performance optimizations, driving efficiency and scalability.",
      "Implemented Kubernetes cluster policy management (Kyverno) and enforced best practices to maintain security and compliance standards.",
      "Conducted administration and troubleshooting of production servers (RHEL 7, Ubuntu 20.04) and developed code deployment pipelines (GitLab CI/CD).",
      "Oversaw the management of the internal image registry (Docker, Artifactory), ensuring integrity and availability.",
    ],
    accent: "#c60c30",
  },
  {
    company: "Yahoo!",
    title: "Operations Engineer",
    dates: "Feb ’20 – Mar ’21",
    summary: "My first job in the tech industry. I learned a ton about Linux, observability, and how to use Vim. I mainly triaged system-level alerts on (mostly) RHEL servers, primarily for Yahoo! Finance and Yahoo! Mail. I built some automation with Ansible and Python as well.",
    highlights: [
      "Monitored and troubleshot over 12,000 Red Hat Enterprise Linux 7 hosts for Verizon Media's web properties, ensuring high availability and performance.",
      "Developed automated tooling for Yahoo Mail properties using Python's Fabric library, significantly reducing alert closure time and enhancing operational efficiency.",
    ],
    accent: "#7b5cff",
  },
];

export const COACHING: CoachingRole[] = [
  {
    team: "Orchard Park High School",
    role: "Head Coach (JV)",
    years: "2024 – Present",
    summary: "Running the JV program: 22-9 across my first two seasons, including a 12-3 run in 2025–26.",
    accent: "#9b1b30",
    seasons: [
      { years: "2026–27" },
      { years: "2025–26", record: "12-3", notes: "This team had a really talented group of kids, including a couple very skilled middle schoolers. I had a much better time coaching clearing and riding this year. We only lost 3 games by a combined 6 goals." },
      {
        years: "2024–25",
        record: "10-6",
        notes: "This was my first year as a head coach. I learned a lot about coaching up the defensive side of the ball, as well as clearing and riding. We had a great group of kids and I'm proud of the progress we made.",
      },
    ],
  },
  {
    team: "DeForest High School",
    role: "Offensive Coordinator / Assistant Coach (Varsity, JV)",
    years: "2022 – 2024",
    summary: "Ran the offense for varsity and JV, helping turn a 1-12 team into a home playoff winner.",
    accent: "#7b3fd1",
    seasons: [
      {
        years: "2023–24",
        record: "7-10",
        notes: "Head coach left at the beginning of the season; eliminated in the first round of the state playoffs. Did a ton of film study on Hudl for the guys and changed the offense to better fit the talent on the team.",
      },
      {
        years: "2022–23",
        record: "8-11",
        notes: "7.59 G/GP, improved from the previous year's 1-12 record, hosted and won a home playoff game. This was my first year coaching high school lacrosse and I tried to implement a lot of the things I learned from my experience playing at Orchard Park.",
      },
    ],
  },
  {
    team: "Madison Ducks LC",
    role: "Assistant Coach (HS, 14U)",
    years: "2022 – 2024",
    summary: "Coached high school and 14U club teams in the Madison area. Traveled to a bunch of tournaments and got to coach a bunch of really great kids.",
    accent: "#2e9e4f",
    seasons: [],
  },
  {
    team: "University of Wisconsin Men's Club Lacrosse",
    role: "Volunteer Assistant Coach",
    years: "2022 – 2023",
    summary: "Volunteered on the staff of the Badgers' men's club lacrosse team. This was my first experience coaching lacrosse. I had a blast with all the guys at the University of Wisconsin, as well as with the other volunteer coaches. I learned a lot about coaching and lacrosse from them.",
    accent: "#c5050c",
    seasons: [],
  },
];

export const EDUCATION: Credential[] = [
  {
    name: "BS, Computer Science, Minor in Mathematics",
    detail: "The College at Brockport — State University of New York",
    dates: "Aug ’15 – May ’19",
  },
];

export const CERTIFICATIONS: Credential[] = [
  { name: "Certified Kubernetes Administrator", detail: "CNCF", dates: "Jul ’21 – Jul ’24" },
  { name: "CompTIA Security+", detail: "CompTIA", dates: "Sep ’19 – Sep ’22" },
];

export const PROJECTS: Project[] = [
  {
    name: "Buffalo Music Calendar",
    url: "https://www.buffalomusiccalendar.com",
    summary: "Upcoming live music across Buffalo venues, refreshed every morning from the venue sites.",
  },
];
