/**
 * Interview question banks for the Career Growth module: solution architect, engineering
 * management and behavioural questions. Each question lists what a strong answer covers, the
 * typical weak answer and a likely follow-up. Written for this app; the Vietnamese text lives in
 * src/i18n/vi/growthInterview.ts, keyed by these exact English strings.
 */
export type InterviewTrack = 'sa' | 'em' | 'behavioral';
export type InterviewLevel = 'junior' | 'mid' | 'senior';

export interface InterviewQuestion {
  /** Stable: practised marks are stored by id, so never renumber; append new questions. */
  id: string;
  track: InterviewTrack;
  topic: string;
  level: InterviewLevel;
  question: string;
  /** What a strong answer covers: 3 to 6 concrete points. */
  strong: string[];
  /** The typical weak answer or mistake. */
  pitfall: string;
  followUp?: string;
}

export const INTERVIEW_TRACKS: readonly InterviewTrack[] = ['sa', 'em', 'behavioral'];

export const TRACK_LABELS: Record<InterviewTrack, string> = {
  sa: 'Solution architect',
  em: 'Engineering management',
  behavioral: 'Behavioural',
};

export const TRACK_BLURBS: Record<InterviewTrack, string> = {
  sa: 'System design, trade-offs, data, resilience, security and how you communicate a design.',
  em: 'Hiring, feedback, delivery, stakeholders and running a healthy team.',
  behavioral:
    'Story questions about failure, conflict, influence and ownership, answered in the STAR shape.',
};

export const INTERVIEW_LEVELS: readonly InterviewLevel[] = ['junior', 'mid', 'senior'];

export const LEVEL_LABELS: Record<InterviewLevel, string> = {
  junior: 'Junior',
  mid: 'Mid-level',
  senior: 'Senior',
};

/** Short topic labels per track, in display order. */
export const INTERVIEW_TOPICS: Record<InterviewTrack, readonly string[]> = {
  sa: [
    'System design',
    'Data and storage',
    'Architecture styles',
    'Integration and messaging',
    'Caching and performance',
    'Resilience and operations',
    'Cloud and cost',
    'Security',
    'Communication and influence',
  ],
  em: [
    'Hiring',
    'Performance and feedback',
    'Team dynamics',
    'Delivery and prioritisation',
    'Stakeholders',
    'People development',
    'Incidents and quality',
    'Culture and organisation',
  ],
  behavioral: [
    'Failure and learning',
    'Conflict',
    'Influence and leadership',
    'Pressure and deadlines',
    'Technical decisions',
    'Mentoring and growth',
    'Ownership and initiative',
  ],
};

