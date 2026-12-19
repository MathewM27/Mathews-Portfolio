// Single source of truth for the projects showcase.
// Imported by the home section (ProjectShowcase) and the detail pages.

export type Tier = "flagship" | "distributed" | "fullstack"
/** live = in production / in use; completed = finished build or study with no public deployment */
export type ProjectStatus = "live" | "completed" | "in-development" | "planned"
/** Sub-categories within the Distributed Systems tier */
export type DistributedGroup = "go" | "backend" | "cloud"
/** Sub-categories within the Full-stack & Product tier */
export type FullstackGroup = "client" | "ai" | "ml" | "fullstack"

export interface ProjectStat {
  value: string
  label: string
}

export interface GalleryShot {
  src: string
  caption: string
  /** Intrinsic dimensions of the processed image, used for layout aspect ratio */
  w: number
  h: number
  /** True when the screenshot already includes a device frame (phone / laptop mockup) */
  framed: boolean
}

export interface ProjectGallery {
  label: string
  kind: "desktop" | "mobile"
  shots: GalleryShot[]
}

export interface Project {
  slug: string
  tier: Tier
  /** Sub-category within the Distributed Systems tier */
  group?: DistributedGroup
  /** Sub-category within the Full-stack & Product tier */
  fullstackGroup?: FullstackGroup
  name: string
  tagline: string
  /** Client industry, shown on client work cards, e.g. "Real estate" */
  industry?: string
  /** Where the client / project is based, e.g. "Dubai, UAE" */
  location?: string
  /** Human-readable timeframe, e.g. "Sep 2026 – Present" */
  period?: string
  /** Short label chips, e.g. ["Backend", "IoT", "Go"] */
  badges?: string[]
  /** One-liner used on the showcase cards */
  summary: string
  /** Paragraphs used on the detail page */
  description: string[]
  stack: string[]
  stats?: ProjectStat[]
  /** "What it demonstrates" engineering bullets */
  demonstrates?: string[]
  /** Data-flow description rendered as a styled diagram */
  architecture?: string
  /** Path to a static architecture diagram image (SVG/PNG) shown in the case-study hero */
  architectureImage?: string
  status: ProjectStatus
  github?: string
  live?: string
  /** Not publicly accessible (login-only or not launched): shows a "Private" note instead of a link */
  isPrivate?: boolean
  images: string[]
  /** Grouped product screenshots rendered on the case-study page */
  gallery?: ProjectGallery[]
  /** Which mobile shot to pair with the laptop in the device mockup (defaults to the first) */
  showcaseMobile?: string
}

const GITHUB = "https://github.com/MathewM27"

