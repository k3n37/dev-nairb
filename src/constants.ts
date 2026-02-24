import { 
  Cpu, 
  Server, 
  Layout, 
  ShieldCheck, 
  Database, 
  Brain, 
  Lock, 
  Link as LinkIcon, 
  Layers, 
  Zap, 
  Box, 
  Globe 
} from 'lucide-react';

export interface Project {
  title: string;
  description: string;
  tech: string[];
  repo?: string;
}

export type MasteryLevel = 'Foundational' | 'Advanced' | 'Production';

export interface Domain {
  id: string;
  title: string;
  icon: any;
  description: string;
  mastery: MasteryLevel;
  flagshipProject: Project;
  subprojects: Project[];
  concepts: string[];
  technologies: string[];
}

export const DOMAINS: Domain[] = [
  {
    id: 'cs',
    title: 'Computer Science',
    icon: Cpu,
    description: 'Theoretical foundations and low-level computational mechanics. Implementation of core primitives, memory management strategies, and algorithmic optimization.',
    mastery: 'Production',
    flagshipProject: {
      title: 'Custom Lisp Interpreter',
      description: 'A tree-walking interpreter with a custom mark-and-sweep garbage collector and lexical scoping implementation.',
      tech: ['C++', 'Assembly', 'GDB'],
      repo: 'https://github.com/devnairb/lisp-core'
    },
    subprojects: [
      { title: 'B-Tree Indexing', description: 'Disk-optimized indexing structure for high-concurrency environments.', tech: ['Rust'] },
      { title: 'Graph Theory Engine', description: 'Real-time pathfinding analysis for large-scale topological maps.', tech: ['TypeScript'] }
    ],
    concepts: ['Big O Analysis', 'Memory Allocation', 'Concurrency Primitives', 'Automata Theory'],
    technologies: ['C', 'C++', 'Rust', 'Assembly']
  },
  {
    id: 'backend',
    title: 'Backend Engineering',
    icon: Server,
    description: 'Architecting distributed systems with a focus on high availability, consistency models, and horizontal scalability across microservices.',
    mastery: 'Production',
    flagshipProject: {
      title: 'Distributed Event Bus',
      description: 'A high-throughput message broker supporting at-least-once delivery and partitioned horizontal scaling.',
      tech: ['Go', 'gRPC', 'Redis'],
      repo: 'https://github.com/devnairb/event-bus'
    },
    subprojects: [
      { title: 'Identity Provider', description: 'OIDC/OAuth2 provider with multi-tenant isolation and hardware-backed MFA.', tech: ['Node.js', 'PostgreSQL'] },
      { title: 'Adaptive Rate Limiter', description: 'Sliding window rate limiting with dynamic thresholding based on system load.', tech: ['Redis', 'Lua'] }
    ],
    concepts: ['Microservices', 'Event Sourcing', 'CAP Theorem', 'Caching Strategies'],
    technologies: ['Go', 'Node.js', 'Python', 'gRPC']
  },
  {
    id: 'frontend',
    title: 'Frontend Engineering',
    icon: Layout,
    description: 'Developing high-performance user interfaces with complex state management and architectural rigor. Bridging system telemetry to human intuition.',
    mastery: 'Advanced',
    flagshipProject: {
      title: 'Design System Engine',
      description: 'A headless UI library with automated accessibility orchestration and design token synchronization.',
      tech: ['React', 'TypeScript', 'Tailwind'],
      repo: 'https://github.com/devnairb/ui-engine'
    },
    subprojects: [
      { title: 'Telemetry Dashboard', description: 'Real-time cluster health visualization with sub-second latency.', tech: ['D3.js', 'WebSockets'] },
      { title: 'State Machine Library', description: 'Deterministic state management with zero-cost abstractions.', tech: ['TypeScript'] }
    ],
    concepts: ['Component Architecture', 'Web Vitals', 'Accessibility (A11y)', 'State Machines'],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS']
  },
  {
    id: 'devops',
    title: 'Infrastructure & DevOps',
    icon: ShieldCheck,
    description: 'Orchestrating the software lifecycle through Infrastructure as Code (IaC) and immutable deployment patterns.',
    mastery: 'Production',
    flagshipProject: {
      title: 'Multi-Cloud K8s Orchestrator',
      description: 'Terraform-driven deployment of hardened Kubernetes clusters with automated node rotation.',
      tech: ['Terraform', 'Kubernetes', 'Helm'],
      repo: 'https://github.com/devnairb/k8s-orchestrator'
    },
    subprojects: [
      { title: 'Hardened CI/CD', description: 'Reusable GitHub Actions with integrated OPA policy checks.', tech: ['YAML', 'Docker'] },
      { title: 'Observability Stack', description: 'Unified Prometheus, Grafana, and Loki monitoring for distributed systems.', tech: ['Prometheus', 'Grafana'] }
    ],
    concepts: ['GitOps', 'Immutable Infrastructure', 'Site Reliability', 'Containerization'],
    technologies: ['Terraform', 'Kubernetes', 'Docker', 'Ansible']
  },
  {
    id: 'data',
    title: 'Data Engineering',
    icon: Database,
    description: 'Building resilient data pipelines and warehouses for large-scale ingestion and transformation of structured and unstructured data.',
    mastery: 'Advanced',
    flagshipProject: {
      title: 'Real-time ETL Pipeline',
      description: 'Processing 10k+ events/sec using Kafka and Flink for real-time stream processing.',
      tech: ['Apache Kafka', 'Flink', 'PostgreSQL'],
      repo: 'https://github.com/devnairb/stream-etl'
    },
    subprojects: [
      { title: 'Data Lakehouse', description: 'Unified storage for structured and unstructured data using Delta Lake.', tech: ['Spark', 'Delta Lake'] },
      { title: 'Schema Registry', description: 'Automated schema evolution management for Protobuf/Avro.', tech: ['Confluent'] }
    ],
    concepts: ['Batch & Stream Processing', 'Data Modeling', 'Data Governance', 'Warehousing'],
    technologies: ['SQL', 'Spark', 'Kafka', 'Airflow']
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    icon: Brain,
    description: 'Integrating intelligent models into production systems with a focus on MLOps, inference latency, and model scalability.',
    mastery: 'Foundational',
    flagshipProject: {
      title: 'Anomaly Detection System',
      description: 'Unsupervised learning model for detecting network intrusions in real-time telemetry.',
      tech: ['PyTorch', 'Scikit-learn', 'FastAPI'],
      repo: 'https://github.com/devnairb/anomaly-detect'
    },
    subprojects: [
      { title: 'Recommendation Engine', description: 'Collaborative filtering for personalized content delivery.', tech: ['TensorFlow'] },
      { title: 'Inference API', description: 'Low-latency model serving with auto-scaling and GPU acceleration.', tech: ['Docker', 'Python'] }
    ],
    concepts: ['Neural Networks', 'Feature Engineering', 'Model Evaluation', 'MLOps'],
    technologies: ['Python', 'PyTorch', 'TensorFlow', 'Pandas']
  },
  {
    id: 'cyber',
    title: 'Cybersecurity',
    icon: Lock,
    description: 'Securing distributed systems through proactive threat modeling, zero-trust architecture, and robust cryptographic implementations.',
    mastery: 'Advanced',
    flagshipProject: {
      title: 'Zero-Trust Proxy',
      description: 'Identity-aware proxy for internal services with hardware-backed authentication (WebAuthn).',
      tech: ['Rust', 'WebAuthn', 'TLS'],
      repo: 'https://github.com/devnairb/zt-proxy'
    },
    subprojects: [
      { title: 'Vulnerability Scanner', description: 'Automated dependency and container image auditing in CI.', tech: ['Go', 'Trivy'] },
      { title: 'Secret Vault', description: 'Client-side encrypted secret management with HSM integration.', tech: ['AES-GCM', 'Vault'] }
    ],
    concepts: ['Cryptography', 'Identity Management', 'Network Security', 'Penetration Testing'],
    technologies: ['OpenSSL', 'Vault', 'OAuth2', 'Wireshark']
  },
  {
    id: 'blockchain',
    title: 'Blockchain',
    icon: LinkIcon,
    description: 'Developing decentralized protocols and smart contracts with a focus on security, gas optimization, and formal verification.',
    mastery: 'Foundational',
    flagshipProject: {
      title: 'DEX Aggregator',
      description: 'Smart contract suite for optimal trade routing across multiple liquidity pools.',
      tech: ['Solidity', 'Hardhat', 'Ethers.js'],
      repo: 'https://github.com/devnairb/dex-aggregator'
    },
    subprojects: [
      { title: 'NFT Marketplace', description: 'Gas-optimized ERC-721 implementation with royalty support.', tech: ['Solidity'] },
      { title: 'Governance DAO', description: 'On-chain voting and treasury management system.', tech: ['Tally', 'OpenZeppelin'] }
    ],
    concepts: ['Smart Contracts', 'Consensus Mechanisms', 'DeFi', 'Web3 Architecture'],
    technologies: ['Solidity', 'Ethereum', 'Hardhat', 'IPFS']
  },
  {
    id: 'arch',
    title: 'Systems Architecture',
    icon: Layers,
    description: 'Designing high-level structures of complex software systems, ensuring scalability, maintainability, and fault tolerance.',
    mastery: 'Production',
    flagshipProject: {
      title: 'Modular Monolith Framework',
      description: 'A framework for building scalable monoliths that can be easily split into microservices.',
      tech: ['TypeScript', 'Domain Driven Design'],
      repo: 'https://github.com/devnairb/arch-framework'
    },
    subprojects: [
      { title: 'Service Mesh Configurator', description: 'Automated Istio configuration for complex topologies.', tech: ['K8s', 'Go'] },
      { title: 'ADR System', description: 'Architecture Decision Records system for tracking and versioning architectural choices.', tech: ['Markdown', 'Git'] }
    ],
    concepts: ['DDD', 'Clean Architecture', 'Scalability Patterns', 'Fault Tolerance'],
    technologies: ['UML', 'C4 Model', 'LucidChart', 'Miro']
  },
  {
    id: 'perf',
    title: 'Performance Engineering',
    icon: Zap,
    description: 'Optimizing systems for maximum efficiency, minimum latency, and optimal resource utilization at the hardware-software boundary.',
    mastery: 'Advanced',
    flagshipProject: {
      title: 'HFT Matching Engine',
      description: 'Ultra-low latency order matching engine with sub-microsecond execution using kernel bypass.',
      tech: ['C++', 'Lock-free Queues', 'DPDK'],
      repo: 'https://github.com/devnairb/hft-engine'
    },
    subprojects: [
      { title: 'Query Optimizer', description: 'Custom PostgreSQL plugin to optimize specific join patterns.', tech: ['C', 'PostgreSQL'] },
      { title: 'Load Testing Suite', description: 'Distributed load generator capable of simulating millions of concurrent users.', tech: ['Rust', 'Tokio'] }
    ],
    concepts: ['Latency Profiling', 'Memory Locality', 'Garbage Collection Tuning', 'Benchmarking'],
    technologies: ['eBPF', 'Perf', 'Valgrind', 'JMeter']
  },
  {
    id: 'product',
    title: 'Product Engineering',
    icon: Box,
    description: 'Bridging technical excellence with business value to build products that are both architecturally sound and user-centric.',
    mastery: 'Advanced',
    flagshipProject: {
      title: 'SaaS Analytics Platform',
      description: 'End-to-end product from ideation to deployment, serving 50k+ monthly active users.',
      tech: ['Next.js', 'Stripe', 'PostgreSQL'],
      repo: 'https://github.com/devnairb/saas-platform'
    },
    subprojects: [
      { title: 'A/B Testing Framework', description: 'Server-side feature flagging and experiment tracking.', tech: ['Node.js', 'Statsig'] },
      { title: 'Feedback Loop', description: 'Automated system for gathering and prioritizing user requests.', tech: ['React', 'Slack API'] }
    ],
    concepts: ['User Centric Design', 'Product-Led Growth', 'Agile Methodology', 'Monetization'],
    technologies: ['Figma', 'Mixpanel', 'Linear', 'Stripe']
  },
  {
    id: 'platform',
    title: 'Systems Platform',
    icon: Globe,
    description: 'The unifying layer that integrates all engineering domains into a cohesive, self-service developer platform.',
    mastery: 'Production',
    flagshipProject: {
      title: 'Internal Developer Portal',
      description: 'A unified interface for managing infrastructure, deployments, and observability.',
      tech: ['Backstage', 'React', 'Kubernetes'],
      repo: 'https://github.com/devnairb/dev-portal'
    },
    subprojects: [
      { title: 'Service Catalog', description: 'Automated discovery and documentation of all internal services.', tech: ['Go', 'GraphQL'] },
      { title: 'Platform CLI', description: 'Unified command-line tool for developer workflows.', tech: ['Rust', 'Clap'] }
    ],
    concepts: ['Platform Engineering', 'Developer Experience (DevEx)', 'Self-Service', 'Standardization'],
    technologies: ['Backstage', 'Crossplane', 'ArgoCD', 'Terraform Cloud']
  }
];

export const METRICS = [
  { label: 'Engineering Domains', value: '12', description: 'Specialized areas of expertise' },
  { label: 'Flagship Systems', value: '12', description: 'End-to-end production architectures' },
  { label: 'Subprojects Built', value: '24+', description: 'Supporting components and tools' },
  { label: 'System Uptime', value: '99.99%', description: 'Average reliability of deployed systems' },
  { label: 'Security Audits', value: '15+', description: 'Comprehensive system reviews' }
];

export const PROGRESSION = [
  { stage: 'Foundations', description: 'Mastering algorithms, data structures, and the mathematical core of computation.' },
  { stage: 'Systems', description: 'Building distributed backends, performant frontends, and robust infrastructure.' },
  { stage: 'Optimization', description: 'Refining systems for extreme performance, security, and data efficiency.' },
  { stage: 'Architecture', description: 'Designing high-level structures and cross-domain integrations.' },
  { stage: 'Platform', description: 'Orchestrating the entire ecosystem into a unified engineering platform.' }
];