export const INTERVIEW_QUESTIONS: readonly InterviewQuestion[] = [
  {
    id: 'sa-001',
    track: 'sa',
    topic: 'System design',
    level: 'junior',
    question:
      'You are given a one-line system design prompt. How do you spend the first ten minutes?',
    strong: [
      'Clarify scope first: the two or three core use cases, who the users are, and what is explicitly out of scope.',
      'Pin down non-functional needs with numbers: read/write ratio, requests per second, data volume, latency target, availability target.',
      'Do a quick back-of-envelope estimate (QPS, storage per year) so later choices are justified by scale, not taste.',
      'Sketch the API and the core data model before drawing boxes, then a simple end-to-end design that works at low scale.',
      'Say your assumptions out loud and invite correction; then pick the one or two riskiest parts to deep-dive.',
    ],
    pitfall:
      'Jumping straight to Kafka, microservices and sharding before knowing the scale or the use case.',
    followUp:
      'The interviewer says traffic will be 100 times higher than you assumed. What changes first?',
  },
  {
    id: 'sa-002',
    track: 'sa',
    topic: 'System design',
    level: 'mid',
    question: 'Design a URL shortener.',
    strong: [
      'State the profile: very read-heavy (around 100 reads per write), so redirect latency and caching matter more than write throughput.',
      'Generate short codes without collisions: a counter or ID generator encoded in base62 (7 characters give about 3.5 trillion codes), or random codes with a uniqueness check.',
      'Store code to long URL in a key-value or simple SQL table; put hot codes in a cache and serve redirects from the edge or a CDN.',
      'Choose 301 (cacheable, fewer hits, lose analytics) or 302 (every click reaches you) on purpose, and record clicks asynchronously.',
      'Cover expiry, custom aliases, abuse and malware scanning, and rate limiting on creation.',
    ],
    pitfall:
      'Hashing the long URL and truncating it without handling collisions, or ignoring that the same URL can be submitted many times.',
    followUp: 'How would you guarantee two app servers never issue the same code?',
  },
  {
    id: 'sa-003',
    track: 'sa',
    topic: 'System design',
    level: 'mid',
    question: 'Design a rate limiter for a public API.',
    strong: [
      'Decide what you limit by (API key, user, IP) and what the rules are (per second, per minute, per endpoint, paid tiers).',
      'Compare algorithms: fixed window is simple but allows a 2x burst at the boundary; sliding window is accurate; token bucket allows controlled bursts and is the usual choice.',
      'Keep counters in a shared fast store such as Redis, updated atomically (Lua script or INCR with expiry) so several app nodes agree.',
      'Enforce at the gateway, return 429 with Retry-After and rate-limit headers so well-behaved clients back off.',
      'Decide fail-open versus fail-closed when the limiter store is down, and how multi-region limits may be approximate.',
    ],
    pitfall:
      "Counting requests in each app server's memory, so the real limit grows with the number of servers.",
    followUp:
      'A customer is hitting the limit legitimately during a sale. How do you handle that without removing protection?',
  },
  {
    id: 'sa-004',
    track: 'sa',
    topic: 'System design',
    level: 'mid',
    question: 'Design a notification service that sends push, email and SMS.',
    strong: [
      'Separate producers from delivery: services publish an event, a notification service applies user preferences and templates, then one queue per channel feeds channel workers.',
      'Wrap each provider (FCM/APNs, email, SMS gateway) behind an interface so you can fail over or switch vendors.',
      'Make delivery safe to retry: idempotency key per notification, exponential backoff, a dead-letter queue for permanent failures.',
      'Prioritise: one-time passwords must not wait behind a marketing blast, so use separate queues or priorities.',
      'Track status through provider callbacks, respect opt-outs and quiet hours, and rate-limit per user to avoid spamming.',
    ],
    pitfall:
      'Calling the SMS or email provider synchronously inside the business transaction, so a slow vendor blocks checkout.',
    followUp:
      'How do you avoid sending the same notification twice when a worker crashes after sending?',
  },
  {
    id: 'sa-005',
    track: 'sa',
    topic: 'System design',
    level: 'senior',
    question: 'Design a chat system like a messenger, one-to-one and group.',
    strong: [
      'Use persistent connections (WebSocket) through stateless gateway nodes, with a registry mapping each user to the gateway holding their connection.',
      'Persist the message before acknowledging, then route it via pub/sub to the recipient gateways; use push notifications and sync-from-last-seen for offline users.',
      'Order messages per conversation with a sequence number or time-ordered ID, and make client resends idempotent with a client message ID.',
      'Store messages in a partition-friendly store keyed by conversation ID (wide-column or sharded SQL); keep recent history hot.',
      'Handle groups: fan-out on write for small groups, read-time fan-out for huge channels; presence and read receipts as lossy, low-priority data.',
    ],
    pitfall:
      'Polling the database every second from every client, or treating presence and typing indicators with the same durability as messages.',
    followUp:
      'A gateway node dies with 100,000 connections. What happens to those users and to in-flight messages?',
  },
  {
    id: 'sa-006',
    track: 'sa',
    topic: 'System design',
    level: 'senior',
    question: 'Design a news feed or timeline for a social app.',
    strong: [
      "Frame the core trade-off: fan-out on write (precompute each follower's feed, fast reads, costly writes) versus fan-out on read (cheap writes, slow reads).",
      'Propose a hybrid: push for ordinary accounts, pull for celebrities with millions of followers, merged at read time.',
      'Keep each feed as a capped list of post IDs in a cache such as Redis, then hydrate IDs into posts and authors in a batch.',
      'Use cursor-based pagination so scrolling is stable while new posts arrive; treat ranking as a separate, replaceable stage.',
      'Plan for deletes and unfollows, cold start for inactive users, and eventual consistency being acceptable for feeds.',
    ],
    pitfall:
      'Choosing only fan-out on write and not noticing one celebrity post triggers tens of millions of writes.',
    followUp:
      'How would you add ranking by relevance instead of by time without rewriting the pipeline?',
  },
  {
    id: 'sa-007',
    track: 'sa',
    topic: 'System design',
    level: 'mid',
    question: 'Design a file upload and sharing service.',
    strong: [
      'Upload directly to object storage with pre-signed URLs so large files never pass through your app servers.',
      'Use multipart or resumable uploads for big files so a dropped connection restarts one chunk, not the whole file.',
      'Keep metadata (owner, name, size, checksum, permissions) in a database; content in object storage; serve downloads via CDN with expiring signed URLs.',
      'Process after upload asynchronously: virus scan, thumbnails, type validation; the file is unavailable until the scan passes.',
      'Mention deduplication by content hash, per-user quotas, lifecycle rules to cheaper storage tiers, and access control checks on every download.',
    ],
    pitfall:
      'Streaming uploads through the application server, which ties up threads and makes it the bottleneck.',
    followUp: 'How do you stop someone guessing a download link or sharing it forever?',
  },
  {
    id: 'sa-008',
    track: 'sa',
    topic: 'System design',
    level: 'senior',
    question:
      'Design a distributed job scheduler that runs millions of delayed and recurring jobs.',
    strong: [
      'Persist every job with a next-run time, status and payload; scheduling is a query for due jobs, not in-memory timers that die with a process.',
      'Claim jobs with a lease (for example SELECT ... FOR UPDATE SKIP LOCKED, or partitioned ownership) so two workers never run the same job at once.',
      'Accept at-least-once execution and require idempotent job handlers; heartbeats extend leases and expired leases make jobs available again.',
      'Add retries with backoff, a retry cap and dead-letter state, priorities, and per-tenant concurrency limits to avoid noisy neighbours.',
      'Handle recurring jobs (compute the next run only after scheduling the current one), time zones and missed runs after downtime (misfire policy).',
    ],
    pitfall:
      'Using one leader with in-memory timers and no persistence, so a restart silently drops scheduled work.',
    followUp:
      'A job takes longer than its lease and another worker starts it. What protects the data?',
  },
  {
    id: 'sa-009',
    track: 'sa',
    topic: 'System design',
    level: 'senior',
    question: 'Design a payment API that never charges a customer twice.',
    strong: [
      'Require an idempotency key on every charge request; store key, request hash and final response under a unique constraint and replay the stored response on a retry.',
      'Model payments as an explicit state machine (created, authorised, captured, failed, refunded) with allowed transitions only.',
      'Treat a provider timeout as an unknown outcome: query the provider or wait for its webhook, never blindly retry the charge.',
      'Record money in a double-entry ledger in integer minor units, and reconcile daily against provider settlement reports.',
      'Use the outbox pattern to publish payment events reliably, and tokenise cards so you stay out of most PCI scope.',
    ],
    pitfall:
      'Adding a retry button or retry loop around the charge call with no idempotency key, trusting the network to be reliable.',
    followUp:
      'Two identical requests with the same key arrive at the same millisecond. What happens?',
  },
  {
    id: 'sa-010',
    track: 'sa',
    topic: 'System design',
    level: 'senior',
    question: 'Design search autocomplete (type-ahead suggestions).',
    strong: [
      'State the target: suggestions in under about 100 ms, so serve from memory or cache, not from a live database query.',
      'Build the data offline: aggregate query logs into counts, then precompute the top K suggestions per prefix (a trie or a prefix-to-list map).',
      'Refresh on a schedule (hourly or daily) with a faster path for trending terms; do not update on every keystroke.',
      'Cut load on the client with debouncing, minimum prefix length and browser or CDN caching of popular prefixes.',
      'Shard by prefix, filter offensive or illegal terms, and personalise lightly only if the latency budget allows.',
    ],
    pitfall: "Running LIKE 'prefix%' against the main database on every keystroke.",
    followUp: 'How would you surface a term that suddenly trends in the last ten minutes?',
  },
  {
    id: 'sa-011',
    track: 'sa',
    topic: 'System design',
    level: 'mid',
    question: 'How would you generate unique IDs across many servers?',
    strong: [
      'Clarify requirements first: must IDs be sortable by time, fit in 64 bits, or be unguessable?',
      'Random UUIDv4 needs no coordination but is large and scatters inserts across a B-tree index, hurting write performance.',
      'Snowflake-style IDs pack timestamp, machine ID and a per-millisecond sequence into 64 bits: roughly time-ordered and coordination-free after machine IDs are assigned.',
      'Time-ordered UUIDv7 or ULID gives index-friendly inserts without a central service.',
      'Discuss clock skew (refuse to go backwards, wait it out) and a single database sequence as a simple option that becomes a bottleneck.',
    ],
    pitfall:
      'Using auto-increment IDs from one database for everything, without noticing it blocks sharding and leaks business volume.',
    followUp: 'What happens to a Snowflake generator if the server clock jumps backwards?',
  },
  {
    id: 'sa-012',
    track: 'sa',
    topic: 'System design',
    level: 'mid',
    question: 'Design a leaderboard for a game with tens of millions of players.',
    strong: [
      'Use an in-memory sorted structure such as a Redis sorted set: updating a score and reading a rank are O(log n).',
      "Separate the hot read path (top N, a player's rank and neighbours) from the durable record; persist scores in a database and rebuild the sorted set from it.",
      'Use one key per period (daily, weekly, season) with expiry for time-windowed boards.',
      'Scale beyond one node by sharding on score range or by keeping an exact top N plus approximate ranks (percentiles) for the long tail.',
      'Define tie-breaking (earliest to reach the score wins) and cache the top 100 for a few seconds, since most readers only look there.',
    ],
    pitfall: 'Running ORDER BY score DESC with a COUNT on a large table for every rank request.',
  },
  {
    id: 'sa-013',
    track: 'sa',
    topic: 'System design',
    level: 'mid',
    question: 'Design a ticket or seat booking system so two people cannot book the same seat.',
    strong: [
      'Enforce correctness in the database: a unique constraint on (show, seat) is the final guard no matter what the application does.',
      'Choose pessimistic locking (SELECT FOR UPDATE) for high contention or optimistic versioning for low contention, and say why.',
      'Add a temporary hold with a TTL (for example 10 minutes) between selecting a seat and paying, and release expired holds automatically.',
      'For flash sales use a virtual waiting room or queue to smooth the spike instead of letting everyone hit the database.',
      'Make payment and confirmation idempotent, and prefer consistency over availability for the seat inventory.',
    ],
    pitfall:
      'Checking availability with a SELECT and then inserting later, leaving a race window between the two steps.',
    followUp:
      'The user pays after the hold expired and someone else took the seat. What do you do?',
  },
  {
    id: 'sa-014',
    track: 'sa',
    topic: 'System design',
    level: 'senior',
    question: 'Design an audit log for a system that handles sensitive customer data.',
    strong: [
      'Record who did what, to which entity, when and from where, with before and after values or a diff, and the request or correlation ID.',
      'Make it append-only and tamper-evident: separate store with restricted write-only access, optionally a hash chain over entries.',
      'Capture reliably: write in the same transaction as the change, or use an outbox or change data capture so no change goes unlogged.',
      'Never log secrets or full personal data; mask fields and respect retention and deletion rules.',
      'Index for the real queries (by entity and by actor over a time range) and move old entries to cheap storage.',
    ],
    pitfall:
      'Writing free-text lines to an application log file that admins can edit and that gets rotated away after a week.',
    followUp: 'Compliance asks you to prove an entry was not altered a year ago. How?',
  },
  {
    id: 'sa-015',
    track: 'sa',
    topic: 'System design',
    level: 'mid',
    question: 'Design a page-view counter that must handle a very high write rate.',
    strong: [
      'Avoid updating one database row per view: a hot row serialises writers and becomes the bottleneck.',
      'Buffer increments in memory or Redis (INCR) and flush to durable storage in batches every few seconds.',
      'For precision and replay, stream raw events (Kafka) and aggregate by time window; late events are handled with a watermark.',
      'Use approximate structures such as HyperLogLog when counting unique viewers at scale, and state the error rate.',
      'Be explicit about what accuracy the business needs: analytics can be eventually consistent, billing cannot.',
    ],
    pitfall:
      'UPDATE pages SET views = views + 1 on every request, then wondering why the database locks up.',
  },
  {
    id: 'sa-016',
    track: 'sa',
    topic: 'Data and storage',
    level: 'junior',
    question: 'How do you choose between a SQL and a NoSQL database?',
    strong: [
      'Start from access patterns and consistency needs, not from fashion: what are the queries, relationships and transactions?',
      'Relational fits structured data with joins, ad hoc queries and ACID transactions; it is the sensible default and scales further than most teams need.',
      'NoSQL families solve specific problems: key-value for fast lookups, document for flexible aggregates, wide-column for huge write volume, graph for relationship traversal.',
      'Name what you give up: many NoSQL stores trade joins and multi-row transactions for horizontal scale and you must model data around known queries.',
      'Polyglot is fine when justified, but each extra datastore adds operational cost.',
    ],
    pitfall:
      'Saying NoSQL is faster or more scalable than SQL without naming the workload, or choosing it only because the schema is undecided.',
    followUp: 'A new product has unclear requirements. Which would you start with and why?',
  },
  {
    id: 'sa-017',
    track: 'sa',
    topic: 'Data and storage',
    level: 'senior',
    question: 'When would you shard a database, and how do you pick the shard key?',
    strong: [
      'Shard late: first exhaust indexing, query tuning, caching, read replicas and a bigger machine, because sharding makes joins, transactions and operations harder.',
      'A good key spreads load evenly, matches the dominant query (so most requests hit one shard), and rarely changes.',
      'Compare strategies: hash (even, but range scans are scattered), range (good scans, risk of hot spots), directory or lookup (flexible, extra hop).',
      'Plan resharding from day one: consistent hashing or many small logical shards mapped to fewer physical nodes.',
      'Call out the costs: cross-shard queries and transactions, global unique IDs, uneven tenants (hot shards), and operational tooling.',
    ],
    pitfall:
      'Sharding by an auto-increment ID or by creation date, so all new writes land on one shard.',
    followUp: 'One tenant is 40 percent of your traffic. What does that do to your key choice?',
  },
  {
    id: 'sa-018',
    track: 'sa',
    topic: 'Data and storage',
    level: 'mid',
    question: 'Explain strong versus eventual consistency and the CAP theorem in practical terms.',
    strong: [
      'Strong consistency: after a write completes, every reader sees it. Eventual: replicas converge, but a reader may briefly see stale data.',
      'CAP is about behaviour during a network partition: choose to refuse some requests (consistency) or serve possibly stale data (availability); without partitions you can have both.',
      'PACELC adds the everyday trade-off: even with no partition, lower latency usually costs some consistency.',
      'Decide per use case: account balances and inventory need strong; likes, view counts and feeds tolerate eventual.',
      'Mention practical techniques: read-your-writes, quorum reads and writes, idempotent and commutative updates.',
    ],
    pitfall:
      'Reciting "pick two of three" without saying that partitions are not optional and the choice is made per operation.',
    followUp:
      'A user updates their profile and immediately sees the old one. What happened and how do you fix it?',
  },
  {
    id: 'sa-019',
    track: 'sa',
    topic: 'Data and storage',
    level: 'mid',
    question: 'You add read replicas to scale reads. What problems should you expect?',
    strong: [
      'Replication lag: a user writes then reads from a replica and sees stale data; under load the lag grows.',
      'Mitigate with read-your-writes: route a user to the primary for a short time after they write, or pin by session or by replication position.',
      'Send only tolerant queries (reports, search, listings) to replicas; critical reads that drive writes stay on the primary.',
      'Replicas do not scale writes, and the primary is still a single point of failure unless you plan failover and promotion.',
      'Monitor lag as an SLI and have the router stop using a replica that falls too far behind.',
    ],
    pitfall: 'Assuming replicas are instantly in sync, or adding them to fix a write bottleneck.',
  },
  {
    id: 'sa-020',
    track: 'sa',
    topic: 'Data and storage',
    level: 'senior',
    question:
      'A business operation spans three services. How do you keep data consistent without a distributed transaction?',
    strong: [
      'Explain why two-phase commit is rarely used across services: it blocks on a failed coordinator, couples availability and many stores do not support it.',
      'Use a saga: a sequence of local transactions, each with a compensating action (cancel the booking, refund the payment) if a later step fails.',
      'Choose orchestration (a coordinator owns the flow, easy to see and test) or choreography (events, loosely coupled but harder to follow).',
      'Make every step and compensation idempotent and retryable, and persist saga state so it survives crashes.',
      'Accept that intermediate states are visible, so design the domain for them (pending, confirmed) and tell the user honestly.',
    ],
    pitfall:
      'Wrapping three HTTP calls in one try/catch and calling it a transaction, with no plan when step three fails.',
    followUp: 'What if a compensating action itself fails?',
  },
  {
    id: 'sa-021',
    track: 'sa',
    topic: 'Data and storage',
    level: 'senior',
    question: 'What is the outbox pattern and what problem does it solve?',
    strong: [
      'The dual-write problem: updating the database and publishing a message are two systems, so a crash between them loses the event or publishes a phantom one.',
      'Write the business change and an outbox row in one local transaction, so they succeed or fail together.',
      'A relay process (a poller or change data capture such as Debezium) reads the outbox and publishes to the broker, marking rows as sent.',
      'Delivery is at least once, so consumers must be idempotent, typically by deduplicating on the event ID.',
      'Mention ordering per aggregate, cleaning old outbox rows, and monitoring outbox lag.',
    ],
    pitfall:
      'Saving to the database and then calling the message broker in the next line, hoping nothing fails in between.',
    followUp: 'How is this different from simply publishing inside the transaction?',
  },
  {
    id: 'sa-022',
    track: 'sa',
    topic: 'Data and storage',
    level: 'mid',
    question: 'How do you change a database schema with zero downtime?',
    strong: [
      'Use expand and contract: add new columns or tables in a backward-compatible way first, then migrate code, then remove the old structures later.',
      'Deploy in separate steps so old and new application versions both work against the schema during a rolling release.',
      'Backfill large tables in small batches with throttling; avoid long locks and know which DDL statements lock in your database.',
      'For a rename, add the new column, write to both, backfill, switch reads, then drop the old one in a later release.',
      'Version migrations in source control, test them on production-sized data, and keep a rollback or roll-forward plan.',
    ],
    pitfall:
      'Renaming or dropping a column in the same release as the code change, which breaks the old version still running.',
    followUp: 'The backfill is slowing production queries. What do you do?',
  },
  {
    id: 'sa-023',
    track: 'sa',
    topic: 'Data and storage',
    level: 'mid',
    question: 'When are CQRS and event sourcing worth the complexity?',
    strong: [
      'Define them separately: CQRS splits the write model from read models; event sourcing stores the sequence of events as the source of truth.',
      'CQRS pays off when read and write needs differ sharply: heavy reporting, very different scaling, or several read shapes of the same data.',
      'Event sourcing pays off when history is the product: audit trails, temporal queries, rebuilding state, regulated domains.',
      'Name the costs: eventual consistency of read models, event schema versioning, replay time, and a steep learning curve for the team.',
      'Most CRUD systems should use neither; apply them to the one bounded context that needs them.',
    ],
    pitfall: 'Adopting event sourcing for a simple admin screen because it sounds modern.',
  },
  {
    id: 'sa-024',
    track: 'sa',
    topic: 'Data and storage',
    level: 'junior',
    question: 'How do you decide which indexes to create, and what do they cost?',
    strong: [
      'Start from real queries: look at slow query logs and execution plans (EXPLAIN) rather than guessing.',
      'Index columns used in WHERE, JOIN and ORDER BY; in a composite index put equality columns first and the range column last.',
      'Selectivity matters: an index on a low-cardinality column such as a boolean rarely helps.',
      'Every index slows writes, uses storage and memory, and must be maintained; drop unused and duplicate indexes.',
      'Covering indexes can answer a query without touching the table; verify the change with the plan and real timings.',
    ],
    pitfall: 'Indexing every column "just in case", or never looking at the execution plan.',
  },
  {
    id: 'sa-025',
    track: 'sa',
    topic: 'Architecture styles',
    level: 'mid',
    question: 'When would you choose microservices over a monolith, and when would you not?',
    strong: [
      'Microservices solve organisational and scaling problems: independent deploys for many teams, different scaling profiles, fault isolation, mixed technology.',
      'They add real costs: network failures, distributed data and transactions, versioned contracts, observability, and a platform team to run it all.',
      'A small team with an unclear domain should start with a well-structured (modular) monolith and split only along proven seams.',
      'Signals to split: teams blocked by shared releases, one component needing very different scaling, or a stable bounded context with a clear owner.',
      'Frame it as a reversible decision with measurable criteria rather than a belief.',
    ],
    pitfall:
      'Treating microservices as automatically better, then ending up with a distributed monolith: many services that must deploy together.',
    followUp: 'How would you know your microservices have become a distributed monolith?',
  },
  {
    id: 'sa-026',
    track: 'sa',
    topic: 'Architecture styles',
    level: 'mid',
    question: 'What is a modular monolith, and why might it be the right target architecture?',
    strong: [
      'One deployable unit with strict internal module boundaries: each module owns its data and exposes a small public interface.',
      'You get simple deploys, in-process calls and ACID transactions, with most of the design discipline of services.',
      'Enforce boundaries with tooling, not goodwill: package visibility, architecture tests (ArchUnit), no cross-module table access.',
      'It is a cheap path to services later: a module with clean boundaries can be extracted with little rework.',
      'Be honest about limits: one runtime means shared scaling and a shared failure domain.',
    ],
    pitfall:
      'Describing it as the old big ball of mud with folders, where any class can call any other.',
  },
  {
    id: 'sa-027',
    track: 'sa',
    topic: 'Architecture styles',
    level: 'senior',
    question:
      'How would you migrate a large legacy system to a new architecture without a big-bang rewrite?',
    strong: [
      'Use the strangler fig approach: put a facade or routing layer in front, and move one capability at a time to the new system.',
      'Choose slices by value and risk: start with something small but real to prove the pipeline, then the part that hurts most.',
      'Handle data deliberately: sync or change-data-capture between old and new stores, one writer per dataset at any time, and a clear cutover.',
      'Run old and new in parallel with shadow traffic or comparison tests, and keep rollback possible at each step.',
      'Deliver value continuously and set an explicit end: decommission the old pieces, or you maintain two systems forever.',
    ],
    pitfall:
      'Proposing a full rewrite while the old system keeps changing, so the new one never catches up.',
    followUp:
      'The business wants new features in the legacy area during the migration. What do you do?',
  },
  {
    id: 'sa-028',
    track: 'sa',
    topic: 'Architecture styles',
    level: 'mid',
    question: 'What are the benefits and risks of an event-driven architecture?',
    strong: [
      'Benefits: loose coupling (producers do not know consumers), easy to add new reactions, buffering of spikes and independent scaling.',
      'Risks: hard-to-follow flows, eventual consistency, duplicate and out-of-order events, and debugging across services.',
      'Distinguish event notification (small, consumers call back for data) from event-carried state transfer (full data, fewer calls, more coupling to the schema).',
      'Treat event schemas as public contracts: versioning, a schema registry and backward-compatible changes.',
      'Invest in tracing with correlation IDs, dead-letter handling and idempotent consumers from the start.',
    ],
    pitfall:
      'Using events for everything, including simple request-response calls where the caller needs the answer now.',
  },
  {
    id: 'sa-029',
    track: 'sa',
    topic: 'Architecture styles',
    level: 'senior',
    question: 'How do you find the right service boundaries?',
    strong: [
      'Start from the business domain, not the technical layers: bounded contexts from domain-driven design, discovered with domain experts (event storming).',
      'A good boundary has high cohesion inside and low coupling outside: most changes touch one service.',
      'Each service owns its data; sharing one database between services is a coupling that hides in the schema.',
      "Match boundaries to team ownership (Conway's law): a service that two teams must change together is a smell.",
      'Expect to be wrong: start coarser, split when change patterns prove it, and merge services that always change together.',
    ],
    pitfall:
      'One service per database table or per technical layer (a UI service, a data service), which forces every feature to touch many services.',
    followUp: 'Two services keep needing coordinated releases. What do you do?',
  },
  {
    id: 'sa-030',
    track: 'sa',
    topic: 'Architecture styles',
    level: 'senior',
    question: 'How would you design a multi-tenant SaaS platform?',
    strong: [
      'Compare isolation models: shared schema with a tenant ID column (cheapest), schema per tenant, database per tenant (strongest isolation, highest cost).',
      'Enforce tenant isolation centrally, not in every query: row-level security or a data access layer that always adds the tenant filter.',
      'Plan for noisy neighbours: per-tenant rate limits, quotas and fair scheduling; move very large tenants to dedicated capacity.',
      'Make tenant context flow through requests, logs, metrics and background jobs, so you can debug and bill per tenant.',
      'Think about tenant lifecycle: onboarding automation, per-tenant backup and restore, data residency and deletion on request.',
    ],
    pitfall:
      'Relying on developers to remember WHERE tenant_id = ? in every query, with no safety net.',
    followUp:
      'One customer demands their data live in a specific country. How does the design accommodate it?',
  },
  {
    id: 'sa-031',
    track: 'sa',
    topic: 'Architecture styles',
    level: 'mid',
    question:
      'A team wants to add layers, interfaces and patterns everywhere "for flexibility". How do you decide how much architecture is enough?',
    strong: [
      'Tie structure to a concrete force: a known change axis, a second implementation, a testing need or a team boundary, not a hypothetical future.',
      'Abstract at the volatile and risky boundaries (external systems, persistence, payment providers); keep stable internals simple.',
      "Prefer the simplest design that meets today's requirements and keep it easy to change; delay irreversible decisions to the last responsible moment.",
      'Measure the cost of extra layers: indirection, onboarding time, and more code to test and read.',
      'Record the decision and its trade-offs (an ADR) so it can be revisited when the context changes.',
    ],
    pitfall:
      'Either approving every pattern because the team is enthusiastic, or rejecting all abstraction as over-engineering without looking at the context.',
  },
  {
    id: 'sa-032',
    track: 'sa',
    topic: 'Integration and messaging',
    level: 'mid',
    question: 'Kafka or a traditional queue such as RabbitMQ or SQS: how do you choose?',
    strong: [
      'Queues distribute work: a message is consumed by one worker and removed; good for task processing, retries and per-message routing.',
      'Kafka is a replicated, ordered log: many consumer groups read the same events independently, can replay from an offset and see very high throughput.',
      'Ordering in Kafka is per partition, so choose the partition key to match what must stay ordered (for example the order ID).',
      'Weigh operations: a managed queue is far simpler than running Kafka; do not pay Kafka complexity for a simple background job.',
      'Either way: at-least-once delivery, idempotent consumers, a dead-letter path and monitoring of consumer lag.',
    ],
    pitfall:
      'Choosing Kafka because it is popular for a few hundred messages a day with no replay need.',
    followUp: 'A consumer falls two hours behind. What do you check and what can you do?',
  },
  {
    id: 'sa-033',
    track: 'sa',
    topic: 'Integration and messaging',
    level: 'mid',
    question: 'REST, gRPC or GraphQL: how do you choose an API style?',
    strong: [
      'REST over JSON: universal, cacheable, easy to debug; the default for public and partner APIs.',
      'gRPC: compact binary Protocol Buffers over HTTP/2, strong contracts, streaming; a good fit for internal service-to-service calls.',
      'GraphQL: clients choose fields, which removes over- and under-fetching for varied front ends; costs are caching, query-cost control and N+1 resolvers.',
      'Consider the clients: browsers and third parties favour REST or GraphQL; gRPC needs a proxy for browsers.',
      'Whatever you choose, define the contract first (OpenAPI, .proto, schema), version it and generate clients.',
    ],
    pitfall:
      'Picking the style you like best without naming who the consumers are and what they need.',
  },
  {
    id: 'sa-034',
    track: 'sa',
    topic: 'Integration and messaging',
    level: 'mid',
    question: 'How do you evolve a public API without breaking existing clients?',
    strong: [
      'Prefer additive, backward-compatible changes: new optional fields and endpoints; never remove or repurpose existing ones.',
      'Require clients to ignore unknown fields (tolerant reader) so you can add data safely.',
      'When a breaking change is unavoidable, version it (URL, header or media type) and run both versions during a published deprecation window.',
      'Use contract tests and an OpenAPI diff in CI to catch accidental breaking changes before release.',
      'Watch usage per version and per client, announce sunsets early with dates, and contact the biggest consumers directly.',
    ],
    pitfall:
      'Changing a field type or meaning in place and announcing it in a release note nobody reads.',
  },
  {
    id: 'sa-035',
    track: 'sa',
    topic: 'Integration and messaging',
    level: 'senior',
    question: 'A message broker gives at-least-once delivery. How do you build correct consumers?',
    strong: [
      'Explain why exactly-once delivery across systems is not realistic; aim for effectively-once processing through idempotency.',
      'Make handlers idempotent: deduplicate on a message ID stored in the same transaction as the effect, or use naturally idempotent operations (set, upsert).',
      'Commit the offset or acknowledge only after the work is durable, accepting the possibility of reprocessing.',
      'Handle poison messages: bounded retries with backoff, then a dead-letter queue with alerting, so one bad message does not block a partition.',
      'Be explicit about ordering needs: key by entity, and tolerate or detect out-of-order events with versions or timestamps.',
    ],
    pitfall: 'Claiming the broker guarantees exactly-once so the consumer needs no extra care.',
    followUp: 'Your consumer sends an email as a side effect. How do you stop duplicates?',
  },
  {
    id: 'sa-036',
    track: 'sa',
    topic: 'Integration and messaging',
    level: 'mid',
    question: 'When should two services talk synchronously, and when asynchronously?',
    strong: [
      'Synchronous when the caller needs the answer to continue and latency is bounded: validation, price lookup, authorisation.',
      'Asynchronous when work can finish later or fan out: notifications, reporting, search indexing, long-running processes.',
      'Chains of synchronous calls multiply latency and combine failure probabilities: availability is roughly the product of the parts.',
      'Async decouples availability and absorbs spikes, but adds eventual consistency and harder debugging.',
      'For synchronous calls always set timeouts, retries with budgets and circuit breakers; for async, design for duplicates and delay.',
    ],
    pitfall:
      'Making everything asynchronous "for scalability", leaving the user staring at a spinner with no way to know the outcome.',
  },
  {
    id: 'sa-037',
    track: 'sa',
    topic: 'Integration and messaging',
    level: 'mid',
    question:
      'You are building webhooks that other companies will consume. What makes them reliable and safe?',
    strong: [
      'Deliver at least once with retries and exponential backoff over hours, then disable and notify after sustained failure.',
      'Sign each payload (HMAC with a per-customer secret) and include a timestamp so receivers can verify origin and reject replays.',
      'Include a unique event ID so receivers can deduplicate; document that ordering is not guaranteed.',
      'Send from a queue with short timeouts so a slow customer endpoint cannot stall other tenants.',
      'Give customers a delivery log, a manual replay button and a way to rotate secrets.',
    ],
    pitfall:
      'Firing one HTTP POST in the request thread and forgetting about it if the receiver is down.',
  },
  {
    id: 'sa-038',
    track: 'sa',
    topic: 'Caching and performance',
    level: 'junior',
    question: 'Explain common caching strategies and the hard part of caching.',
    strong: [
      'Cache-aside: the app reads the cache, on a miss loads from the database and fills the cache; simplest and most common.',
      'Write-through updates cache and store together (consistent, slower writes); write-behind batches writes later (fast, risk of loss).',
      'The hard part is invalidation: choose TTLs, explicit invalidation on writes, or versioned keys, based on how stale data is allowed to be.',
      'Decide eviction (LRU is a common default), size memory by hit rate, and monitor hit ratio, evictions and latency.',
      'Cache only what is read often, expensive to compute and tolerant of staleness; never make the cache the only copy of data.',
    ],
    pitfall:
      'Adding a cache first and only then discovering that users see stale data and nobody knows how to invalidate it.',
  },
  {
    id: 'sa-039',
    track: 'sa',
    topic: 'Caching and performance',
    level: 'senior',
    question:
      'A popular cache entry expires and the database collapses under load. What happened and how do you prevent it?',
    strong: [
      'This is a cache stampede (thundering herd): many requests miss at once and all recompute the same expensive value.',
      'Coalesce requests: a per-key lock or single-flight so one request rebuilds while others wait or serve the stale value.',
      'Add jitter to TTLs so related keys do not all expire together, and refresh hot keys early (probabilistic early expiry or background refresh).',
      'Serve stale-while-revalidate for data that tolerates it, and protect the database with concurrency limits or a circuit breaker.',
      'Also prevent cache penetration (many requests for missing keys) with negative caching or a Bloom filter, and warm the cache before a big launch.',
    ],
    pitfall:
      'Increasing the TTL or the database size without addressing why all requests recompute at the same moment.',
  },
  {
    id: 'sa-040',
    track: 'sa',
    topic: 'Caching and performance',
    level: 'mid',
    question: 'Users report the system is slow. How do you find out why?',
    strong: [
      'Quantify first: which endpoints, which users, since when, and what percentiles (p95, p99), not just averages.',
      'Correlate with changes: a recent deploy, a traffic spike, a data growth threshold, a dependency incident.',
      'Use distributed traces and metrics to locate the slow hop; check the usual suspects: slow queries and missing indexes, N+1, lock contention, GC pauses, thread or connection pool exhaustion.',
      'Reproduce with a profile or load test, change one thing at a time and measure the result.',
      'Fix the bottleneck, then add an alert or dashboard so the next regression is caught before users report it.',
    ],
    pitfall: 'Guessing and adding caches or servers without measuring where the time goes.',
  },
  {
    id: 'sa-041',
    track: 'sa',
    topic: 'Caching and performance',
    level: 'mid',
    question: 'How do you plan capacity and load-test a system before a big launch?',
    strong: [
      'Turn the business forecast into numbers: peak requests per second, concurrent users and data growth, with a safety margin (often 2x).',
      'Test with realistic traffic shapes and data volumes, in a production-like environment: spike, soak (hours) and stress tests until something breaks.',
      'Find the first bottleneck and the failure mode: does it degrade gracefully or collapse?',
      'Check dependencies and limits too: connection pools, third-party quotas, database connections, autoscaling lag.',
      'Prepare a runbook, a rollback plan, extra on-call cover and a way to shed load or switch features off during the launch.',
    ],
    pitfall:
      'Load-testing one endpoint on a laptop with an empty database and concluding that production is fine.',
  },
  {
    id: 'sa-042',
    track: 'sa',
    topic: 'Caching and performance',
    level: 'junior',
    question: 'What is the N+1 query problem and how do you fix it?',
    strong: [
      'One query loads a list of N items and then N more queries load a related record for each item, so latency grows with the list size.',
      'Fix it by loading in bulk: a join or JOIN FETCH, an IN query or a batch fetch, or a DTO projection of just what the view needs.',
      'Detect it by logging SQL statement counts per request in tests and local development, not by waiting for production slowness.',
      'Watch the trade-off: fetching too much with big joins creates cartesian blow-ups, so fetch what the use case needs.',
    ],
    pitfall:
      'Switching every association to eager loading, which fixes one screen and slows down every other query.',
  },
  {
    id: 'sa-043',
    track: 'sa',
    topic: 'Resilience and operations',
    level: 'mid',
    question: 'How do you make calls between services resilient to failures and slowness?',
    strong: [
      "Set timeouts on every remote call, shorter than the caller's own deadline; a missing timeout lets one slow dependency exhaust all threads.",
      'Retry only idempotent calls, with exponential backoff and jitter and a retry budget, to avoid retry storms that amplify an outage.',
      'Use a circuit breaker to stop calling a failing dependency and fail fast, then probe to recover.',
      'Isolate with bulkheads (separate pools per dependency) so one failure cannot take everything down.',
      'Define a fallback: cached data, a default, or a clearly degraded feature, decided with the product owner.',
    ],
    pitfall:
      'Retrying every failure three times immediately, which triples the load on a dependency that is already struggling.',
    followUp:
      'Service A calls B, which calls C, and each retries three times. What happens when C slows down?',
  },
  {
    id: 'sa-044',
    track: 'sa',
    topic: 'Resilience and operations',
    level: 'mid',
    question: 'What are SLIs, SLOs and error budgets, and how do you use them?',
    strong: [
      'An SLI is a measured indicator (the fraction of requests under 300 ms, the success rate); an SLO is the target for it (99.9 percent over 30 days).',
      "Pick SLIs from the user's point of view (availability, latency, correctness), not from server internals such as CPU.",
      'The error budget is 100 percent minus the SLO: 99.9 percent allows about 43 minutes of failure in 30 days.',
      'Use the budget to balance reliability and speed: plenty left means ship features, nearly spent means freeze risky changes and invest in reliability.',
      'Alert on burn rate of the budget rather than on every blip; agree SLOs with the business, and make 100 percent a non-goal.',
    ],
    pitfall:
      'Promising 99.99 percent availability to customers without measuring it or checking that every dependency can support it.',
  },
  {
    id: 'sa-045',
    track: 'sa',
    topic: 'Resilience and operations',
    level: 'senior',
    question: 'Explain RPO and RTO and how they drive a disaster recovery design.',
    strong: [
      'RPO is how much data you can afford to lose (time since last good copy); RTO is how long you can be down before service returns.',
      'Derive them from business impact per system, not one number for everything; tighter targets cost much more.',
      'Match strategy to targets: backup and restore (hours), pilot light, warm standby, active-active (minutes to seconds, highest cost and complexity).',
      'Backups only count if restores are tested: schedule restore drills and measure the real RTO.',
      'Cover dependencies: DNS, secrets, identity, third-party services, and a documented, practised failover runbook.',
    ],
    pitfall:
      'Saying "we have backups" without ever having restored one or knowing how long a restore takes.',
    followUp:
      'The business wants zero data loss and zero downtime but has a small budget. How do you respond?',
  },
  {
    id: 'sa-046',
    track: 'sa',
    topic: 'Resilience and operations',
    level: 'mid',
    question: 'How do you deploy changes with minimal risk and downtime?',
    strong: [
      'Rolling deploys with health checks and readiness probes keep capacity while instances are replaced.',
      'Blue/green runs two full environments and switches traffic, giving instant rollback at double the cost; canary sends a small percentage first and watches metrics.',
      'Decouple deploy from release with feature flags: ship dark, enable gradually, turn off without a redeploy.',
      'Keep database changes backward compatible (expand and contract) so any version can roll back.',
      'Automate rollback on bad signals (error rate, latency) and keep the pipeline fast so small changes are the norm.',
    ],
    pitfall:
      'Large infrequent releases at midnight with a manual runbook and no automatic way back.',
  },
  {
    id: 'sa-047',
    track: 'sa',
    topic: 'Resilience and operations',
    level: 'mid',
    question: 'What does good observability look like for a distributed system?',
    strong: [
      'Three signals working together: metrics for trends and alerts, structured logs for detail, distributed traces for the path of one request.',
      'Propagate a correlation or trace ID through every service, queue message and log line.',
      'Measure the golden signals per service: latency, traffic, errors, saturation; and business metrics such as orders per minute.',
      'Alert on symptoms users feel (SLO burn), not on every cause; each alert must be actionable and linked to a runbook.',
      'Watch metric cardinality and log volume (cost), and never log secrets or personal data.',
    ],
    pitfall: 'Grepping unstructured log files on individual servers and alerting on CPU only.',
  },
  {
    id: 'sa-048',
    track: 'sa',
    topic: 'Resilience and operations',
    level: 'senior',
    question: 'What are backpressure and load shedding, and why do they matter?',
    strong: [
      'Without limits, a system under overload accepts everything, queues grow, latency climbs, memory runs out and it collapses for everyone.',
      'Backpressure pushes the slowdown back to producers: bounded queues, blocking or rejecting when full, clients that slow down on 429 or 503.',
      'Load shedding deliberately drops the least valuable work early and cheaply (low-priority traffic, expired requests) to protect critical paths.',
      'Use admission control with priorities, concurrency limits per dependency, and deadlines so abandoned requests are not processed.',
      'Autoscaling reacts too slowly for spikes and cannot fix a saturated database; it complements, not replaces, these limits.',
    ],
    pitfall:
      'Using unbounded queues and thread pools so nothing is ever rejected, until everything is slow or dead at once.',
  },
  {
    id: 'sa-049',
    track: 'sa',
    topic: 'Cloud and cost',
    level: 'senior',
    question: 'You must move an on-premises Java application to the cloud. How do you plan it?',
    strong: [
      'Start with the goal (cost, speed, scale, exiting a data centre) and an inventory of apps, dependencies, data size and compliance constraints.',
      'Choose a strategy per application: rehost (lift and shift), replatform (managed database, containers), refactor, replace, or retire.',
      'Build the landing zone first: accounts, networking, identity, logging, guardrails and infrastructure as code.',
      'Plan data migration (bulk copy plus replication, then a short cutover), connectivity during the transition, and measured rollback.',
      'Migrate in waves starting with low-risk systems; validate performance, cost and security after each wave before the next.',
    ],
    pitfall:
      'Saying "we will containerise it and put it on Kubernetes" without a goal, an inventory or a cost model.',
    followUp:
      'Lift and shift is faster but costs more to run. When is it still the right first step?',
  },
  {
    id: 'sa-050',
    track: 'sa',
    topic: 'Cloud and cost',
    level: 'mid',
    question: 'Virtual machines, containers with Kubernetes, or serverless: how do you choose?',
    strong: [
      'Virtual machines: maximum control and the easiest path for legacy software, but you patch, scale and pay for idle capacity.',
      'Containers on Kubernetes: portability, bin-packing and a rich ecosystem; the price is a complex platform that needs real operational skill.',
      'Serverless functions: scale to zero and no servers to manage, suited to spiky or event-driven work; watch cold starts, execution limits and per-invocation cost at sustained high volume.',
      'Managed container services (such as ECS or Cloud Run) are often the sweet spot when a team wants containers without running Kubernetes.',
      'Decide with team skills, workload shape, latency needs and cost at expected load, not with fashion.',
    ],
    pitfall:
      "Running a small team's three internal services on a self-managed Kubernetes cluster because everyone else does.",
  },
  {
    id: 'sa-051',
    track: 'sa',
    topic: 'Cloud and cost',
    level: 'senior',
    question: 'Is avoiding vendor lock-in worth designing for?',
    strong: [
      'Lock-in is a cost-benefit decision, not a sin: managed services save engineering time, and a portability layer costs time and loses features.',
      'Estimate the exit cost and its likelihood (price rise, regulation, outage, acquisition) and spend on portability only where that risk is high.',
      'Cheap hedges: standard protocols and open formats (SQL, S3-compatible APIs, Kafka protocol), containers, infrastructure as code, and keeping domain logic free of provider SDKs.',
      'Be sceptical of multi-cloud as a default: it multiplies skills, tooling and cost, and often reduces you to the lowest common denominator.',
      'Document the lock-in you accept on purpose in an ADR, with the trigger that would make you revisit it.',
    ],
    pitfall:
      'Declaring "we will be cloud-agnostic" and then using only the lowest common features of every service.',
  },
  {
    id: 'sa-052',
    track: 'sa',
    topic: 'Cloud and cost',
    level: 'mid',
    question:
      'The monthly cloud bill doubled. How do you bring it down without hurting reliability?',
    strong: [
      'Make cost visible first: tag resources by team and service, break the bill down by service and find the top few cost drivers.',
      'Remove waste: idle and orphaned resources, oversized instances, unattached disks, forgotten environments, old snapshots.',
      'Right-size and schedule: shut non-production down out of hours, autoscale to demand, and use committed-use or reserved capacity for the steady baseline.',
      'Look at data transfer, storage tiers and log volume, which often hide big costs; consider spot capacity for fault-tolerant jobs.',
      'Put guardrails in place (budgets, anomaly alerts, cost review per team) and measure unit cost, such as cost per order, not just the total.',
    ],
    pitfall:
      'Cutting capacity or replicas across the board in a panic, then having an outage during the next peak.',
    followUp:
      'Finance asks you to cut cost by 30 percent in a quarter. What do you ask them first?',
  },
  {
    id: 'sa-053',
    track: 'sa',
    topic: 'Cloud and cost',
    level: 'senior',
    question: 'Your team can build a capability or buy a product. How do you decide?',
    strong: [
      'Ask whether it differentiates the business: build what is a competitive advantage, buy what is a commodity (identity, payments, email, monitoring).',
      'Compare total cost of ownership over three to five years: licence or usage fees against build, run, on-call, upgrades and opportunity cost.',
      'Test fit with a time-boxed proof of concept against your real requirements, including integration, security and data residency.',
      'Assess vendor risk: roadmap, financial health, support, data export and exit options.',
      'Decide with explicit criteria and weights, write it up as an ADR, and set a date to review it.',
    ],
    pitfall:
      'Choosing to build because engineers prefer it, or to buy because of a slick demo, with no cost comparison.',
  },
  {
    id: 'sa-054',
    track: 'sa',
    topic: 'Security',
    level: 'mid',
    question:
      'How would you design authentication and authorisation for a set of APIs and a single-page app?',
    strong: [
      'Use a standard: OpenID Connect for login with an identity provider and OAuth 2.0 with the authorization code flow plus PKCE for SPAs; do not invent your own scheme.',
      'Keep access tokens short-lived; rotate refresh tokens; store tokens carefully (prefer httpOnly secure cookies or a backend-for-frontend over localStorage).',
      'Validate JWTs properly: signature, issuer, audience, expiry and algorithm allow-list; remember a JWT cannot be revoked before expiry without extra state.',
      'Separate authentication (who) from authorisation (what): enforce permissions on the server for every request, using roles or finer-grained policies; never trust the client.',
      'Add defence in depth: rate limiting, MFA for sensitive accounts, audit logging, and least-privilege scopes per client.',
    ],
    pitfall:
      'Rolling a custom login with home-made tokens in localStorage, or hiding the "admin" button in the UI as the only access control.',
  },
  {
    id: 'sa-055',
    track: 'sa',
    topic: 'Security',
    level: 'senior',
    question: 'How do you run a threat model for a new feature?',
    strong: [
      'Draw a simple data flow diagram: actors, processes, data stores, and the trust boundaries where data crosses.',
      'Walk each element with a checklist such as STRIDE: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege.',
      'Rank threats by likelihood and impact so effort goes to the few that matter, rather than listing everything.',
      'Decide a mitigation, an owner and a test for each: design change, control, monitoring, or consciously accepted risk.',
      'Do it early with developers in the room and a short session, and revisit when the design changes.',
    ],
    pitfall:
      'Treating security as a penetration test at the end of the project, when changing the design is already too expensive.',
  },
  {
    id: 'sa-056',
    track: 'sa',
    topic: 'Security',
    level: 'junior',
    question: 'How should an application manage secrets such as database passwords and API keys?',
    strong: [
      'Never commit secrets to source control or bake them into images; scan repositories and history for leaks.',
      'Keep them in a secret manager (such as Vault or a cloud secrets service) and inject them at runtime, with access limited by identity.',
      'Prefer short-lived, automatically rotated or dynamic credentials, and workload identity over long-lived static keys.',
      'Use a different secret per environment and per service, with least privilege, so a leak has a small blast radius.',
      'Have a tested leak playbook: revoke, rotate, find where it was used, and review audit logs.',
    ],
    pitfall:
      'Putting the password in application.properties, committing it, and removing it in a later commit as if the history were gone.',
    followUp:
      'A developer pushed a cloud key to a public repository ten minutes ago. What do you do?',
  },
  {
    id: 'sa-057',
    track: 'sa',
    topic: 'Security',
    level: 'mid',
    question: 'How do you protect personal and sensitive data in a system?',
    strong: [
      'Minimise first: collect only what you need, keep it only as long as needed, and know where every copy lives (data inventory).',
      'Encrypt in transit (TLS everywhere, including internal traffic) and at rest, with keys in a managed service (KMS) and rotation.',
      'Apply field-level protection for the most sensitive items: tokenisation, hashing with a slow algorithm for passwords, masking in logs and test data.',
      'Enforce access by least privilege, with audit logging of who read what; keep production data out of development environments.',
      "Meet legal duties: consent, deletion and export requests, breach notification, and data residency under local rules such as Vietnam's Decree 13/2023 or GDPR where applicable.",
    ],
    pitfall:
      'Believing that encrypting the disk is enough, while developers copy production dumps to their laptops.',
  },
  {
    id: 'sa-058',
    track: 'sa',
    topic: 'Security',
    level: 'mid',
    question:
      'How do you manage the security risk of third-party libraries and your software supply chain?',
    strong: [
      'Keep an inventory of dependencies (an SBOM) and scan them continuously for known vulnerabilities (for example with OWASP Dependency-Check or Dependabot).',
      'Pin versions and use lock files and a private artifact repository, so a build is reproducible and a compromised upstream release does not flow in automatically.',
      'Triage by exploitability and exposure rather than score alone; set a time target to fix critical issues and update regularly in small steps.',
      'Harden the pipeline: least-privilege CI credentials, signed artifacts and base images from trusted sources, and review of new dependencies.',
      'Keep the dependency tree small: every library is code you now operate.',
    ],
    pitfall:
      'Never updating dependencies because "it works", until a critical vulnerability forces a risky multi-year upgrade in one weekend.',
  },
  {
    id: 'sa-059',
    track: 'sa',
    topic: 'Communication and influence',
    level: 'mid',
    question: 'The requirements are vague or contradictory. How do you proceed with a design?',
    strong: [
      'Ask what problem and which user the work serves, and what decision or outcome would change if the requirement were different.',
      'Make assumptions explicit in writing, mark them as assumptions with an owner to confirm, and share them early.',
      'Quantify what drives the design (peak load, data size, latency, compliance) and agree on ranges when exact numbers are unknown.',
      'Design for the likely change: keep the expensive-to-reverse decisions few, delay them, and build the cheapest slice that teaches you the most.',
      'When stakeholders conflict, bring them together with the trade-offs on one page and let the accountable owner decide.',
    ],
    pitfall:
      'Either waiting weeks for perfect requirements, or silently guessing and building something nobody asked for.',
  },
  {
    id: 'sa-060',
    track: 'sa',
    topic: 'Communication and influence',
    level: 'mid',
    question: 'How do you document an architecture so other teams can understand and review it?',
    strong: [
      'Write a short design document: context and goals, non-goals, the proposed design, alternatives considered, risks and open questions.',
      'Use diagrams at several zoom levels (the C4 model: context, containers, components) and keep each diagram to one idea.',
      'Capture significant decisions as short ADRs: the context, the decision, and the consequences, kept in the repository.',
      'Keep it alive: docs next to the code, diagrams as code, an owner, and a review date, so it does not rot.',
      'Write for the reader: lead with the decision and its why, then details; ask for review early while change is still cheap.',
    ],
    pitfall:
      'Producing a 60-page document or one beautiful diagram with no explanation of alternatives or why the choice was made.',
  },
  {
    id: 'sa-061',
    track: 'sa',
    topic: 'Communication and influence',
    level: 'senior',
    question: 'Senior engineers challenge your design in a review meeting. How do you defend it?',
    strong: [
      'Prepare: know the requirements, the alternatives you rejected and why, and the weakest points of your own design.',
      'Listen to the full objection and restate it to check understanding; separate facts from preferences.',
      'Argue with evidence and trade-offs: numbers, a prototype, a past incident, not seniority or volume.',
      'Change your mind visibly when the point is good, and update the document; this builds more credibility than winning.',
      'If you disagree, define what evidence would settle it, agree who decides, and record the outcome and open risks.',
    ],
    pitfall:
      'Getting defensive and repeating the same argument, or giving in immediately to the most senior voice without understanding the concern.',
    followUp: 'Someone raises a risk you had not considered. What do you say in the room?',
  },
  {
    id: 'sa-062',
    track: 'sa',
    topic: 'Communication and influence',
    level: 'mid',
    question:
      'A developer on the team disagrees with your architectural decision and is quietly working around it. What do you do?',
    strong: [
      'Talk to them privately and with curiosity first: ask what they see that you might have missed.',
      'Separate the decision from the person: explain the constraints, context and trade-offs behind it, which may not have been visible to them.',
      'If they have a better idea, test it with a small experiment or a spike and be willing to change the decision.',
      'If the decision stands, make sure they are heard and then ask for disagree-and-commit: the team does not diverge in the codebase.',
      'Fix the cause too: involve the team earlier through design reviews and ADRs so decisions are not a surprise.',
    ],
    pitfall:
      'Pulling rank ("I am the architect, do it my way") or ignoring the workaround until it spreads through the codebase.',
  },
  {
    id: 'sa-063',
    track: 'sa',
    topic: 'Communication and influence',
    level: 'senior',
    question: 'How do you explain a technical trade-off to a non-technical executive?',
    strong: [
      'Start from the business outcome they care about (revenue, risk, cost, time to market), not the technology.',
      'Offer two or three options with a clear recommendation, each with cost, time, risk and what you give up.',
      'Use an analogy or a concrete number instead of jargon: "one hour of downtime costs roughly this much" beats "five nines".',
      'Be honest about uncertainty and give ranges; say what you would watch to know early if the choice is going wrong.',
      'End with the decision you need and the date it is needed by.',
    ],
    pitfall:
      'Walking through the architecture diagram and technology names, so the listener never learns what decision is expected of them.',
  },
  {
    id: 'sa-064',
    track: 'sa',
    topic: 'Communication and influence',
    level: 'senior',
    question:
      'How do you make sure teams actually follow the architecture without becoming a bottleneck or an ivory-tower architect?',
    strong: [
      'Stay close to the code: pair on hard problems, review key pull requests and keep building something, so advice is grounded.',
      'Set a small number of clear principles and guardrails (an architecture decision record, a paved road) instead of reviewing everything.',
      'Automate enforcement where possible: fitness functions, architecture tests, linters and templates.',
      'Decide with teams, not for them: lightweight design reviews, an open decision log, and ownership of decisions close to the people affected.',
      'Measure outcomes (lead time, incidents, onboarding time) rather than compliance with diagrams, and retire rules that no longer help.',
    ],
    pitfall:
      'Requiring every change to be approved by one architect, then complaining that teams route around the process.',
  },
  {
    id: 'em-001',
    track: 'em',
    topic: 'Hiring',
    level: 'mid',
    question: 'How would you design a hiring process for a backend engineer?',
    strong: [
      'Start from the role: define what success looks like in the first year and the three or four skills that really matter, so every stage tests something specific.',
      'Use a short, structured loop: a screen, a practical technical exercise close to real work, a design or code-review conversation, and a values and collaboration interview.',
      'Give every interviewer a rubric and independent written feedback before the debrief, to reduce bias and groupthink.',
      'Respect the candidate: clear timeline, a reasonable time commitment, fast feedback, and a good experience even for rejections.',
      'Track the process with data (time to hire, pass rates, offer acceptance, 6-month performance of hires) and improve it.',
    ],
    pitfall:
      'Asking each interviewer to improvise their favourite puzzle questions and then deciding on gut feeling.',
    followUp:
      'How do you keep the loop fair if you have only one interviewer who knows a certain technology?',
  },
  {
    id: 'em-002',
    track: 'em',
    topic: 'Hiring',
    level: 'mid',
    question: 'How do you reduce bias and still judge candidates fairly?',
    strong: [
      'Define criteria before seeing candidates and score each against them, rather than comparing candidates to each other or to yourself.',
      'Ask every candidate the same core questions in the same order, and use work-sample tasks that predict the job.',
      'Collect written scores independently before discussion so the loudest or most senior opinion does not anchor the others.',
      'Watch for "culture fit" used as a vague reason; replace it with specific behaviours such as how they handle disagreement or feedback.',
      'Use diverse interview panels, and review outcomes by stage to spot where particular groups drop out.',
    ],
    pitfall:
      'Saying "I just know a good engineer when I see one" and hiring people similar to yourself.',
  },
  {
    id: 'em-003',
    track: 'em',
    topic: 'Hiring',
    level: 'mid',
    question:
      'A candidate is technically excellent but showed worrying attitudes in the interview. What do you do?',
    strong: [
      'Get specific: write down the exact behaviours you saw (interrupting, dismissing a teammate, blaming past colleagues) rather than a vague feeling.',
      'Check whether it is a pattern or a one-off: ask other interviewers and run a targeted behavioural question or a reference call.',
      'Weigh the cost honestly: one person who damages collaboration can lower the output of the whole team more than their skill adds.',
      'If the evidence is solid, decline and give professional, respectful feedback; if it is ambiguous, add a conversation rather than guessing.',
      'Never hire hoping to fix attitude later; a manager can coach habits but rarely values.',
    ],
    pitfall:
      'Hiring them anyway because the team is understaffed and "we will manage the attitude".',
  },
  {
    id: 'em-004',
    track: 'em',
    topic: 'Hiring',
    level: 'senior',
    question:
      'Your top candidate has two other offers. How do you win them without overpaying or promising what you cannot deliver?',
    strong: [
      'Find out what matters to them (growth, scope, team, flexibility, stability, pay) by asking, instead of assuming it is money.',
      'Sell honestly: real projects, who they would learn from, the path to the next level, and the problems the team faces.',
      'Stay within the compensation bands for the level to protect fairness with current team members; use levers inside the band (scope, title, review timing).',
      'Move fast and keep them warm: involve the future manager and peers, and give a clear deadline with a reason.',
      'Never promise promotions, projects or remote terms you do not control; broken promises cost far more than a lost hire.',
    ],
    pitfall:
      'Matching any counter-offer with a salary above everyone on the team, which creates a retention problem next quarter.',
  },
  {
    id: 'em-005',
    track: 'em',
    topic: 'Hiring',
    level: 'senior',
    question:
      'You can hire one senior engineer or two juniors for the same budget. How do you decide?',
    strong: [
      "Diagnose the team's real constraint: is it capability and judgement (senior), or sheer throughput of well-understood work (juniors)?",
      'Count the mentoring load: juniors need senior time, so a team with no seniors to spare gets slower, not faster.',
      'Consider the mix and pipeline: a healthy team has a spread of levels and a growth path; all-senior is expensive, all-junior is risky.',
      'Look at the time horizon: juniors pay back after months of investment; a project with a hard deadline favours experience.',
      'Decide with the evidence on hand (backlog shape, incidents, review load) and revisit after six months.',
    ],
    pitfall:
      'Assuming two people always produce twice the output of one, ignoring onboarding and review cost.',
  },
  {
    id: 'em-006',
    track: 'em',
    topic: 'Performance and feedback',
    level: 'mid',
    question: 'An engineer on your team is consistently missing expectations. What do you do?',
    strong: [
      'Check your side first: were expectations clear, written and agreed, and did they have the context, tools and support?',
      'Have a direct, private conversation with specific examples and impact, then listen: skill, will, or something outside work?',
      'Agree on concrete, measurable changes and a short timeline with check-ins; offer help such as pairing, training or a smaller scope.',
      'Document conversations and progress factually; no surprises means they always know where they stand.',
      'If there is no improvement, escalate with HR through a formal plan with clear outcomes, treating them with dignity throughout.',
    ],
    pitfall:
      'Waiting for the annual review to bring it up, or complaining about them to the team instead of to them.',
    followUp:
      'They say you never told them they were underperforming. How could that have been avoided?',
  },
  {
    id: 'em-007',
    track: 'em',
    topic: 'Performance and feedback',
    level: 'junior',
    question: 'How do you give feedback that people actually act on?',
    strong: [
      'Be timely and specific: talk soon after the event and describe observable behaviour, not character.',
      'Use a simple structure such as situation, behaviour, impact: "In yesterday\'s review you interrupted Linh twice; she stopped sharing ideas."',
      'Give feedback privately for corrections and publicly for recognition; mix positive and developmental feedback regularly, not as a "sandwich" formula.',
      'Ask for their view and agree on a next step; feedback is a conversation, and they may know something you do not.',
      'Follow up later to notice and acknowledge the change; also ask for feedback on yourself.',
    ],
    pitfall:
      'Saving everything for the performance review, or giving vague feedback such as "be more proactive".',
  },
  {
    id: 'em-008',
    track: 'em',
    topic: 'Performance and feedback',
    level: 'senior',
    question:
      'A high-performing engineer is condescending and demoralising teammates. How do you handle it?',
    strong: [
      'Treat behaviour as part of performance: results delivered at the expense of the team are not high performance.',
      'Gather specific examples and their impact (people avoiding reviews, juniors going quiet, attrition risk) and describe them plainly, without labels.',
      'Be clear about the expected behaviours and the consequences, and agree on observable changes within a short period.',
      'Coach with an alternative: how to give critical review kindly, and let them lead mentoring where strong skills become an asset.',
      'If behaviour does not change, act: the rest of the team is watching what you tolerate, and your credibility depends on it.',
    ],
    pitfall: 'Protecting them because they ship the most code and hoping the team will adapt.',
  },
  {
    id: 'em-009',
    track: 'em',
    topic: 'Performance and feedback',
    level: 'senior',
    question: 'How do you run a fair performance improvement plan (PIP)?',
    strong: [
      'Use it only after clear, documented feedback has not worked; it must not be a surprise or a disguised dismissal.',
      'Write specific, measurable goals tied to the role, with a realistic timeframe (often 30 to 90 days) and the support you will provide.',
      'Involve HR and your own manager and follow the company and legal process, which in Vietnam means respecting labour-law procedures on dismissal.',
      'Hold frequent check-ins, give honest feedback on progress and keep records; be genuinely open to the person succeeding.',
      'Be honest about outcomes: either they meet the goals and the plan closes, or you part ways respectfully with clear support.',
    ],
    pitfall:
      'Starting a PIP only to create paperwork for a decision that has already been made, with goals the person cannot meet.',
  },
  {
    id: 'em-010',
    track: 'em',
    topic: 'Performance and feedback',
    level: 'mid',
    question: "A reliable engineer's performance suddenly drops. What do you do?",
    strong: [
      'Start with care, not judgement: a private, open conversation about what you have noticed and whether they are okay.',
      'Explore causes without prying: workload, burnout, unclear work, conflict, health or family; they choose what to share.',
      'Offer flexibility that helps: reduced scope, time off, deadline changes, or a different kind of work for a while.',
      'Point to company resources (leave, counselling, HR) and keep the conversation confidential.',
      'Agree on a review point; if work expectations still cannot be met for a long time, switch to a normal performance conversation with support.',
    ],
    pitfall:
      'Opening with "your numbers are down" and starting a performance process before asking what happened.',
  },
  {
    id: 'em-011',
    track: 'em',
    topic: 'Performance and feedback',
    level: 'senior',
    question: 'How do you keep performance reviews and ratings fair across a team?',
    strong: [
      'Collect evidence all year (a running log of outcomes, feedback, peer input) to avoid recency bias.',
      'Judge against the level expectations (a career ladder) and impact, not against personality, visibility or hours worked.',
      'Look at who gets the high-visibility work: do quieter, remote or newer people get a fair chance to show impact?',
      "Calibrate with other managers using the same standards, and challenge each other's evidence.",
      'Share the result with no surprises: the person should already know the themes from regular feedback, with clear next steps.',
    ],
    pitfall:
      'Rating from memory of the last two months, or rewarding the people who talk loudest about their work.',
  },
  {
    id: 'em-012',
    track: 'em',
    topic: 'Team dynamics',
    level: 'mid',
    question: 'Two engineers on your team are in open conflict. What do you do?',
    strong: [
      'Step in early: listen to each person separately first, to understand facts, feelings and what each needs.',
      'Separate the issue type: a disagreement about a technical decision, a clash of working styles, or personal disrespect; each needs a different response.',
      'Bring them together to focus on shared goals and behaviours, not blame, and let each describe the impact on them.',
      'Agree on specific working agreements and a follow-up date; for a technical dispute, clarify who decides and how.',
      'Stay neutral, do not take sides in front of the team, and escalate to HR if behaviour crosses into harassment.',
    ],
    pitfall: 'Hoping it resolves itself, or announcing a winner after hearing only one side.',
    followUp: 'One of them refuses to meet. What next?',
  },
  {
    id: 'em-013',
    track: 'em',
    topic: 'Team dynamics',
    level: 'mid',
    question: 'How do you lead a remote or distributed team across time zones?',
    strong: [
      'Default to written, asynchronous communication: decisions, designs and context in documents anyone can read later, so the team does not depend on meetings.',
      'Protect overlap hours for collaboration and rotate inconvenient meeting times fairly instead of always burdening one site.',
      'Make work visible with clear tickets, definitions of done and demos, and judge outcomes rather than online presence.',
      'Invest in relationships: regular 1:1s, informal time, and occasional in-person meetups; trust does not build itself on video.',
      'Watch for isolation, burnout and unequal visibility for remote members, and make onboarding explicit.',
    ],
    pitfall:
      'Copying the office routine onto video calls with many daily meetings and expecting instant replies at any hour.',
  },
  {
    id: 'em-014',
    track: 'em',
    topic: 'Team dynamics',
    level: 'senior',
    question:
      "Your team's project was cancelled after months of work and morale is low. How do you respond?",
    strong: [
      'Acknowledge the disappointment openly; do not pretend it is fine or spin it. Share the real reasons as far as you are allowed.',
      'Fight for what you can: salvage reusable work, recognise the effort and what the team learned, and make sure contributions are noticed by leadership.',
      'Give people clarity quickly about what happens next, since uncertainty hurts more than bad news.',
      'Hold a retrospective on why it failed and what you would do differently, focused on process and decisions, not blame.',
      'Check in individually; give a meaningful next challenge and give time to recover before the next sprint.',
    ],
    pitfall:
      'Announcing the new project in the same meeting with enthusiasm and never discussing what was lost.',
  },
  {
    id: 'em-015',
    track: 'em',
    topic: 'Team dynamics',
    level: 'mid',
    question:
      'In your team a dominant senior engineer talks most of the time and juniors stay silent. What do you do?',
    strong: [
      'Name the pattern as a team-health problem: ideas not heard mean worse decisions and slower growth.',
      'Coach the senior privately: ask them to speak last, ask questions instead of giving answers, and lead by drawing others out.',
      'Change the format: written proposals before meetings, round-robin input, small-group discussion, anonymous polls.',
      'Create safe moments for juniors: pair them on design, rotate who facilitates, and publicly credit good ideas.',
      'Respond well when someone is wrong: how you treat the first mistake decides whether people speak up again.',
    ],
    pitfall:
      'Telling juniors to "speak up more" without changing the conditions that make speaking up unsafe.',
  },
  {
    id: 'em-016',
    track: 'em',
    topic: 'Team dynamics',
    level: 'mid',
    question: 'You have just taken over a team. How do you spend your first 90 days?',
    strong: [
      'First 30 days: listen. One-to-ones with everyone, key stakeholders and your own manager; learn the system, the history, the pain points and what is working.',
      'Clarify expectations with your manager: what success looks like at 90 days and what is off-limits.',
      'Secure an early, visible, small win that helps the team, and avoid big reorganisations before you understand the context.',
      'Observe how decisions, delivery and incidents work, and what the team believes about previous managers.',
      'By day 90, share your assessment and a short plan with the team and stakeholders, and set up your regular rhythm (1:1s, team meeting, planning).',
    ],
    pitfall:
      'Announcing sweeping changes in week two based on how things were done at the previous company.',
  },
  {
    id: 'em-017',
    track: 'em',
    topic: 'Team dynamics',
    level: 'mid',
    question:
      'You were promoted to lead the team you used to work in as a peer. What is difficult and how do you handle it?',
    strong: [
      'Acknowledge the change openly with each person: have the awkward conversation about the new relationship rather than avoiding it.',
      'Reset boundaries: friendships can continue, but you now hold accountability, information and decisions that others do not.',
      'Ask for their expectations and what they need from you; some colleagues may have wanted the job and need to be heard.',
      'Stop doing the old job: delegate, avoid being the best coder in the team by default, and take on new priorities such as 1:1s and clarity.',
      'Be consistent and fair, make confidentiality limits clear, and find a mentor or peer manager to learn from.',
    ],
    pitfall:
      'Acting as if nothing changed, or overcorrecting by suddenly becoming distant and bossy to prove authority.',
  },
  {
    id: 'em-018',
    track: 'em',
    topic: 'Delivery and prioritisation',
    level: 'mid',
    question: 'Everything is "urgent" and the team cannot do it all. How do you prioritise?',
    strong: [
      'Get the full list visible in one place with rough effort, then ask the business to rank by value and by cost of delay, not by who shouts loudest.',
      'Use a simple, shared framework (impact versus effort, or weighted shortest job first) so the logic is transparent.',
      'Limit work in progress: finishing three things beats starting ten, and context switching quietly destroys throughput.',
      'Make trade-offs explicit: "If we take this, this other thing slips to next month. Do you agree?"',
      'Reserve some capacity for urgent and unplanned work so it does not wreck the plan, and re-prioritise regularly.',
    ],
    pitfall:
      'Saying yes to everyone and letting the team absorb the gap through overtime until quality or people break.',
    followUp: 'Two directors each claim their project is the top priority. How do you resolve it?',
  },
  {
    id: 'em-019',
    track: 'em',
    topic: 'Delivery and prioritisation',
    level: 'mid',
    question: 'You are given a deadline that you believe is unrealistic. What do you do?',
    strong: [
      'Understand why the date matters: is it a hard external commitment, a marketing wish, or a guess?',
      'Bring evidence, not feelings: a breakdown, estimates with ranges, similar past projects and known risks.',
      'Offer options on the scope, time, resources and quality triangle: cut scope, move the date, add people (with caution), or phase the delivery.',
      'Do not silently compromise quality or burn the team; agree on the real risk and who accepts it.',
      'If the date stays, plan a delivery with early milestones, weekly progress that shows risk, and a clear point to re-plan.',
    ],
    pitfall:
      'Either agreeing with a smile and then missing it, or refusing flatly without alternatives.',
  },
  {
    id: 'em-020',
    track: 'em',
    topic: 'Delivery and prioritisation',
    level: 'mid',
    question: 'How do you cut scope without damaging the product?',
    strong: [
      'Start from the outcome the release must achieve, then separate must-have from nice-to-have against that outcome.',
      'Slice vertically: deliver a thin end-to-end version of the feature first, rather than finishing one layer and having nothing usable.',
      'Cut breadth before depth or quality: fewer features done well, not all features done badly; do not skip tests, security or data integrity.',
      'Involve the product owner and show the options with cost and value, so the decision is theirs and informed.',
      'Record what was deferred in the backlog with the reason, so cuts are not forgotten and debt is not hidden.',
    ],
    pitfall:
      'Cutting testing, monitoring or error handling first because they are "invisible", and paying for it in production.',
  },
  {
    id: 'em-021',
    track: 'em',
    topic: 'Delivery and prioritisation',
    level: 'mid',
    question: 'How do you balance technical debt against delivering new features?',
    strong: [
      'Make debt visible and concrete: a list with the cost it imposes (slower delivery, incidents, onboarding time) rather than vague complaints.',
      'Prioritise debt that blocks upcoming work or causes frequent incidents; ignore debt in code nobody touches.',
      'Allocate a standing share of capacity (for example 15 to 20 percent) and fold small cleanups into feature work, instead of begging for a big refactor sprint.',
      'Speak in business terms with stakeholders: "this change will cut delivery time for checkout work by a third".',
      'Distinguish deliberate debt (a conscious, tracked shortcut) from reckless debt, and stop making the second kind.',
    ],
    pitfall:
      'Either refusing all feature work for a "big rewrite" or never allowing any time for cleanup until the codebase stalls.',
    followUp: 'Your product manager says debt work "has no business value". What do you say?',
  },
  {
    id: 'em-022',
    track: 'em',
    topic: 'Delivery and prioritisation',
    level: 'mid',
    question: "How do you make your team's estimates and forecasts more reliable?",
    strong: [
      'Accept that estimates are uncertain: give ranges or confidence levels, not single numbers presented as promises.',
      'Break work into small slices (days, not weeks); small items have less error and show progress sooner.',
      "Forecast with the team's real throughput (cycle time or completed items per week) rather than optimistic guesses; track it over time.",
      'Name the unknowns and risks, spike the riskiest assumptions early, and add explicit buffer for dependencies and unplanned work.',
      'Re-forecast as you learn, communicate changes early, and never turn an estimate into a commitment without the team agreeing.',
    ],
    pitfall:
      'Treating the first estimate as a contract and pressuring the team to hit it, which teaches them to pad estimates.',
  },
  {
    id: 'em-023',
    track: 'em',
    topic: 'Delivery and prioritisation',
    level: 'senior',
    question:
      "Your team's delivery speed has dropped over the last few months. How do you find out why?",
    strong: [
      'Check the data first: lead time, cycle time, deployment frequency and where work waits, rather than relying on impressions.',
      'Look for common causes: growing technical debt, long reviews, flaky tests and slow builds, unclear requirements, many interrupts, people leaving.',
      'Ask the team in a retrospective or anonymously what slows them down; they usually know, and often have not been asked.',
      'Check team health: morale, burnout, unclear priorities, too many parallel projects, or a recent change in composition.',
      'Pick one or two fixes with the highest leverage, run them as an experiment, and measure the effect before moving on.',
    ],
    pitfall:
      'Pushing the team to work harder or adding a new tracking tool without understanding the cause.',
  },
  {
    id: 'em-024',
    track: 'em',
    topic: 'Delivery and prioritisation',
    level: 'mid',
    question:
      'The team is constantly interrupted by urgent requests and support work. How do you protect focus?',
    strong: [
      'Measure first: log interrupts for a couple of weeks to see how many, from whom and how much time they take.',
      'Create a single intake route (a queue or form) with a rotating "interrupt shield" person, so only one engineer is disturbed at a time.',
      'Define what is truly urgent (production impact, safety, legal) and push everything else into the normal priority queue.',
      'Plan capacity for it: assume a fixed share goes to support and do not plan the team at 100 percent.',
      'Attack repeat causes: automate or document recurring requests and fix the root cause of recurring incidents.',
    ],
    pitfall:
      'Letting everyone message engineers directly and expecting them to plan and focus anyway.',
  },
  {
    id: 'em-025',
    track: 'em',
    topic: 'Stakeholders',
    level: 'mid',
    question:
      'A stakeholder pushes back hard on your timeline and wants it halved. How do you respond?',
    strong: [
      'Listen first and find the real need behind the demand: a customer promise, a competitor, a budget cycle, or pressure from above.',
      'Show how you got the estimate and what it includes (testing, deployment, risk), so the discussion is about the plan, not about trust.',
      'Offer alternatives rather than a flat no: a smaller first release, phased delivery, extra people with realistic expectations, or less scope.',
      'Be clear about the risk of the shorter date in terms they care about: quality, outage, cost of rework.',
      'Agree the decision and who owns the risk, and send a written summary afterwards.',
    ],
    pitfall: 'Caving in to end the argument and then telling the team to "make it work".',
  },
  {
    id: 'em-026',
    track: 'em',
    topic: 'Stakeholders',
    level: 'senior',
    question:
      'A senior leader asks for something that you believe is a mistake. How do you say no?',
    strong: [
      'Understand the goal behind the request first, and check that your own view is based on facts and not on a single perspective.',
      'Say it privately before any public meeting, respectfully, with data and impact: cost, risk, opportunity cost and a better route to the same goal.',
      'Say no to the approach, not the person or the goal: "I support the goal; here is why this route worries me, and here is an alternative."',
      'Offer to test the concern cheaply (a spike, a pilot) so the decision becomes evidence-based.',
      'If they still decide to proceed, disagree and commit, document the risk you raised and then execute well.',
    ],
    pitfall:
      'Either saying yes to everything senior people ask, or opposing them loudly in front of their peers.',
    followUp: 'How would you handle it if they ask you to take the risk off the record?',
  },
  {
    id: 'em-027',
    track: 'em',
    topic: 'Stakeholders',
    level: 'mid',
    question: 'Product and engineering disagree on what to build next. How do you resolve it?',
    strong: [
      'Go back to shared goals and metrics: which customer or business outcome are we trying to move, and by how much?',
      "Make both sides' assumptions explicit and test the riskiest ones cheaply (user research, a prototype, data).",
      'Bring engineering costs and options to the table: sometimes a smaller or different solution delivers most of the value.',
      'Agree who decides what: product owns the what and why, engineering owns the how and the estimate; escalate only when stuck.',
      'Capture the decision and revisit it after a short time with real results.',
    ],
    pitfall: 'Treating it as a contest where one side wins, or letting the loudest voice decide.',
  },
  {
    id: 'em-028',
    track: 'em',
    topic: 'Stakeholders',
    level: 'mid',
    question: 'A project is going to be late. How and when do you tell your stakeholders?',
    strong: [
      'Tell them as soon as you have credible evidence, not at the deadline: early bad news gives options, late bad news gives only damage.',
      'Be factual: what changed, the new realistic range, the impact on the business, and what you have already done about it.',
      'Bring options, not just the problem: reduce scope, add resources, move the date, accept risk; and make a recommendation.',
      'Own it without blame, and without hiding behind the team or the technology.',
      'Follow up with a short written update and regular progress notes until the new plan is on track.',
    ],
    pitfall: 'Hoping to catch up quietly and reporting "green" until the week of the deadline.',
  },
  {
    id: 'em-029',
    track: 'em',
    topic: 'Stakeholders',
    level: 'senior',
    question: 'You need two more engineers but the budget is frozen. How do you make the case?',
    strong: [
      'Tie the request to business outcomes and risk: revenue at stake, delayed commitments, incident or turnover risk, not "we are busy".',
      'Use data: roadmap versus capacity, cycle times, overtime, the backlog of customer commitments, and what will not be delivered without headcount.',
      'Show you have tried alternatives: reprioritisation, cutting scope, automation, process fixes, so the ask is credible.',
      'Present options with costs: hire two, hire one plus contractors, or keep the headcount and cut named items.',
      'Make the decision easy and explicit: if the budget stays frozen, here is exactly what slips and when.',
    ],
    pitfall:
      'Asking for more people because the team feels overworked, with no link to outcomes or alternatives.',
  },
  {
    id: 'em-030',
    track: 'em',
    topic: 'Stakeholders',
    level: 'mid',
    question:
      'Another team that you depend on keeps missing their commitments to you. What do you do?',
    strong: [
      'Understand their constraints first: their priorities, capacity and what they were told; the problem is often priorities, not people.',
      'Make the dependency explicit and visible: a clear request, an owner, a date, and a shared tracker both teams look at.',
      "Build a relationship with the other team's lead and agree on a regular sync, rather than escalating by default.",
      'Reduce the dependency: contribute the change yourself, use an interface or a stub, or build around the gap.',
      'If it still fails, escalate with facts and the business impact, jointly where possible, and ask for a decision on priority.',
    ],
    pitfall:
      'Sending an angry message to their manager first, or planning your schedule as if the dependency will arrive on time.',
  },
  {
    id: 'em-031',
    track: 'em',
    topic: 'People development',
    level: 'junior',
    question: 'How do you run effective one-to-one meetings?',
    strong: [
      "Hold them regularly (weekly or fortnightly), keep the slot even when busy, and treat it as the report's meeting, not the manager's status update.",
      'Let them set the agenda and talk most of the time; ask open questions about blockers, energy, workload and what they want to learn.',
      'Cover three layers over time: current work, feedback in both directions, and long-term career growth.',
      'Keep shared notes and follow through on actions; broken follow-ups destroy trust faster than skipped meetings.',
      'Use the time to notice early signs of burnout, conflict or disengagement, and ask what you could do better as a manager.',
    ],
    pitfall: 'Turning the 1:1 into a status report, or cancelling it whenever a deadline is near.',
  },
  {
    id: 'em-032',
    track: 'em',
    topic: 'People development',
    level: 'mid',
    question: 'How do you motivate people on your team when you cannot give raises or promotions?',
    strong: [
      'Learn what motivates each person: some want mastery, some autonomy, some impact, some stability; ask rather than assume.',
      'Give meaningful work: a clear purpose, connection to customers, and ownership of a problem rather than a list of tickets.',
      'Grow people through stretch assignments, learning time, conference or course budgets, and chances to lead or mentor.',
      'Recognise specific contributions promptly and publicly, in a sincere way that names the impact.',
      'Remove demotivators: unclear priorities, constant rework, bureaucracy and unfair treatment.',
    ],
    pitfall:
      'Believing a pizza party or a thank-you email can replace fair pay, clear priorities and real growth.',
  },
  {
    id: 'em-033',
    track: 'em',
    topic: 'People development',
    level: 'senior',
    question:
      'How do you decide who gets promoted, and how do you handle someone who is not promoted?',
    strong: [
      'Base promotion on sustained performance at the next level, shown over time, against a written career ladder, not on tenure or potential alone.',
      'Gather evidence of scope, impact and behaviours, and calibrate with other managers so standards are consistent across teams.',
      'Talk about growth long before the cycle: tell people what the next level needs and give them opportunities to demonstrate it.',
      'When someone is not promoted, deliver the decision personally and soon, with specific reasons, a concrete plan and timeline, and your support.',
      'Never let it come as a surprise, and follow through on the plan; if the person is ready and the company is blocking, be honest about that too.',
    ],
    pitfall:
      'Promoting the person who asks the loudest, or telling someone "maybe next year" with no specifics.',
  },
  {
    id: 'em-034',
    track: 'em',
    topic: 'People development',
    level: 'senior',
    question:
      'A strong senior engineer wants to grow but does not want to become a manager. What do you offer?',
    strong: [
      'Make the individual contributor path real: staff or principal levels with comparable pay and status, not a consolation prize.',
      'Define what growth looks like at that level: scope across teams, technical direction, mentoring, and influence rather than only more code.',
      'Give real opportunities: lead a cross-team technical initiative, own an architecture area, write design docs, represent engineering to partners.',
      'Let them try leadership without commitment (tech lead for a project, mentoring) so they can learn what they like.',
      'Watch for the trap of rewarding them with ever more firefighting; protect time for growth and set goals together.',
    ],
    pitfall:
      "Saying the only way up is management, or leaving them as the team's permanent problem-solver without growth.",
  },
  {
    id: 'em-035',
    track: 'em',
    topic: 'People development',
    level: 'mid',
    question: 'How do you delegate without micromanaging, and without dumping?',
    strong: [
      "Match the task to the person's skill and growth goals, and be explicit about the desired outcome, constraints, deadline and level of authority.",
      'Delegate the problem, not the method: agree on what good looks like and let them choose how.',
      'Agree on check-in points and signals up front (a design review, a half-way demo) rather than hovering.',
      'Stay available and accountable: they own the work, you own the outcome, so give support and context when they ask.',
      'Accept a different way of doing it, give feedback afterwards, and credit them publicly for the result.',
    ],
    pitfall:
      'Handing over the task with no context and then taking it back at the first sign of a mistake.',
  },
  {
    id: 'em-036',
    track: 'em',
    topic: 'People development',
    level: 'junior',
    question: 'How do you onboard a new engineer so they are productive and feel welcome?',
    strong: [
      'Prepare before day one: laptop, accounts, access, a buddy, and a written plan for the first 30, 60 and 90 days.',
      'Make the first week about context: the product, customers, architecture overview, team norms, and who to ask for what.',
      'Get a real change into production in the first week or two (a small, safe task) to build confidence and exercise the whole pipeline.',
      'Keep onboarding documentation alive: ask each newcomer to fix whatever was wrong or missing.',
      'Check in often: weekly 1:1s, a 30-60-90 review, and ask what was confusing, so you improve the process.',
    ],
    pitfall:
      'Pointing them to a repository and a wiki page from two years ago, then leaving them alone for a week.',
  },
  {
    id: 'em-037',
    track: 'em',
    topic: 'Incidents and quality',
    level: 'mid',
    question:
      'A serious production incident is in progress. What is your role as the engineering manager?',
    strong: [
      'Make sure there is an incident commander and clear roles (lead, communicator, scribe); usually you take the communication or coordination role, not the keyboard.',
      'Protect the responders from noise: be the single channel to executives and customers, and keep the technical thread focused.',
      'Prioritise restoring service over finding the root cause: roll back, fail over or disable a feature first, investigate afterwards.',
      'Communicate on a regular rhythm with what is known, what is not, and when the next update comes, even if there is no news.',
      'Look after people: rotate tired responders, keep a calm tone, and follow up with a blameless post-mortem.',
    ],
    pitfall:
      'Jumping into the terminal to debug, or demanding updates every five minutes from the people trying to fix it.',
  },
  {
    id: 'em-038',
    track: 'em',
    topic: 'Incidents and quality',
    level: 'mid',
    question: 'How do you run a blameless post-mortem that leads to real improvement?',
    strong: [
      'Set the tone: the goal is learning how the system allowed the failure, not finding who to punish; people did what made sense at the time.',
      'Build a factual timeline first (detection, response, mitigation), using logs and chat history.',
      'Ask "how" and "why" several levels deep, looking at contributing factors (process, tooling, alerts, assumptions), not a single root cause or a person.',
      'End with a few concrete actions, each with an owner and a date, ranked by impact and tracked until done.',
      'Share the write-up widely, so other teams learn, and review the action items in later meetings.',
    ],
    pitfall:
      'Concluding "human error" and retraining the engineer, with no changes to the system that made the mistake easy.',
    followUp:
      'The same kind of incident happens twice. What does that tell you about your process?',
  },
  {
    id: 'em-039',
    track: 'em',
    topic: 'Incidents and quality',
    level: 'mid',
    question: 'Your team keeps shipping bugs to production. How do you improve quality?',
    strong: [
      'Find out where bugs come from using data: classify recent defects by cause (requirements, logic, regression, integration, config).',
      'Strengthen the safety net: automated tests at the right levels, code review standards, CI that blocks failing builds.',
      'Shorten the feedback loop and the blast radius: small changes, feature flags, canary releases, quick rollback, good monitoring.',
      'Address pressure: quality drops when people are rushed, so protect time for testing and agree on a definition of done.',
      "Make quality the team's habit, not a QA gate: track escaped defects and change failure rate, and celebrate improvement.",
    ],
    pitfall:
      'Adding a manual sign-off step for every release, which slows delivery but does not stop the bugs.',
  },
  {
    id: 'em-040',
    track: 'em',
    topic: 'Incidents and quality',
    level: 'mid',
    question: 'The on-call rotation is burning people out. What do you change?',
    strong: [
      'Measure the load: pages per shift, night-time pages, time to resolve, and which alerts repeat.',
      'Reduce noise: delete or fix alerts that are not actionable, and page only on user impact.',
      'Fix the sources: recurring incidents get engineering time ahead of new features; add runbooks and automation for common fixes.',
      'Make the rotation fair and sustainable: enough people, follow-the-sun if possible, compensation or time off after bad nights, clear escalation.',
      'Share the load with the people who build the code (you build it, you run it), with support from a platform team where needed.',
    ],
    pitfall:
      'Telling the team that on-call is part of the job and burnout is a personal resilience issue.',
  },
  {
    id: 'em-041',
    track: 'em',
    topic: 'Incidents and quality',
    level: 'mid',
    question:
      'A release has a serious bug right after deployment. Do you roll back or fix forward, and how do you decide?',
    strong: [
      'Default to the fastest safe way to stop the harm: if rollback is quick and safe, do it first and investigate calmly.',
      'Check what blocks rollback: a database migration already applied, a data format change, or messages already published.',
      'Fix forward only when the fix is small, well understood and quicker than rollback, and the change cannot be undone safely.',
      'Use a feature flag when available: turning the flag off is the fastest rollback.',
      'Afterwards, make future releases easier to reverse: backward-compatible migrations, canary deploys and tested rollback.',
    ],
    pitfall:
      'Debugging live in production for two hours while customers are affected, because rolling back feels like admitting failure.',
  },
  {
    id: 'em-042',
    track: 'em',
    topic: 'Culture and organisation',
    level: 'mid',
    question: 'How do you build a team culture of ownership and learning?',
    strong: [
      'Model it yourself: admit your own mistakes, say "I do not know", ask for feedback, and show how you learn.',
      'Build psychological safety: respond to bad news with curiosity, thank people for raising problems, never punish honesty.',
      'Give ownership with context: teams own outcomes (a service, a metric), with the authority to decide how.',
      'Make learning routine: blameless post-mortems, retrospectives that produce actions, demos, reading groups and time for experiments.',
      'Reinforce through what you reward, promote and tolerate; values written on the wall mean little if behaviour contradicts them.',
    ],
    pitfall:
      'Listing values on a slide and expecting culture to follow, while punishing anyone who reports a mistake.',
  },
  {
    id: 'em-043',
    track: 'em',
    topic: 'Culture and organisation',
    level: 'senior',
    question:
      'Your team has grown from 6 to 14 people and communication is breaking down. How do you restructure it?',
    strong: [
      'Diagnose first: where is the friction (stand-ups too long, unclear ownership, merge conflicts, many dependencies, the manager as a bottleneck)?',
      'Split into smaller stream-aligned teams of roughly five to nine, each owning a clear slice of the product or system end to end.',
      'Split along business domains and architecture seams, not by technical layer, so each team can deliver without waiting for others.',
      'Name a clear lead for each team, and agree on interfaces: APIs, working agreements, shared practices, and a place for cross-team decisions.',
      'Involve the team in the design, explain the why, and review after a quarter; people accept structure they helped shape.',
    ],
    pitfall:
      'Splitting by technical layer (front end team, back end team, database team), so every feature needs three teams.',
  },
  {
    id: 'em-044',
    track: 'em',
    topic: 'Culture and organisation',
    level: 'junior',
    question: 'What changes when you move from tech lead to engineering manager?',
    strong: [
      'Your output changes from your own code to the output of the team: success means they succeed, not that you write the best code.',
      'Your time goes to people (1:1s, feedback, hiring, growth), clarity (priorities, context) and removing obstacles, with little or no time for deep coding.',
      'Feedback loops are slower and fuzzier: you will not get the quick satisfaction of green tests, so you need new ways of measuring progress.',
      'You must have hard conversations about performance, pay and priorities, and hold confidential information without sharing it.',
      'It is a career change, not a promotion: try it with a reversible trial, find a mentor, and remember going back to an engineering path is legitimate.',
    ],
    pitfall:
      'Continuing to be the best coder and the main code reviewer, becoming a bottleneck, and neglecting the people side.',
  },
  {
    id: 'em-045',
    track: 'em',
    topic: 'Culture and organisation',
    level: 'mid',
    question:
      'You want to introduce a new process (for example code review rules or on-call) and the team resists. What do you do?',
    strong: [
      'Listen to the resistance: it often contains real information about past failures, extra workload or lack of trust.',
      'Explain the problem and the why before the solution, and show evidence (incidents, cycle times) that the problem is real.',
      'Co-design the details with the people affected, and start small: a time-boxed pilot with clear success criteria.',
      'Review honestly after the pilot: keep what helps, drop what does not, and say so publicly.',
      'Keep the cost low (tools, templates, automation), and lead by example by following the process yourself.',
    ],
    pitfall:
      'Announcing the new rules by email as a mandate and treating objections as lack of discipline.',
  },
  {
    id: 'behavioral-001',
    track: 'behavioral',
    topic: 'Failure and learning',
    level: 'junior',
    question: 'Tell me about a time you failed.',
    strong: [
      'Choose a real failure with genuine stakes, not a disguised strength such as "I work too hard".',
      'Set the scene briefly (situation, your role, the goal), then say clearly what you did wrong, with "I", not "we" or "the process".',
      'Describe the consequence honestly and what you did right away to limit the damage and inform people.',
      'Spend the most time on what you learned and the concrete habit or system you changed afterwards.',
      'Show a later situation where you applied the lesson and it made a difference.',
    ],
    pitfall:
      'Blaming other people or circumstances, or telling a trivial failure with no real learning.',
    followUp: 'What would you do differently if the same situation came up tomorrow?',
  },
  {
    id: 'behavioral-002',
    track: 'behavioral',
    topic: 'Failure and learning',
    level: 'mid',
    question: 'Tell me about a mistake of yours that reached production. How did you handle it?',
    strong: [
      'Show speed and ownership in the first minutes: you reported it yourself and did not wait to be discovered.',
      'Describe the order of actions: stop the harm (roll back or disable), communicate to affected people, then diagnose.',
      'Quantify the impact (users affected, duration, cost) so the story has real scale.',
      'Explain the root cause in terms of both your mistake and the gap in the system that let it through (missing test, no alert).',
      'Finish with the lasting fix you drove, such as a new test, a safer deploy step or a runbook.',
    ],
    pitfall:
      "Describing the incident as bad luck or someone else's review failure, and focusing only on the technical details.",
  },
  {
    id: 'behavioral-003',
    track: 'behavioral',
    topic: 'Failure and learning',
    level: 'mid',
    question: 'Tell me about a project that did not go as planned.',
    strong: [
      'State the original goal and plan, then when and how you first noticed it going off track.',
      'Be clear about your own part: what you overestimated, assumed or did not raise early enough.',
      'Show what you did once you saw the problem: raised it, re-planned, cut scope, asked for help.',
      'Give the real outcome, even if partial or negative, and what the team or business got from it anyway.',
      'Name a specific practice you now use because of it, such as early risk spikes or regular checkpoints.',
    ],
    pitfall:
      'Telling a story where everything failed because of management, requirements or other teams.',
  },
  {
    id: 'behavioral-004',
    track: 'behavioral',
    topic: 'Failure and learning',
    level: 'junior',
    question: 'Tell me about feedback that was hard to hear. What did you do with it?',
    strong: [
      'Pick feedback that was actually critical and relevant, and say honestly that your first reaction was uncomfortable.',
      'Show how you managed that reaction: you listened, asked for examples, and thanked the person.',
      'Explain how you checked whether it was true by looking for evidence and asking others.',
      'Describe a concrete change you made with a timeline, and how you followed up with the person.',
      'Close with the visible result, such as better reviews or a smoother relationship with that colleague.',
    ],
    pitfall:
      'Giving feedback that was really praise ("they said I care too much") or arguing why the feedback was wrong.',
  },
  {
    id: 'behavioral-005',
    track: 'behavioral',
    topic: 'Conflict',
    level: 'junior',
    question: 'Tell me about a disagreement with a teammate and how you resolved it.',
    strong: [
      "Describe the disagreement fairly, including the other person's reasoning, in a way they would recognise.",
      'Show you went to the person directly and early, not around them to a manager or to the team chat.',
      'Describe how you moved from positions to interests: what each of you was trying to protect or achieve.',
      'Explain how it was resolved: data, a small experiment, a compromise, or agreeing who decides.',
      'Mention the relationship afterwards; resolving a conflict well should leave trust intact or better.',
    ],
    pitfall:
      'Presenting a story where you were simply right and the other person was unreasonable and eventually gave in.',
    followUp: 'What if the other person had refused to discuss it?',
  },
  {
    id: 'behavioral-006',
    track: 'behavioral',
    topic: 'Conflict',
    level: 'mid',
    question: "Tell me about a time you disagreed with your manager's decision.",
    strong: [
      'Show you raised the concern privately, respectfully and with evidence, not in front of the team.',
      'Explain that you first tried to understand their context: what they knew that you did not.',
      'Describe your proposal and the trade-offs you showed, and be honest about whether you changed their mind.',
      'If the decision stood, show you committed fully and did not undermine it, while recording your concern.',
      'Say what the outcome showed, and what you learned about influencing upward.',
    ],
    pitfall:
      'Saying you never disagree with your manager, or describing complaining to colleagues rather than raising it with the manager.',
  },
  {
    id: 'behavioral-007',
    track: 'behavioral',
    topic: 'Conflict',
    level: 'mid',
    question: 'Tell me about a time you worked with a difficult stakeholder.',
    strong: [
      'Describe the behaviour and the impact without labelling the person as "difficult" or "toxic".',
      'Show curiosity about their pressures and goals: what were they accountable for, and what were they afraid of?',
      'Explain the specific steps you took to build trust: shorter updates, early previews, agreed success criteria.',
      "Show you kept your boundaries and your team's interests while staying professional.",
      'Give a measurable outcome, such as fewer escalations or the project delivered, and what you would repeat.',
    ],
    pitfall: 'Venting about the stakeholder and describing their flaws, with no actions you took.',
  },
  {
    id: 'behavioral-008',
    track: 'behavioral',
    topic: 'Conflict',
    level: 'mid',
    question: 'Tell me about a time you had to deliver bad news.',
    strong: [
      'Show the news was delivered early and directly, to the right person, not buried in a status report.',
      'Describe how you prepared: the facts, the impact, what you had already tried, and options with a recommendation.',
      'Explain how you handled their reaction, including frustration, calmly and without defensiveness.',
      'Be clear about who owned which part, including your own, without throwing colleagues under the bus.',
      'End with what happened next and what you changed so that news of that kind comes earlier next time.',
    ],
    pitfall:
      'Describing a case where you softened the message so much that the listener did not realise how serious it was.',
  },
  {
    id: 'behavioral-009',
    track: 'behavioral',
    topic: 'Influence and leadership',
    level: 'senior',
    question:
      'Tell me about a time you influenced a decision without having authority over the people involved.',
    strong: [
      'Define the outcome you wanted and who had the real decision power; map stakeholders and what each cared about.',
      'Show you built credibility first: helped them with something, did the homework, and used data or a prototype.',
      'Describe how you framed the proposal in terms of their goals, not yours, and found allies early.',
      'Be honest about resistance and how you handled objections, including what you changed in the proposal.',
      'Quantify the result, and give credit to the people who made it happen.',
    ],
    pitfall:
      'Describing how you escalated to a senior person who ordered the others, which is authority, not influence.',
    followUp: 'What did you do when a key person kept saying no?',
  },
  {
    id: 'behavioral-010',
    track: 'behavioral',
    topic: 'Influence and leadership',
    level: 'senior',
    question: 'Tell me about a time you convinced your team to adopt a new technology or practice.',
    strong: [
      'Start with the problem the team felt (slow builds, frequent incidents), not with the technology you liked.',
      'Show you evaluated alternatives fairly and measured the cost of adoption, including training and migration.',
      'Explain how you proved value cheaply: a time-boxed pilot with a clear metric on a low-risk project.',
      'Describe how you listened to sceptics and adapted, rather than pushing through.',
      'Report the adoption outcome honestly, including what did not work and what you would do differently.',
    ],
    pitfall:
      'Saying you chose a technology because it was modern, and the team adopted it because you insisted.',
  },
  {
    id: 'behavioral-011',
    track: 'behavioral',
    topic: 'Influence and leadership',
    level: 'senior',
    question:
      'Tell me about a time you led a team or project through significant ambiguity or change.',
    strong: [
      'Describe what was ambiguous or changing (direction, requirements, org structure) and why it mattered.',
      'Show you created clarity where you could: a written goal, a list of known and unknown items, and short planning horizons.',
      'Explain how you reduced risk by learning fast: experiments, spikes, early feedback from users.',
      'Describe how you kept people informed and steady: frequent honest updates, including "we do not know yet".',
      'Give the result and what it taught you about operating without a full plan.',
    ],
    pitfall:
      'Waiting for the ambiguity to be resolved by someone else, or pretending to a certainty you did not have.',
  },
  {
    id: 'behavioral-012',
    track: 'behavioral',
    topic: 'Influence and leadership',
    level: 'senior',
    question: 'Tell me about an initiative you drove beyond your job description.',
    strong: [
      'Show how you spotted the problem and why it mattered to the business, not only to you.',
      'Explain how you got buy-in and time: a short proposal, a sponsor, and agreement on what you would not do.',
      'Describe how you balanced it with your main duties and brought others in rather than doing it all yourself.',
      'Give measurable impact (time saved, incidents reduced, adoption) and whether it outlived your involvement.',
    ],
    pitfall: 'Describing a side project that only you cared about and that nobody used afterwards.',
  },
  {
    id: 'behavioral-013',
    track: 'behavioral',
    topic: 'Pressure and deadlines',
    level: 'junior',
    question: 'Tell me about a time you had to deliver under a very tight deadline.',
    strong: [
      'Set the scene with the real constraint: why the date was fixed and what was at stake.',
      'Show how you prioritised: what you cut or deferred, and how you agreed that with the people affected.',
      'Explain how you kept quality where it mattered most (tests on the critical path, a rollback plan).',
      'Describe how you communicated progress and risk while working, so there were no surprises.',
      'Be honest about the cost (overtime, shortcuts) and what you did afterwards to repay it.',
    ],
    pitfall:
      'Telling a hero story of working every night, which suggests poor planning and unhealthy habits.',
  },
  {
    id: 'behavioral-014',
    track: 'behavioral',
    topic: 'Pressure and deadlines',
    level: 'mid',
    question:
      'Tell me about a time you had several competing priorities. How did you decide what to do first?',
    strong: [
      'List the competing demands and who was asking for each, with the real deadline and impact of each.',
      'Describe your decision criteria (customer impact, risk, dependency, cost of delay), not "what felt urgent".',
      'Show you checked your priorities with the people affected and told those who would wait.',
      'Explain how you protected focus, for example by blocking time or limiting work in progress.',
      'Close with the outcome of each priority and what you would do differently.',
    ],
    pitfall:
      'Saying you simply worked harder and did everything, with no prioritisation or conversation.',
  },
  {
    id: 'behavioral-015',
    track: 'behavioral',
    topic: 'Pressure and deadlines',
    level: 'mid',
    question: 'Tell me about a time you pushed back on a request or on scope.',
    strong: [
      'Describe the request and why you believed it was unwise, with facts rather than a feeling.',
      'Show you understood the goal behind the request and proposed an alternative that served it.',
      'Explain how you communicated: respectfully, in the right setting, and with the cost of the options.',
      'Be honest about the outcome, including a case where you did not win and still committed.',
    ],
    pitfall:
      'A story where you refused flatly, with no alternative and no effort to understand the other side.',
  },
  {
    id: 'behavioral-016',
    track: 'behavioral',
    topic: 'Technical decisions',
    level: 'senior',
    question: 'Tell me about the biggest technical decision you have made and how you made it.',
    strong: [
      'Explain the context and constraints: scale, team, deadline, existing systems, and the cost of getting it wrong.',
      'Show you considered real alternatives (at least two) and the criteria used to compare them.',
      'Describe how you gathered input and evidence: peers, a prototype, benchmarks, an ADR for the record.',
      'Be clear about the risks you accepted and how you planned to detect and reverse a wrong decision.',
      'Give the results over time, with an honest look back at what you would decide differently now.',
    ],
    pitfall:
      'Describing a technology choice made alone by preference, with no alternatives or measured outcome.',
    followUp: 'How did you know it was the right decision?',
  },
  {
    id: 'behavioral-017',
    track: 'behavioral',
    topic: 'Technical decisions',
    level: 'mid',
    question: 'Tell me about a decision you had to make with incomplete information.',
    strong: [
      'State what you knew, what you did not, and what the cost of waiting for more information would have been.',
      'Show how you reduced uncertainty quickly: a spike, asking an expert, a small experiment.',
      'Describe how you chose a reversible option, or built in a checkpoint to revisit the decision.',
      'Explain how you communicated your assumptions so others could challenge them.',
      'Be honest about what turned out right or wrong and how you adjusted.',
    ],
    pitfall:
      'Saying you waited until all data was available, or that you went with your gut with no safeguards.',
  },
  {
    id: 'behavioral-018',
    track: 'behavioral',
    topic: 'Technical decisions',
    level: 'mid',
    question: 'Tell me about a time you were wrong about a technical decision.',
    strong: [
      'Describe your original position and why it seemed reasonable at the time.',
      "Explain how you found out: data, an incident, or a colleague's challenge, and how you reacted to it.",
      'Show you said so openly and changed course quickly rather than defending the sunk cost.',
      'Describe how you limited the damage and how you rebuilt trust with those who followed your lead.',
      'State the lasting lesson, such as a new habit of validating assumptions earlier.',
    ],
    pitfall:
      "Choosing an example where you were only partly wrong, or where the wrong decision was really someone else's.",
  },
  {
    id: 'behavioral-019',
    track: 'behavioral',
    topic: 'Technical decisions',
    level: 'mid',
    question:
      'Tell me about a time you improved a system or reduced technical debt in a way that mattered to the business.',
    strong: [
      'Show how you found the problem and measured its cost, such as slow deploys, incidents or developer time lost.',
      'Explain how you made the case and got time on the roadmap, in business terms.',
      'Describe an incremental approach that delivered value early and avoided a big-bang rewrite.',
      'Give before-and-after numbers: deploy time, error rate, cost, lead time.',
    ],
    pitfall:
      'Talking about elegant code and technology with no measurable benefit for users or the business.',
  },
  {
    id: 'behavioral-020',
    track: 'behavioral',
    topic: 'Mentoring and growth',
    level: 'mid',
    question: 'Tell me about someone you mentored. What did you do and what happened?',
    strong: [
      "Describe the person's starting point and goal, and how you agreed on what they wanted to learn.",
      'Show specific methods: pairing, code reviews that teach, stretch tasks with a safety net, regular check-ins.',
      'Explain how you adapted to how they learn, and let them struggle productively instead of giving answers.',
      'Give evidence of growth in them (a feature they led, a promotion, more independence), not only of your effort.',
      'Say what you learned about teaching or leading from the experience.',
    ],
    pitfall: 'Describing it as telling the junior what to do or doing their work for them.',
  },
  {
    id: 'behavioral-021',
    track: 'behavioral',
    topic: 'Mentoring and growth',
    level: 'junior',
    question: 'Tell me about a time you had to learn a new technology quickly.',
    strong: [
      'Explain why it was needed and the deadline, so the interviewer sees the pressure.',
      'Show your learning method: official documentation, a small prototype, asking an experienced colleague, reading real code.',
      'Describe how you checked your understanding, such as tests, a review from an expert or teaching it back.',
      'Give the result and how you shared what you learned with the team.',
    ],
    pitfall:
      'Saying you learn quickly with no example, or describing watching tutorials with nothing shipped.',
  },
  {
    id: 'behavioral-022',
    track: 'behavioral',
    topic: 'Mentoring and growth',
    level: 'mid',
    question: 'Tell me about a time you helped a struggling teammate.',
    strong: [
      'Describe how you noticed (missed deadlines, quiet in meetings) and approached them privately and kindly.',
      'Show you asked what was going on before offering solutions, since the cause may not be technical.',
      'Explain the concrete help: pairing, breaking down the task, sharing context, or involving the manager appropriately.',
      "Show respect for the person's dignity and the limits of your role, while keeping the team's work on track.",
      'Close with the outcome for them and the team, and what you learned.',
    ],
    pitfall:
      'Telling a story where you took over their tasks silently, or reported them to the manager without talking to them.',
  },
  {
    id: 'behavioral-023',
    track: 'behavioral',
    topic: 'Ownership and initiative',
    level: 'junior',
    question:
      'Tell me about a time you took ownership of something that was not strictly your job.',
    strong: [
      'Explain what you noticed that nobody owned, such as flaky tests, missing documentation or a repeated manual task.',
      'Show you checked with your manager or the right owner before acting, and kept your main work on track.',
      'Describe what you did end to end, including follow-through to make it stick.',
      'Give a measurable benefit, such as time saved for the team or fewer failures.',
    ],
    pitfall:
      'Describing a heroic fix nobody asked for that left the real owner unaware and unsupported.',
  },
  {
    id: 'behavioral-024',
    track: 'behavioral',
    topic: 'Ownership and initiative',
    level: 'mid',
    question: 'Tell me about a time you had to start work with vague or changing requirements.',
    strong: [
      'Describe how you identified who could clarify, and what questions you asked to find the real goal.',
      'Show how you wrote down assumptions and confirmed them before building too much.',
      'Explain how you delivered in small increments and showed early demos to get feedback and steer.',
      'Describe how you made the design flexible where change was likely, without over-engineering.',
      'Give the final result and what the experience taught you about managing ambiguity.',
    ],
    pitfall:
      'Waiting weeks for a perfect specification, or building a full solution on a guess nobody validated.',
  },
  {
    id: 'behavioral-025',
    track: 'behavioral',
    topic: 'Ownership and initiative',
    level: 'senior',
    question:
      'What is the achievement you are proudest of, and what was your specific contribution?',
    strong: [
      'Choose something with clear business or user impact, and open with the result in numbers, then explain how it happened.',
      'Separate what the team did from what you did: the decisions you made, the obstacles you removed, the skills you applied.',
      'Show difficulty: what was at risk, what almost went wrong and how you handled it.',
      'Give credit to others generously, which shows leadership rather than weakening your story.',
      'Explain what it changed afterwards: for the team, for customers and for how you work.',
    ],
    pitfall:
      'Using "we" for everything so the interviewer cannot tell what you personally did, or listing responsibilities instead of a result.',
    followUp: 'What would you do differently if you ran the same project again?',
  },
];

export function questionsFor(track: InterviewTrack): InterviewQuestion[] {
  return INTERVIEW_QUESTIONS.filter((q) => q.track === track);
}

export function questionById(id: string): InterviewQuestion | undefined {
  return INTERVIEW_QUESTIONS.find((q) => q.id === id);
}

export function isInterviewTrack(value: string | undefined): value is InterviewTrack {
  return INTERVIEW_TRACKS.some((t) => t === value);
}