export const projects: Project[] = [
  // ── Tier 1 — Flagship System ──────────────────────────────────────────────
  {
    slug: "alebus",
    tier: "flagship",
    name: "Alebus",
    tagline: "Real-time public transport intelligence platform",
    location: "Port Louis, Mauritius",
    period: "Apr 2025 – May 2026",
    badges: ["Full-Stack", "Go", "IoT"],
    summary:
      "Full-stack real-time public transport platform — Go event-driven backend, React Native commuter app, and Next.js operator dashboard, with GPS telemetry fanned out to users in under a second.",
    description: [
      "Alebus turns raw GPS telemetry from transit vehicles into live, actionable intelligence. Location data streams from on-vehicle GPS devices into an EMQX MQTT broker, is processed by a Go backend, and is fanned out through Redis Pub/Sub and WebSocket to a React Native commuter app and a Next.js operator dashboard.",
      "The system is built with Domain-Driven Design across five bounded contexts and ships as seven independently runnable Go binaries, with a full observability stack wired in from day one.",
    ],
    architecture:
      "GPS devices → EMQX → Go backend → Redis Pub/Sub → WebSocket → Commuter app + Operator dashboard",
    stack: [
      "Go",
      "PostgreSQL",
      "Redis",
      "MQTT / EMQX",
      "WebSocket",
      "Docker",
      "Prometheus",
      "Grafana",
      "React Native",
      "Next.js",
    ],
    stats: [
      { value: "760ms", label: "Median end-to-end latency" },
      { value: "10,000", label: "Concurrent WebSocket connections (tested)" },
      { value: "5", label: "DDD bounded contexts" },
      { value: "7", label: "Runnable Go binaries" },
    ],
    demonstrates: [
      "~760ms median end-to-end latency",
      "10,000 concurrent WebSocket connections",
      "Domain-Driven Design across 5 bounded contexts",
      "7 independently runnable Go binaries",
      "Full observability stack (Prometheus + Grafana)",
    ],
    architectureImage: "/alebus_system_architecture.svg",
    showcaseMobile: "/alebus/journey-tracking.png",
    status: "in-development",
    github: "https://github.com/MathewM27/alebus-public",
    images: [],
    gallery: [
      {
        label: "Operator dashboard",
        kind: "desktop",
        shots: [
          {
            src: "/alebus/dashboard-overview.png",
            caption: "Live fleet map",
            w: 1526,
            h: 1018,
            framed: true,
          },
          {
            src: "/alebus/dashboard-fleet.png",
            caption: "Route monitoring",
            w: 1445,
            h: 964,
            framed: true,
          },
          {
            src: "/alebus/dashboard-routes.png",
            caption: "Route & stop registry",
            w: 1869,
            h: 835,
            framed: false,
          },
          {
            src: "/alebus/dashboard-drivers.png",
            caption: "Operational events",
            w: 1526,
            h: 1018,
            framed: true,
          },
        ],
      },
      {
        label: "Commuter app",
        kind: "mobile",
        shots: [
          { src: "/alebus/sign-in.png", caption: "Sign in", w: 925, h: 1825, framed: true },
          { src: "/alebus/home.png", caption: "Home", w: 925, h: 1825, framed: true },
          {
            src: "/alebus/home-search.png",
            caption: "Find your bus",
            w: 925,
            h: 1825,
            framed: true,
          },
          {
            src: "/alebus/journey-tracking.png",
            caption: "Live journey tracking",
            w: 925,
            h: 1825,
            framed: true,
          },
          { src: "/alebus/app-profile.png", caption: "Account", w: 925, h: 1825, framed: true },
        ],
      },
    ],
  },

  // ── Tier 2 — Distributed Systems Engineering ──────────────────────────────
  // Go Foundations
  {
    slug: "go-concurrency-patterns",
    tier: "distributed",
    group: "go",
    name: "Go Concurrency Patterns",
    tagline: "Reference implementations of core Go concurrency primitives",
    summary: "Reference implementations of core Go concurrency primitives.",
    description: [
      "A reference library of production-grade Go concurrency primitives — each implemented, tested, and documented as a standalone, runnable pattern.",
    ],
    demonstrates: ["Worker pools", "Pipeline pattern", "Circuit breaker", "Rate limiter"],
    stack: ["Go"],
    status: "in-development",
    github: GITHUB,
    images: [],
  },
  {
    slug: "go-http-server",
    tier: "distributed",
    group: "go",
    name: "Go HTTP Server from Scratch",
    tagline: "TCP-level HTTP/1.1 server with routing, middleware and keep-alive",
    summary: "TCP-level HTTP/1.1 server built from scratch with routing, middleware, and keep-alive.",
    description: [
      "An HTTP/1.1 server written from raw TCP sockets — manual request parsing, a trie-based router, middleware chaining, and persistent connection support, built to understand what net/http abstracts away.",
    ],
    demonstrates: ["TCP socket handling", "HTTP/1.1 parsing", "Trie routing", "Middleware chaining"],
    stack: ["Go"],
    status: "in-development",
    github: GITHUB,
    images: [],
  },
  {
    slug: "in-memory-kv-store",
    tier: "distributed",
    group: "go",
    name: "In-memory Key-Value Store",
    tagline: "Redis-inspired KV store with TTL, LRU eviction and a RESP protocol server",
    summary: "Redis-inspired in-memory KV store with TTL eviction, LRU cache, and a RESP server.",
    description: [
      "A Redis-inspired key-value store built in Go — supporting TTL expiry, LRU eviction under memory pressure, and a RESP protocol TCP server so any Redis client can connect to it.",
    ],
    demonstrates: ["LRU eviction", "TTL expiry", "RESP protocol", "Concurrent map access"],
    stack: ["Go"],
    status: "in-development",
    github: GITHUB,
    images: [],
  },
  {
    slug: "connection-pool",
    tier: "distributed",
    group: "go",
    name: "Connection Pool Implementation",
    tagline: "Generic connection pool with health checks, max-idle and acquire timeout",
    summary: "Generic connection pool with health-checks, max-idle management, and acquire timeouts.",
    description: [
      "A generic, goroutine-safe connection pool implementing acquire/release with configurable max-idle, connection health checks, and timeout-aware acquisition — the foundation underneath every database driver.",
    ],
    demonstrates: ["Pool lifecycle", "Health checks", "Backpressure", "Context cancellation"],
    stack: ["Go"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "go-load-tester",
    tier: "distributed",
    group: "go",
    name: "Go Load Tester",
    tagline: "Configurable HTTP load tester with percentile latency reporting",
    summary: "Configurable HTTP load tester producing p50/p95/p99 latency histograms.",
    description: [
      "A CLI load-testing tool that hammers HTTP endpoints with configurable concurrency and rate, then produces percentile latency histograms and error-rate summaries — used to benchmark the other projects in this series.",
    ],
    demonstrates: ["Goroutine worker pool", "HDR histogram", "Rate limiting", "CLI design"],
    stack: ["Go"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "event-bus",
    tier: "distributed",
    group: "go",
    name: "Event Bus",
    tagline: "In-process pub/sub event bus with typed topics and fan-out delivery",
    summary: "In-process pub/sub event bus with typed topics and guaranteed fan-out delivery.",
    description: [
      "An in-process event bus with typed topic subscriptions, fan-out delivery to multiple subscribers, and backpressure handling — the synchronous counterpart to the Kafka pipeline.",
    ],
    demonstrates: ["Pub/sub pattern", "Fan-out delivery", "Typed channels", "Backpressure"],
    stack: ["Go"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "write-ahead-log",
    tier: "distributed",
    group: "go",
    name: "Write-ahead Log",
    tagline: "Durable WAL with segment rotation, crash recovery and fsync guarantees",
    summary: "Durable WAL with segment rotation, crash recovery, and configurable fsync guarantees.",
    description: [
      "A write-ahead log that guarantees durability through segment-based rotation, CRC checksumming, and fsync — the same primitive that powers database engines and Kafka's log storage.",
    ],
    demonstrates: ["Durability guarantees", "Segment rotation", "Crash recovery", "CRC checksums"],
    stack: ["Go"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "distributed-rate-limiter",
    tier: "distributed",
    group: "go",
    name: "Distributed Rate Limiter",
    tagline: "Token-bucket and sliding-window rate limiting over Redis",
    summary: "Token-bucket and sliding-window rate limiting coordinated over Redis.",
    description: [
      "A distributed rate limiter implementing both token-bucket and sliding-window algorithms, using Redis atomic Lua scripts to coordinate limits across multiple service instances.",
    ],
    demonstrates: ["Token bucket", "Sliding window", "Redis Lua scripts", "Distributed coordination"],
    stack: ["Go", "Redis"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "lock-free-queue",
    tier: "distributed",
    group: "go",
    name: "Lock-free Queue",
    tagline: "Michael-Scott lock-free queue using atomic CAS operations",
    summary: "Michael-Scott lock-free MPMC queue implemented with atomic compare-and-swap.",
    description: [
      "A multi-producer, multi-consumer lock-free queue based on the Michael-Scott algorithm, using Go's sync/atomic for compare-and-swap — demonstrating how to eliminate mutex contention on hot data paths.",
    ],
    demonstrates: ["CAS operations", "ABA problem", "Memory ordering", "Lock-free algorithms"],
    stack: ["Go"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "raft-consensus",
    tier: "distributed",
    group: "go",
    name: "Raft Consensus",
    tagline: "Leader election and replicated log via the Raft consensus algorithm",
    summary: "Leader election and replicated log via the Raft consensus algorithm — the Go Foundations capstone.",
    description: [
      "A from-scratch Raft implementation covering leader election, log replication, and log compaction via snapshotting — the capstone of the Go Foundations series, demonstrating consensus in distributed systems.",
    ],
    demonstrates: ["Leader election", "Log replication", "Snapshotting", "Split-brain prevention"],
    stack: ["Go"],
    status: "planned",
    github: GITHUB,
    images: [],
  },

  // Backend Systems
  {
    slug: "distributed-task-queue",
    tier: "distributed",
    group: "backend",
    name: "Distributed Task Queue",
    tagline: "Postgres-backed job queue with retries, dead-letter handling and a worker pool",
    summary:
      "Postgres-backed job queue with SKIP LOCKED, retry, dead-letter handling and a worker pool.",
    description: [
      "A durable job queue built on PostgreSQL, using SELECT … FOR UPDATE SKIP LOCKED for safe concurrent dequeue, with retry policies, a dead-letter queue, and a worker pool that shuts down gracefully.",
    ],
    demonstrates: ["At-least-once delivery", "Fault tolerance", "Graceful shutdown", "Backpressure"],
    stack: ["Go", "PostgreSQL"],
    status: "in-development",
    github: GITHUB,
    images: [],
  },
  {
    slug: "kafka-event-pipeline",
    tier: "distributed",
    group: "backend",
    name: "Kafka Event Pipeline",
    tagline: "Multi-consumer event streaming system with schema registry and DLQ",
    summary: "Multi-consumer event streaming system with a schema registry and dead-letter queue.",
    description: [
      "An event streaming pipeline built on Kafka with multiple consumer groups, a schema registry for safe contract evolution, and a dead-letter queue for poison messages — instrumented for consumer lag monitoring.",
    ],
    demonstrates: [
      "Consumer group offsets",
      "Schema evolution",
      "At-least-once delivery",
      "Consumer lag monitoring",
    ],
    stack: ["Go", "Kafka", "Protobuf"],
    status: "in-development",
    github: GITHUB,
    images: [],
  },
  {
    slug: "url-shortener",
    tier: "distributed",
    group: "backend",
    name: "URL Shortener",
    tagline: "High-throughput redirect service with caching and an analytics pipeline",
    summary: "High-throughput redirect service with caching, an analytics pipeline and rate limiting.",
    description: [
      "A high-throughput URL shortener focused on the redirect hot path — cache-aside reads from Redis, an asynchronous write pipeline for click analytics, and rate limiting to protect the service.",
    ],
    demonstrates: ["Cache-aside pattern", "Hot path optimisation", "Async write pipeline"],
    stack: ["Go", "Redis", "PostgreSQL"],
    status: "in-development",
    github: GITHUB,
    images: [],
  },
  {
    slug: "grpc-services",
    tier: "distributed",
    group: "backend",
    name: "gRPC Services",
    tagline: "Synchronous inter-service communication with streaming RPC",
    summary: "Synchronous inter-service communication with streaming RPC.",
    description: [
      "A set of gRPC services exploring synchronous inter-service communication — strongly-typed contracts, interceptor chains for cross-cutting concerns, and streaming RPC, with a clear look at the trade-offs against async messaging.",
    ],
    demonstrates: ["Strong contracts", "Interceptor chains", "Sync vs async trade-offs"],
    stack: ["Go", "gRPC", "Protobuf"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "timeseries-ingestion",
    tier: "distributed",
    group: "backend",
    name: "Time-series Ingestion Service",
    tagline: "High-throughput metric ingestion with batching and TimescaleDB storage",
    summary: "High-throughput metric ingestion pipeline with batching, compression and TimescaleDB.",
    description: [
      "A time-series ingestion service that accepts high-frequency metric writes, batches and compresses them, and stores them in TimescaleDB hypertables — with continuous aggregates for efficient query rollups.",
    ],
    demonstrates: ["Batched writes", "Hypertables", "Continuous aggregates", "Compression"],
    stack: ["Go", "TimescaleDB", "PostgreSQL"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "distributed-cache",
    tier: "distributed",
    group: "backend",
    name: "Distributed Cache",
    tagline: "Consistent-hashing cache cluster with node failover and replication",
    summary: "Consistent-hashing cache cluster with virtual nodes, replication, and failover.",
    description: [
      "A distributed cache built on consistent hashing with virtual nodes — distributing keys evenly across a cluster, replicating for fault tolerance, and re-balancing on node join/leave without a full reshuffle.",
    ],
    demonstrates: ["Consistent hashing", "Virtual nodes", "Replication", "Node failover"],
    stack: ["Go", "Redis"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "search-service",
    tier: "distributed",
    group: "backend",
    name: "Search Service",
    tagline: "Full-text search with an inverted index, ranking and fuzzy matching",
    summary: "Full-text search engine with an inverted index, TF-IDF ranking, and fuzzy matching.",
    description: [
      "A search service built around an in-memory inverted index — tokenising and stemming documents at index time, scoring results with TF-IDF, and supporting fuzzy prefix matching for typo tolerance.",
    ],
    demonstrates: ["Inverted index", "TF-IDF ranking", "Fuzzy matching", "Index compaction"],
    stack: ["Go", "PostgreSQL"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "api-gateway",
    tier: "distributed",
    group: "backend",
    name: "API Gateway",
    tagline: "Reverse proxy with routing, auth, rate limiting and circuit breaking",
    summary: "Reverse proxy API gateway with routing, JWT auth, rate limiting, and circuit breaking.",
    description: [
      "An API gateway that sits in front of backend services — routing by path, enforcing JWT authentication, applying per-client rate limits, and tripping a circuit breaker on downstream failures.",
    ],
    demonstrates: ["Reverse proxy", "JWT validation", "Circuit breaking", "Request aggregation"],
    stack: ["Go", "Redis"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "realtime-leaderboard",
    tier: "distributed",
    group: "backend",
    name: "Real-time Leaderboard",
    tagline: "Live ranked leaderboard using Redis sorted sets with WebSocket push",
    summary: "Live ranked leaderboard powered by Redis sorted sets with WebSocket push updates.",
    description: [
      "A real-time leaderboard service that accepts score events, maintains rankings in Redis sorted sets for O(log N) updates, and pushes live rank changes to connected clients over WebSocket.",
    ],
    demonstrates: ["Redis sorted sets", "O(log N) ranking", "WebSocket push", "Score aggregation"],
    stack: ["Go", "Redis", "WebSocket"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "stream-processing-engine",
    tier: "distributed",
    group: "backend",
    name: "Stream Processing Engine",
    tagline: "100k events/s stream processor with Kafka, windowing and TimescaleDB",
    summary: "100k events/second stream processor with Kafka, windowed aggregations, and full observability — the Backend Systems capstone.",
    description: [
      "The Backend Systems capstone — a stream processing engine consuming 100k events/second from Kafka, applying tumbling and sliding window aggregations, storing results in TimescaleDB, and exposing the full pipeline through OpenTelemetry instrumentation.",
    ],
    demonstrates: ["Windowed aggregations", "Exactly-once semantics", "Back-pressure", "OpenTelemetry"],
    stack: ["Go", "Kafka", "TimescaleDB", "Redis", "OpenTelemetry"],
    status: "planned",
    github: GITHUB,
    images: [],
  },

  // Cloud & Deployment
  {
    slug: "k8s-terraform-gcp",
    tier: "distributed",
    group: "cloud",
    name: "K8s + Terraform on GCP",
    tagline: "Full system deployed with Helm, KEDA autoscaling and IaC on GKE",
    summary: "Full system deployed with Helm, KEDA autoscaling and infrastructure-as-code on GKE.",
    description: [
      "A full system deployed to Google Kubernetes Engine — packaged with Helm, scaled by KEDA on event-driven metrics, and provisioned entirely through Terraform infrastructure-as-code in a GitOps workflow.",
    ],
    demonstrates: [
      "Container orchestration",
      "Event-driven autoscaling",
      "GitOps workflow",
      "Cloud-native infrastructure",
    ],
    stack: ["Kubernetes", "Helm", "Terraform", "GCP"],
    status: "in-development",
    github: GITHUB,
    images: [],
  },
  {
    slug: "docker-multistage-builds",
    tier: "distributed",
    group: "cloud",
    name: "Docker Multi-stage Build Optimisation",
    tagline: "Minimal production images with multi-stage builds, layer caching and scanning",
    summary: "Minimal Go production images via multi-stage builds, layer caching, and Trivy scanning.",
    description: [
      "A deep dive into Docker build optimisation — shrinking Go service images from 1GB+ to under 20MB using multi-stage builds, exploiting layer caching for fast CI rebuilds, and scanning for CVEs with Trivy.",
    ],
    demonstrates: ["Multi-stage builds", "Layer caching", "Image scanning", "Distroless base"],
    stack: ["Docker", "Go"],
    status: "in-development",
    github: GITHUB,
    images: [],
  },
  {
    slug: "github-actions-cicd",
    tier: "distributed",
    group: "cloud",
    name: "GitHub Actions CI/CD Pipeline",
    tagline: "Full CI/CD pipeline with testing, Docker build, and GKE deployment",
    summary: "Full CI/CD pipeline: test → build → push → deploy to GKE on every merge.",
    description: [
      "A complete GitHub Actions pipeline that runs tests, builds a Docker image, pushes to Artifact Registry, and rolls out to GKE — with environment-gated promotions and rollback on failed health checks.",
    ],
    demonstrates: ["Pipeline stages", "Environment gates", "Rollback", "Secret management"],
    stack: ["GitHub Actions", "Docker", "GCP", "Kubernetes"],
    status: "in-development",
    github: GITHUB,
    images: [],
  },
  {
    slug: "k8s-local-dev",
    tier: "distributed",
    group: "cloud",
    name: "Kubernetes Local Dev Cluster",
    tagline: "Production-like local cluster with kind, Skaffold and live reload",
    summary: "Production-like local Kubernetes cluster using kind, Skaffold, and live reload.",
    description: [
      "A local development environment that mirrors production — kind spins up a multi-node cluster, Skaffold watches source files and triggers incremental builds and deploys, and Telepresence enables local service intercepts.",
    ],
    demonstrates: ["kind cluster", "Skaffold live reload", "Local intercept", "Resource quotas"],
    stack: ["Kubernetes", "Docker", "Skaffold"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "helm-chart-library",
    tier: "distributed",
    group: "cloud",
    name: "Helm Chart Library",
    tagline: "Reusable Helm library chart for Go microservices with sane defaults",
    summary: "Reusable Helm library chart covering deployments, services, ingress, and HPA.",
    description: [
      "A Helm library chart that encodes the standard deployment pattern for Go microservices — Deployment, Service, Ingress, HPA, and PodDisruptionBudget all templated with sensible, overridable defaults.",
    ],
    demonstrates: ["Library charts", "Values hierarchy", "Template helpers", "Chart testing"],
    stack: ["Helm", "Kubernetes"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "observability-stack",
    tier: "distributed",
    group: "cloud",
    name: "Observability Stack Deployment",
    tagline: "Prometheus, Grafana, Loki and Tempo deployed on Kubernetes via Helm",
    summary: "Full observability stack — metrics, logs, and traces — deployed to Kubernetes.",
    description: [
      "A complete observability platform deployed on Kubernetes: Prometheus for metrics, Loki for logs, Tempo for traces, and Grafana as the unified frontend — all connected via OpenTelemetry collectors.",
    ],
    demonstrates: ["Metrics + logs + traces", "OpenTelemetry collector", "Grafana dashboards", "Alert rules"],
    stack: ["Prometheus", "Grafana", "Loki", "Tempo", "Kubernetes", "Helm"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "keda-autoscaling",
    tier: "distributed",
    group: "cloud",
    name: "KEDA Event-driven Autoscaling",
    tagline: "Scale Kubernetes workers from zero based on Kafka lag and queue depth",
    summary: "Scale Kubernetes workers from zero using KEDA driven by Kafka lag and queue depth.",
    description: [
      "Event-driven autoscaling with KEDA — worker Deployments that scale from zero based on Kafka consumer lag and task queue depth, demonstrating cost-efficient burst handling without over-provisioning.",
    ],
    demonstrates: ["Scale-to-zero", "Kafka scaler", "Custom metrics", "Burst handling"],
    stack: ["Kubernetes", "KEDA", "Kafka", "Helm"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "service-mesh-istio",
    tier: "distributed",
    group: "cloud",
    name: "Service Mesh with Istio",
    tagline: "mTLS, traffic shaping, canary deployments and distributed tracing via Istio",
    summary: "mTLS, traffic shaping, canary releases, and distributed tracing via Istio.",
    description: [
      "A service mesh layer using Istio — enforcing mTLS between services, shaping traffic for canary and blue/green deployments, and capturing distributed traces automatically via the Envoy sidecar.",
    ],
    demonstrates: ["mTLS", "Canary deployments", "Traffic shaping", "Distributed tracing"],
    stack: ["Kubernetes", "Istio", "Envoy"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "gitops-argocd",
    tier: "distributed",
    group: "cloud",
    name: "GitOps with ArgoCD",
    tagline: "Declarative continuous delivery with ArgoCD, app-of-apps and drift detection",
    summary: "Declarative CD with ArgoCD: app-of-apps pattern, sync policies, and drift detection.",
    description: [
      "A GitOps delivery setup using ArgoCD — the app-of-apps pattern manages multiple services from a single control repo, with automated sync, health checks, and drift detection alerting on out-of-band changes.",
    ],
    demonstrates: ["App-of-apps", "Sync policies", "Drift detection", "Progressive delivery"],
    stack: ["ArgoCD", "Kubernetes", "Helm", "GitHub Actions"],
    status: "planned",
    github: GITHUB,
    images: [],
  },
  {
    slug: "multi-region-active-active",
    tier: "distributed",
    group: "cloud",
    name: "Multi-region Active-Active",
    tagline: "Active-active deployment across two GCP regions with global load balancing",
    summary: "Active-active multi-region deployment on GCP with global load balancing — the Cloud capstone.",
    description: [
      "The Cloud & Deployment capstone — the stream processing engine deployed across two GCP regions in an active-active configuration, with Cloud Spanner for globally consistent state, global HTTPS load balancing, and automated failover.",
    ],
    demonstrates: ["Active-active replication", "Global load balancing", "Automated failover", "RTO < 30s"],
    stack: ["GCP", "Kubernetes", "Terraform", "Cloud Spanner"],
    status: "planned",
    github: GITHUB,
    images: [],
  },

  // ── Tier 3 — Full-stack & Product Work ────────────────────────────────────
  // Freelance & Contract Work
  {
    slug: "c-rentals",
    tier: "fullstack",
    fullstackGroup: "client",
    name: "C-Rentals",
    tagline: "Rent and water billing platform with M-Pesa payments",
    industry: "Real estate",
    location: "Kenya",
    period: "Oct 2026 – Present",
    badges: ["Full-Stack", "Go", "Payments", "AI"],
    summary:
      "Rent and water billing for a residential building — landlord, tenant and caretaker apps, M-Pesa payments and AI water-meter reading.",
    description: [
      "A rent and water billing platform for a residential building in Kenya, with separate apps for the landlord, tenants and caretaker. Live since 30 November 2026, with real M-Pesa payments processed end to end.",
      "M-Pesa (Daraja) STK Push and paybill payments are matched to the right tenant automatically, and a status-query job with back-off recovers failed callbacks so no payment is lost. The ledger uses integer-cent money, payment allocation, credits, late fees and void-and-reissue invoicing, tested with domain and concurrency tests on real Postgres.",
      "Claude vision reads water-meter photos: readings are approved automatically when the AI and the caretaker agree, and the rest go to human review.",
    ],
    stack: ["Go", "PostgreSQL", "Next.js PWA", "M-Pesa (Daraja)", "Claude vision", "Docker", "Caddy"],
    stats: [
      { value: "9", label: "Go modules" },
      { value: "77", label: "REST endpoints" },
      { value: "34", label: "Database migrations" },
      { value: "3", label: "Apps: landlord, tenant, caretaker" },
    ],
    demonstrates: [
      "M-Pesa STK Push and paybill reconciliation",
      "Integer-cent ledger with allocation and credits",
      "AI meter reading with human review",
      "Transactional outbox and job queue",
      "Nightly off-site backups with restore checks",
    ],
    status: "live",
    isPrivate: true,
    images: ["/c-rentals/01-landlord-dashboard.jpg"],
    // Screenshots use seeded demo data — no real tenant or landlord information
    gallery: [
      {
        label: "Landlord dashboard",
        kind: "desktop",
        shots: [
          { src: "/c-rentals/01-landlord-dashboard.jpg", caption: "Rent collected this cycle, arrears and what needs attention", w: 1600, h: 1000, framed: false },
          { src: "/c-rentals/02-tenants.jpg", caption: "Tenants by unit with rent, balance and move-in dates", w: 1600, h: 1000, framed: false },
          { src: "/c-rentals/03-water-readings.jpg", caption: "AI meter reading flags mismatches for landlord review", w: 1600, h: 1000, framed: false },
        ],
      },
      {
        label: "Tenant & caretaker apps",
        kind: "mobile",
        shots: [
          { src: "/c-rentals/m-01-tenant-home.jpg", caption: "Tenant home: balance, bills and pay with M-Pesa", w: 739, h: 1600, framed: false },
          { src: "/c-rentals/m-02-mpesa-pay.jpg", caption: "M-Pesa STK Push or paybill with per-bill account numbers", w: 739, h: 1600, framed: false },
          { src: "/c-rentals/m-03-caretaker-readings.jpg", caption: "Caretaker records meter readings with a photo", w: 739, h: 1600, framed: false },
        ],
      },
    ],
  },
  {
    slug: "matloob",
    tier: "fullstack",
    fullstackGroup: "client",
    name: "Matloob",
    tagline: "Telegram property lead bot for Dubai brokers",
    industry: "Real estate",
    location: "Dubai, UAE",
    period: "Sep 2026 – Present",
    badges: ["Python", "Bots", "Payments"],
    summary:
      "Telegram bot that watches 60 public property groups in Dubai and alerts brokers to rental and buying requests.",
    description: [
      "A Telegram bot for Dubai real-estate brokers. It watches 60 public property groups and alerts subscribers to rental and buying requests, with filters, a Telegram Mini App and support for 4 languages. Currently in pre-launch.",
      "Built as a 4-service async Python system on Postgres 16 with a SKIP LOCKED job queue. A rule-based filter reaches 95% recall on 200 labelled messages, with an optional Claude Haiku review step behind daily spend caps.",
      "Stripe subscriptions use signed webhooks and event de-duplication; Mini App login is HMAC-verified and rate limited. CI auto-deploys to a Docker Compose VPS, with a watchdog that alerts admins and nightly backups with restore tests.",
    ],
    stack: ["Python", "asyncio", "PostgreSQL", "Telethon", "Telegram Bot API", "Stripe", "Docker"],
    stats: [
      { value: "60", label: "Property groups monitored" },
      { value: "95%", label: "Filter recall (200 labelled messages)" },
      { value: "4", label: "Languages" },
      { value: "293", label: "Automated tests" },
    ],
    demonstrates: [
      "Async multi-service Python design",
      "SKIP LOCKED job queue on Postgres",
      "Stripe subscriptions with signed webhooks",
      "HMAC-verified Telegram Mini App login",
      "CI/CD with watchdog alerts and backups",
    ],
    status: "in-development",
    isPrivate: true,
    images: ["/matloob/01-mini-app-overview.jpg"],
    showcaseMobile: "/matloob/m-02-locations.jpg",
    gallery: [
      {
        label: "Mini App overview",
        kind: "desktop",
        shots: [
          { src: "/matloob/01-mini-app-overview.jpg", caption: "Alert settings, lead filters and subscription", w: 1600, h: 1000, framed: false },
        ],
      },
      {
        label: "Telegram Mini App & bot",
        kind: "mobile",
        shots: [
          { src: "/matloob/m-01-settings.jpg", caption: "Alert status, deal type and areas in one screen", w: 739, h: 1600, framed: false },
          { src: "/matloob/m-02-locations.jpg", caption: "Search and pick areas across Dubai", w: 739, h: 1600, framed: false },
          { src: "/matloob/m-03-lead-filters.jpg", caption: "Filter leads by size, budget and type", w: 739, h: 1600, framed: false },
          { src: "/matloob/m-04-plans.jpg", caption: "Monthly or yearly plan, by card or bank transfer", w: 739, h: 1600, framed: false },
          { src: "/matloob/m-05-transactions.jpg", caption: "Payment history with approval status", w: 739, h: 1600, framed: false },
          { src: "/matloob/m-06-bot-profile.jpg", caption: "The bot on Telegram", w: 736, h: 1600, framed: false },
          { src: "/matloob/m-07-lead-alerts.jpg", caption: "Lead alerts with one-tap message and group links", w: 736, h: 1600, framed: false },
        ],
      },
    ],
  },
  {
    slug: "aqms",
    tier: "fullstack",
    fullstackGroup: "client",
    name: "AQMS",
    tagline: "AI-assisted quotation and invoicing system for a workshop",
    industry: "Automotive",
    location: "Tamarin, Mauritius",
    period: "May 2026 – Jul 2026",
    badges: ["Full-Stack", "Go", "AI"],
    summary:
      "Replaced a workshop's spreadsheet estimating with a live system for estimates, invoices and appointments — AI drafts quotes in under a minute.",
    description: [
      "An automated quotation management system that replaced a workshop's spreadsheet estimating with a live system for estimates, invoices and appointments. In daily use, with 382 customers and 75 invoices in production.",
      "Claude Haiku drafts estimates from plain-text job descriptions, with nothing saved until a person confirms, and branded PDF quotes are emailed to customers. The owner reports quote time falling from 10–15 minutes to under 1 minute.",
      "A hexagonal Go (Gin) backend with 77 API routes, JWT auth, row-level security and rate limiting, covered by 141 Go tests and a CI pipeline that deploys to a Docker VPS. The 23-screen Next.js admin includes a KPI dashboard, invoicing and a calendar feed.",
    ],
    stack: ["Go (Gin)", "Next.js", "Supabase", "Claude API", "Docker", "GitHub Actions"],
    stats: [
      { value: "<1 min", label: "Quote time (from 10–15 min)" },
      { value: "382", label: "Customers in production" },
      { value: "77", label: "API routes" },
      { value: "141", label: "Go tests" },
    ],
    demonstrates: [
      "LLM drafting with human confirmation",
      "Hexagonal Go architecture",
      "JWT auth, row-level security, rate limiting",
      "Branded PDF generation and email",
      "CI/CD to a Docker VPS",
    ],
    status: "live",
    isPrivate: true,
    images: ["/aqms/01-dashboard.png"],
    // Screenshots use seeded demo data — no real client or customer information
    gallery: [
      {
        label: "Owner dashboard & AI quoting",
        kind: "desktop",
        shots: [
          { src: "/aqms/01-dashboard.png", caption: "Weekly KPIs, cash and admin to-dos", w: 2880, h: 1800, framed: false },
          { src: "/aqms/02-ai-estimate.png", caption: "AI drafts a quote from plain text", w: 2880, h: 1800, framed: false },
          { src: "/aqms/03-quote-pdf.png", caption: "Branded estimate PDF sent to customers", w: 2880, h: 1800, framed: false },
          { src: "/aqms/04-appointments-calendar.png", caption: "Workshop bookings calendar with blocked days", w: 2880, h: 1800, framed: false },
        ],
      },
      {
        label: "Mobile PWA",
        kind: "mobile",
        shots: [
          { src: "/aqms/m-01-dashboard.png", caption: "Owner dashboard on the phone", w: 1170, h: 2532, framed: false },
          { src: "/aqms/m-02-ai-estimate.png", caption: "Quote a job by chat on mobile", w: 1170, h: 2532, framed: false },
          { src: "/aqms/m-03-appointments.png", caption: "Upcoming bookings with reminder actions", w: 1170, h: 2532, framed: false },
        ],
      },
    ],
  },
  {
    slug: "gelato-platform",
    tier: "fullstack",
    fullstackGroup: "client",
    name: "Gelato Platform",
    tagline: "Online ordering and admin system for a dessert shop",
    industry: "Food & hospitality",
    location: "Flic en Flac, Mauritius",
    period: "Jul 2026 – Present",
    badges: ["Full-Stack", "Payments"],
    summary:
      "Ordering system for a dessert shop — cake pre-orders, guest checkout, scheduled pickup or delivery, and a 22-screen admin.",
    description: [
      "An online ordering system for a dessert shop: cake pre-orders, take-home tubs, guest checkout, scheduled pickup or delivery, and Peach Payments (3-D Secure cards, Blink and MauCAS). Pre-launch, with all payment methods passing sandbox tests.",
      "The backend is designed around money safety — payment webhooks that are safe to receive twice, no preparation until an order is paid, refunds that need a second approver, and a transactional outbox that sends emails with retries.",
      "A 22-screen admin dashboard covers kitchen and counter queues, refunds, sales reports, staff permissions and two-step login, backed by a 31-table Postgres schema with row-level security.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Peach Payments", "Playwright"],
    stats: [
      { value: "22", label: "Admin screens" },
      { value: "31", label: "Postgres tables" },
      { value: "323", label: "Unit tests" },
      { value: "3", label: "Payment methods" },
    ],
    demonstrates: [
      "Idempotent payment webhooks",
      "Four-eyes refund approval",
      "Transactional outbox for email",
      "Row-level security on Postgres",
      "Playwright end-to-end tests in CI",
    ],
    status: "in-development",
    live: "https://gelato-platform.vercel.app/",
    images: ["/gelato-platform/01-storefront-home.png"],
    // Screenshots use seeded demo data — no real client or customer information
    gallery: [
      {
        label: "Customer storefront",
        kind: "desktop",
        shots: [
          { src: "/gelato-platform/01-storefront-home.png", caption: "Storefront homepage with ordering calls-to-action", w: 2880, h: 1800, framed: false },
          { src: "/gelato-platform/02-cake-preorder.png", caption: "Build and pre-order a gelato cake", w: 2880, h: 1800, framed: false },
        ],
      },
      {
        label: "Back office",
        kind: "desktop",
        shots: [
          { src: "/gelato-platform/03-counter-queue.png", caption: "Counter queue of orders ready to collect", w: 2880, h: 1800, framed: false },
          { src: "/gelato-platform/04-sales-report.png", caption: "Online sales report with daily revenue", w: 2880, h: 1800, framed: false },
        ],
      },
      {
        label: "Customer app",
        kind: "mobile",
        shots: [
          { src: "/gelato-platform/m-01-menu.png", caption: "Browse the menu on mobile", w: 1170, h: 2532, framed: false },
          { src: "/gelato-platform/m-02-checkout.png", caption: "Choose pickup and review order", w: 1170, h: 2532, framed: false },
          { src: "/gelato-platform/m-03-order-status.png", caption: "Live order status and pickup details", w: 1170, h: 2532, framed: false },
        ],
      },
    ],
  },
  {
    slug: "lifestyle-aviation",
    tier: "fullstack",
    fullstackGroup: "client",
    name: "Lifestyle Aviation",
    tagline: "Private jet charter website and staff dashboard",
    industry: "Aviation",
    location: "Nairobi, Kenya",
    period: "Jan 2024 – Sep 2026",
    badges: ["Full-Stack", "Next.js"],
    summary:
      "39-page private jet charter website with a 3-step quote form and an 18-screen staff dashboard for handling real booking requests.",
    description: [
      "A charter website for a private jet company with 39 pages, including a 3-step quote form, fleet and route pages and a journal. The company uses it to receive and handle real charter booking requests.",
      "Built on a Supabase Postgres schema of 21 tables with 44 row-level security policies, and server actions that re-check staff access. An 18-screen staff dashboard handles lead workflows and email logs, and lead capture is protected with Turnstile, honeypot checks and rate limits so no lead or failed email goes unseen.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Resend", "Turnstile"],
    stats: [
      { value: "39", label: "Public pages" },
      { value: "21", label: "Postgres tables" },
      { value: "44", label: "Row-level security policies" },
      { value: "18", label: "Staff dashboard screens" },
    ],
    status: "live",
    live: "https://www.lifestyleaviationjet.com/",
    images: ["/lifestyle-aviation/01-home.png"],
    // Screenshots use seeded demo data — no real client or customer information
    gallery: [
      {
        label: "Public website",
        kind: "desktop",
        shots: [
          { src: "/lifestyle-aviation/01-home.png", caption: "Homepage with charter trip search", w: 2880, h: 1800, framed: false },
          { src: "/lifestyle-aviation/02-quote-form.png", caption: "Quote request with live aircraft preview", w: 2880, h: 1800, framed: false },
        ],
      },
      {
        label: "Staff dashboard",
        kind: "desktop",
        shots: [
          { src: "/lifestyle-aviation/03-staff-dashboard.png", caption: "Lead volumes and quote pipeline overview", w: 2880, h: 1800, framed: false },
          { src: "/lifestyle-aviation/04-quote-requests.png", caption: "Searchable list of charter quote requests", w: 2880, h: 1800, framed: false },
        ],
      },
      {
        label: "Mobile website",
        kind: "mobile",
        shots: [
          { src: "/lifestyle-aviation/m-01-quote-form.png", caption: "Step one of the quote form", w: 1170, h: 2532, framed: false },
          { src: "/lifestyle-aviation/m-02-fleet.png", caption: "Browse the fleet by aircraft type", w: 1170, h: 2532, framed: false },
          { src: "/lifestyle-aviation/m-03-aircraft.png", caption: "Aircraft photos and key specifications", w: 1170, h: 2532, framed: false },
        ],
      },
    ],
  },
  {
    slug: "lakazhub",
    tier: "fullstack",
    fullstackGroup: "fullstack",
    name: "LakazHub",
    tagline: "Two-sided property rental marketplace",
    summary: "Fullstack rental marketplace connecting property owners and tenants.",
    description: [
      "A two-sided rental marketplace where property owners list spaces and tenants browse and book — covering listings, search, and booking flows end to end.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    status: "live",
    live: "https://lakazhub.com/",
    images: ["/Lakaz.png"],
  },
  {
    slug: "onboardai",
    tier: "fullstack",
    fullstackGroup: "ai",
    name: "OnboardAI",
    tagline: "AI-powered employee onboarding assistant",
    summary: "AI assistant that streamlines employee onboarding via a RAG pipeline.",
    description: [
      "An AI assistant that streamlines employee onboarding — answering questions over company policies and documents using a retrieval-augmented generation (RAG) pipeline.",
    ],
    stack: ["Python", "LangChain", "OpenAI", "Next.js"],
    status: "live",
    live: "https://onboard-zeta-red.vercel.app/",
    images: ["/Onboard.png"],
  },
  {
    slug: "postforge",
    tier: "fullstack",
    fullstackGroup: "ai",
    name: "PostForge",
    tagline: "AI-powered content generator",
    summary: "AI-powered content creator that turns rough ideas into ready-to-publish posts.",
    description: [
      "An AI content tool that takes a rough idea and generates ready-to-publish posts, helping creators move from concept to content quickly.",
    ],
    stack: ["Python", "Next.js", "OpenAI"],
    status: "in-development",
    live: "https://v0-postforge-design.vercel.app/",
    images: ["/postforge.png"],
  },
  {
    slug: "rezy-ai",
    tier: "fullstack",
    fullstackGroup: "ai",
    name: "Rezy AI",
    tagline: "AI resume analyzer",
    summary: "AI resume analyzer that surfaces strengths, gaps, and job-fit signals.",
    description: [
      "An AI tool that analyzes resumes — surfacing strengths, gaps, and job-fit signals to help candidates sharpen their applications.",
    ],
    stack: ["Python", "Next.js", "OpenAI", "LangChain"],
    status: "in-development",
    live: "https://rezy-nine.vercel.app/",
    images: ["/Rezy.png"],
  },
  {
    slug: "object-classification",
    tier: "fullstack",
    fullstackGroup: "ml",
    name: "Object Classification",
    tagline: "Computer vision classifier comparing CNN, MobileNetV2 and YOLOv8",
    period: "Oct 2025 – Nov 2025",
    badges: ["Computer Vision", "ML"],
    summary:
      "8-class image classifier with a Streamlit app for upload or webcam input — transfer learning reached 96.5% accuracy.",
    description: [
      "An image classifier for 8 everyday objects (laptop, monitor, keyboard, mouse, notebook, pen, mug and bottle), built for an AI in Robotics module, with a Streamlit app for image upload or live webcam input.",
      "A baseline CNN (84%), a transfer-learning model on frozen MobileNetV2 (96.5%) and a YOLOv8 classifier (96.3%) were trained and compared on held-out evaluation data. The pipeline includes data augmentation, confusion matrices and model comparison, plus letterbox resizing, CLAHE enhancement and optional test-time augmentation for webcam input.",
    ],
    stack: ["Python", "TensorFlow/Keras", "YOLOv8", "MobileNetV2", "Streamlit"],
    stats: [
      { value: "8", label: "Object classes" },
      { value: "84%", label: "Baseline CNN" },
      { value: "96.5%", label: "MobileNetV2 transfer learning" },
      { value: "96.3%", label: "YOLOv8 classifier" },
    ],
    status: "completed",
    images: [],
  },
  {
    slug: "data-science-ml",
    tier: "fullstack",
    fullstackGroup: "ml",
    name: "Data Science & ML Projects",
    tagline: "Churn, pricing, forecasting, recommenders and sentiment analysis",
    period: "Jan 2025",
    badges: ["Data Science", "ML"],
    summary:
      "Predictive models for churn (90% accuracy with XGBoost), house prices and stock forecasts, plus recommender and sentiment studies.",
    description: [
      "A set of predictive modelling projects: customer churn with XGBoost (90% accuracy), house prices (five models compared, gradient boosting best) and 30-day Apple stock forecasts with LSTM and ARIMA.",
      "Also compared KNN, TF-IDF and BERT recommenders on Netflix data, and ran ChatGPT customer sentiment analysis with NLTK, VADER and logistic regression, with results presented in Tableau.",
      "Models were chosen by comparing them on the same data and explaining the result — for example ARIMA over LSTM for the time series, and TF-IDF over BERT when data is limited.",
    ],
    stack: ["Python", "XGBoost", "LSTM", "ARIMA", "BERT", "NLTK", "Tableau"],
    stats: [
      { value: "90%", label: "Churn model accuracy (XGBoost)" },
      { value: "5", label: "House-price models compared" },
      { value: "30-day", label: "Stock forecast horizon" },
      { value: "3", label: "Recommenders compared" },
    ],
    status: "completed",
    images: [],
  },
  {
    slug: "travel-agency",
    tier: "fullstack",
    fullstackGroup: "fullstack",
    name: "Travel Agency",
    tagline: "Travel booking and management system",
    summary: "Travel agency platform covering trip booking and back-office management.",
    description: [
      "A travel agency platform handling trip booking and back-office management — from browsing packages to managing reservations.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    status: "completed",
    images: ["/Travel.png"],
  },
]

/** Highlighted "currently building" entry shown at the end of Tier 2. */
export const currentlyBuilding = {
  name: "Real-time Analytics Pipeline",
  description:
    "100k events/second stream processing with Kafka, Redis sorted sets, TimescaleDB, and full OpenTelemetry observability.",
  github: GITHUB,
}

export const tierMeta: Record<Tier, { label: string; heading: string; sub: string }> = {
  flagship: {
    label: "Flagship System",
    heading: "Flagship System",
    sub: "One project, full depth — the system that best represents how I build.",
  },
  distributed: {
    label: "Distributed Systems",
    heading: "Distributed Systems Engineering",
    sub: "A series of progressively complex backend systems built to develop and demonstrate distributed engineering depth.",
  },
  fullstack: {
    label: "Full-stack & Product",
    heading: "Full-stack & Product Work",
    sub: "End-to-end product development across client work, marketplaces, and AI-powered tools.",
  },
}

/** Ordered sub-categories rendered as carousels inside the Distributed Systems tier. */
export const distributedGroups: { id: DistributedGroup; label: string; sub: string }[] = [
  {
    id: "go",
    label: "Go Foundations",
    sub: "Core Go language and concurrency expertise — runnable reference implementations.",
  },
  {
    id: "backend",
    label: "Backend Systems",
    sub: "Distributed backend services built on Kafka, Postgres, Redis and gRPC.",
  },
  {
    id: "cloud",
    label: "Cloud & Deployment",
    sub: "Systems packaged, deployed and operated on cloud-native infrastructure.",
  },
]

/** Ordered sub-categories rendered as carousels inside the Full-stack & Product tier. */
export const fullstackGroups: { id: FullstackGroup; label: string; sub: string }[] = [
  {
    id: "client",
    label: "Freelance & Contract Work",
    sub: "Real products built for clients in the UAE, Kenya and Mauritius — live, shipped, and in active use.",
  },
  {
    id: "ai",
    label: "AI-Integrated Applications",
    sub: "Full-stack tools powered by LLMs, RAG pipelines, and generative AI.",
  },
  {
    id: "ml",
    label: "Machine Learning & Data Science",
    sub: "Computer vision and predictive models — compared on the same data and explained.",
  },
  {
    id: "fullstack",
    label: "Full-stack Projects",
    sub: "End-to-end web platforms covering frontend, backend, and data layers.",
  },
]

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  completed: "Completed",
  "in-development": "In progress",
  planned: "Planned",
}

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

/**
 * Projects worth indexing: anything that exists (live or in progress).
 * "Planned" entries have no real repo or content yet, so they are kept out of
 * the sitemap and marked noindex to avoid thin pages.
 */
export function isIndexable(p: Project): boolean {
  return p.status !== "planned"
}

export function indexableProjects(): Project[] {
  return projects.filter(isIndexable)
}

/** Client work shown on the homepage — live systems first, then in-progress builds. */
export function clientProjects(): Project[] {
  const client = projects.filter((p) => p.fullstackGroup === "client")
  return [...client.filter((p) => p.status === "live"), ...client.filter((p) => p.status !== "live")]
}

/** Personal / study projects listed on /projects (everything full-stack that isn't client work). */
export function personalProjects(): Project[] {
  return projects.filter((p) => p.tier === "fullstack" && p.fullstackGroup !== "client")
}

/** Laptop + phone pair for the device mockup, when the project has both kinds of shot. */
export function showcaseShots(p: Project): { desktop: GalleryShot; mobile: GalleryShot } | null {
  const desktop = p.gallery?.find((g) => g.kind === "desktop")?.shots[0]
  const mobileShots = p.gallery?.find((g) => g.kind === "mobile")?.shots ?? []
  const mobile = mobileShots.find((s) => s.src === p.showcaseMobile) ?? mobileShots[0]
  return desktop && mobile ? { desktop, mobile } : null
}

/** Where a project's "back" link should point. */
export function projectHome(p: Project): { href: string; label: string } {
  return p.tier === "fullstack" && p.fullstackGroup !== "client"
    ? { href: "/projects", label: "Personal projects" }
    : { href: "/#projects", label: "Projects" }
}

export function projectsByTier(tier: Tier): Project[] {
  return projects.filter((p) => p.tier === tier)
}
