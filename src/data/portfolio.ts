export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  focus: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  title: string;
  badge: string;
  summary: string;
  impact: string;
  stack: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export const portfolioProfile = {
  name: "Alexander Vance",
  mainRole: "Data Engineer",
  altRoles: ["Backend Engineer", "Game Developer"],
  shortBio: "I design high-throughput stream pipelines, lakehouses, and reliable data contracts that turn complex telemetry into clean, fast analytics.",
  email: "alexander.vance@example.com",
  phone: "+1 (555) 019-2834",
  whatsappUrl: "https://wa.me/15550192834",
  github: "https://github.com",
  githubHandle: "github.com/alexandervance",
  linkedin: "https://linkedin.com",
  linkedinHandle: "linkedin.com/in/alexandervance"
};

export const skillsGroups: SkillGroup[] = [
  {
    category: "Streaming & Pipelines",
    skills: ["Apache Spark", "Apache Kafka", "Apache Flink", "Airflow", "dbt"]
  },
  {
    category: "Lakehouse & Storage",
    skills: ["Apache Iceberg", "Delta Lake", "Snowflake", "ClickHouse", "PostgreSQL"]
  },
  {
    category: "Languages & DevOps",
    skills: ["Python", "SQL", "Docker", "Kubernetes", "Terraform", "AWS / GCP"]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    role: "Senior Data Engineer",
    company: "Aetheria Systems",
    period: "2023 — Present",
    highlights: [
      "Built Apache Iceberg lakehouse on AWS S3, cutting compute costs by $34k/month.",
      "Engineered real-time Kafka & Spark ingestion engine sustaining 85k events/sec with zero loss.",
      "Automated dbt quality test suites preventing schema drift across 40+ analytics models."
    ],
    stack: ["Iceberg", "PySpark", "Kafka", "dbt", "Airflow", "AWS S3"]
  },
  {
    role: "Data Platform Engineer",
    company: "Vanguard Mobility",
    period: "2021 — 2023",
    highlights: [
      "Reduced nightly batch processing window from 6 hours to 42 minutes using dbt incremental models.",
      "Orchestrated 120+ Airflow DAG dependencies with automatic backfills and anomaly alerts."
    ],
    stack: ["Snowflake", "dbt", "Airflow", "Python", "Docker"]
  },
  {
    role: "Associate Data Engineer",
    company: "Kestrel Analytics",
    period: "2019 — 2021",
    highlights: [
      "Standardized 20+ partner data feeds with async Python ingestion pipelines.",
      "Optimized PostgreSQL warehouse queries, reducing average latency by 35%."
    ],
    stack: ["Python", "PostgreSQL", "Redis", "BigQuery"]
  }
];

export const projectsData: ProjectItem[] = [
  {
    title: "AuraStream",
    badge: "Lakehouse Stream",
    summary: "Real-time IoT ingest engine streaming into ACID Iceberg tables with sub-second analytical availability.",
    impact: "120K msg/sec · 380ms latency · 44% storage saved",
    stack: ["Spark", "Iceberg", "Kafka", "AWS S3", "Trino"],
    githubUrl: "https://github.com"
  },
  {
    title: "ContractPulse",
    badge: "Data Contracts",
    summary: "Developer framework for declaring bidirectional schemas and auto-quarantining bad payloads.",
    impact: "100% drift caught · Zero message loss · <12ms check",
    stack: ["Python", "Pydantic", "Kafka", "PostgreSQL", "dbt"],
    githubUrl: "https://github.com"
  },
  {
    title: "NexusFlow",
    badge: "Orchestration",
    summary: "Low-footprint async task graph engine tailored for microservice materializations.",
    impact: "48MB memory footprint · 500+ concurrency",
    stack: ["Rust", "Python", "DuckDB", "Redis"],
    githubUrl: "https://github.com"
  },
  {
    title: "OmniMetrics",
    badge: "Modern Lake",
    summary: "Unified financial metric store modeled with dbt star-schemas and automated reconciliation tests.",
    impact: "8.4x query boost · 99.999% reconciliation",
    stack: ["Snowflake", "dbt", "Airflow", "Looker"],
    githubUrl: "https://github.com"
  }
];

export const educationData: EducationItem[] = [
  {
    degree: "B.S. in Computer Science",
    institution: "University of Illinois Urbana-Champaign",
    period: "2015 — 2019",
    focus: "Distributed Systems, High-Performance Databases · GPA 3.85"
  },
  {
    degree: "Cloud & Data Certifications",
    institution: "AWS · dbt Labs · Databricks",
    period: "Active Credentials",
    focus: "AWS Solutions Architect · dbt Certified · Spark Associate Developer"
  }
];
